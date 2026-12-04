# 瓢虫少女悠悠球番茄钟 · Ladybug Yoyo Pomodoro

[中文](#中文) | [English](#english)

---

## 中文

一个给 DeepSeek Harness 做的粉丝向 25 分钟专注计时器。输入框下方有一只小瓢虫；展开后，悠悠球从顶部转轴竖向打开，露出中间圆形的磨砂玻璃表盘。

![瓢虫少女悠悠球番茄钟](docs/preview.svg)

### 功能

- **25 分钟专注计时**——开始、暂停、继续、重置，到点自动完成。
- **悠悠球开合动画**——每次展开都从顶部转轴打开，两片带黑点的红色外壳向外转。
- **圆形，不是卡片**——闭合时是正圆；展开后表盘居中。
- **拖动与缩放**——拖悠悠球本体移动；拖边缘在 190–420px 之间缩放。位置和尺寸会记住。
- **完成铃声**——25 分钟结束时播放一段原创 Web Audio 合成小曲；表盘上的扬声器按钮可以静音/取消静音。不含任何原版录音或主题曲旋律。
- **磨砂玻璃**——表盘使用应用背景，而不是不透明的白色面板。
- **线头收起**——顶部白色线头就是收起按钮。
- **中英双语**——跟随 DSH 的语言设置。
- **检查更新**——“关于小组件”里有“检查更新”，读取 GitHub 上的最新版本并显示是否可更新；发现新版本时会给出可复制的更新指令，直接发给 agent 执行。离线或网络受限时会显示失败提示。
- **无障碍**——键盘可操作、`aria-live` 报时、支持 reduced-motion。
- **不改全局主题**——这个包只提供小组件，不覆盖应用配色或输入框样式。

### 在 DSH 外复用

`widget/yoyo-widget.js` 是同一套悠悠球的无框架版本，不依赖 DSH，也不依赖 React：

```js
const yoyo = createYoyoWidget({
  container,                 // 可以小到 380×420
  clock: 'local',            // 'local'（默认）或 'external'
  onIntent(intent, detail) {}, // 仅 external：start / pause / resume / reset
  theme: { accent, accentDeep, ink },
  locale,                    // 对象或 (key) => string
  storage,                   // 注入；默认使用 localStorage 适配器
  version: '1.3.26',         // “检查更新”显示的当前版本
  updateUrl: 'https://raw.githubusercontent.com/JacobYixi/ladybug-yoyo-pomodoro/main/package.json',
  repoUrl: 'https://github.com/JacobYixi/ladybug-yoyo-pomodoro', // 更新指令里的仓库地址
  onPhaseChange({ phase, remainingMs, rounds }) {},
  onFinish({ phase, remainingMs, rounds }) {},
});

yoyo.mount();
yoyo.start();
yoyo.setTheme({ accent: '#00A86B', accentDeep: '#007A4D', ink: '#171114' });
yoyo.unmount();
```

返回的方法：

```text
mount / hide / show / unmount
start / pause / resume / reset
setTheme / setPosition / adopt / checkForUpdates / getState
```

ESM 导入：

```js
import { createYoyoWidget } from 'dsh-ladybug-yoyo-pomodoro/widget';
```

“检查更新”默认读取仓库 `main` 分支的 `package.json`；可以用 `updateUrl` 指向自己的发布源。
它只在用户点击时发一次请求，失败只显示提示，不影响计时；也可以调用实例的
`checkForUpdates()` 自行检查。发现新版本时，面板会给出包含版本号和仓库地址的可复制
指令，可以直接粘贴给 agent 执行更新；指令会明确要求 agent 不要自行重启 DSH，
由用户手动重启。

外部时钟模式：宿主持有权威状态。小组件把按钮动作变成
`onIntent('start' | 'pause' | 'resume' | 'reset')`，自己绝不累加时间；宿主用
`adopt` 把权威状态推回来：

```js
const yoyo = createYoyoWidget({
  container,
  clock: 'external',
  onIntent(intent) { host.handle(intent); },
});

yoyo.mount();
yoyo.adopt({ phase: 'running', remainingMs: 1499000, rounds: 0 });
```

`adopt` 是幂等的，会立即应用传入的剩余时间，只在第一次进入 `done` 时播放完成铃声。
两次 `adopt` 之间小组件可以插值显示秒数，但下一次 `adopt` 永远覆盖它。
external 模式下 phase / remainingMs / rounds 不写 storage；界面偏好仍保持原来的
`{ open, x, y, size }` 结构和 storage 键名。

直接双击 `demo.html` 可以在没有 DSH 的情况下跑 local 时钟。
`demo/external-clock.html` 是两个小组件共享一个假宿主的同步演示。
DSH 客户端 `client.js` 是薄壳，把同一个小组件挂进 `shell.overlay`，并在输入框下方
加一个紧凑的启动器。storage 键名和保存的 `{ open, x, y, size }` 结构不变。

### 宿主计时（DSH）

DSH 宿主半边在内存里保存权威计时。页面刷新不会丢；每个轮询
`/dsh-yoyo/state` 的界面都会显示同一个倒计时。宿主路由：

```text
GET  /dsh-yoyo/ping
     { ok: true, name: 'dsh-yoyo', apiVersion: 1, pluginVersion: '1.3.26' }

GET  /dsh-yoyo/state
     { ok: true, serverNow: 1700000000000,
       state: { phase, totalMs, remainingMs, rounds, deadlineMs } }

POST /dsh-yoyo/intent
     body: { "type": "start" | "pause" | "resume" | "reset" }
     返回与 GET /state 相同的结构
```

运行中 `remainingMs` 始终由 `deadlineMs` 推导，不靠定时器每秒减一。
未知 intent 返回 `400 { ok: false, error: "unknown intent" }`；
非法 JSON 返回 `400 { ok: false, error: "invalid json" }`；
前缀下未知路径返回 `404 { ok: false, error: "not found" }`。

有宿主时，`client.js` 把小组件切到 `clock: 'external'`，每秒轮询 `/state`，
按钮动作 POST 到 `/intent`。页面可见时，它还会**每 10 秒重试一次初始探测**，
所以宿主晚启动或重启后会自动接上，不需要手动刷新。宿主连续 3 次轮询失败时，
客户端从最后的 `remainingMs` 回退到本地倒计时，只打一行 `console.warn`，
并继续重试宿主；宿主恢复后，同一个小组件实例直接 `adopt` 宿主状态。
完全没有宿主时，小组件走普通 local 路径，这是正式支持的模式。

任何界面只要轮询 `/dsh-yoyo/state` 再调用 `adopt(state)`，就能显示同一个计时：

```js
const { state } = await fetch('/dsh-yoyo/state').then((r) => r.json());
yoyo.adopt(state);
```

因为 DSH 客户端加载器不支持相对 ESM import，生成的 `client.js` 会把小组件源码
内联进去。修改 `widget/yoyo-widget.js` 后需要重建：

```text
node scripts/build-client.cjs
```

### 安装

从 DSH Market 安装，或通过 DSH 插件管理器添加：

```text
https://github.com/JacobYixi/ladybug-yoyo-pomodoro
```

包内声明了 `dsh.bundle` 清单（`cordis.patch.yml`），可用于安装。

### 粉丝声明

这是一个**粉丝制作、非商业**项目，**不是官方出品**，也**与 ZAG / Toei Animation
无隶属关系或背书**。“Miraculous”“Ladybug”“Tikki”及相关名称归各自权利人所有。
这里的瓢虫图形是原创矢量同人图；不包含任何官方剧照、logo、录音或主题曲旋律。
完成铃声是原创合成动机。

### 许可

MIT。见 [LICENSE](LICENSE)。

---

## English

A fan-made 25-minute focus timer for DeepSeek Harness. A tiny Ladybug sits below
the composer; open it and the yoyo splits vertically from its top hinge to reveal
a round frosted-glass dial with the timer in the middle.

![Ladybug Yoyo Pomodoro](docs/preview.svg)

### Features

- **25-minute focus timer** — start, pause, resume, reset, and auto-finish.
- **Yoyo opening animation** — every expansion opens from the top hinge with two Ladybug-spotted halves.
- **Round, not a card** — the closed shell is a true circle; the open dial is centered inside.
- **Drag and resize** — drag the yoyo body to move it; drag its edge to resize from 190px to 420px. Position and size are remembered.
- **Completion chime** — an original Web Audio fanfare plays when the 25 minutes are up. A speaker button on the dial mutes or unmutes it. No official recording or theme melody is included.
- **Frosted glass** — the dial uses the app's backdrop, not an opaque white panel.
- **Collapse from the string** — the white string tip at the top is the close button.
- **Bilingual UI** — Chinese and English, following the DSH locale.
- **Update check** — “About this widget” reads the latest version from GitHub and shows whether an update is available; when a newer version exists it offers a copyable update prompt to hand to an agent. Offline or restricted-network checks fail gracefully.
- **Accessible** — keyboard toggles, `aria-live` timer announcements, reduced-motion support.
- **No global theme changes** — this package only contributes the widget; it does not override app colors or composer styles.

### Reuse the widget outside DSH

`widget/yoyo-widget.js` is a framework-free build of the same yoyo. It has no DSH
imports and no React dependency:

```js
const yoyo = createYoyoWidget({
  container,                 // may be as small as 380×420
  clock: 'local',            // 'local' (default) or 'external'
  onIntent(intent, detail) {}, // external mode only: start/pause/resume/reset
  theme: { accent, accentDeep, ink },
  locale,                    // object or (key) => string
  storage,                   // injected; defaults to a localStorage adapter
  version: '1.3.26',         // current version shown by “Check for updates”
  updateUrl: 'https://raw.githubusercontent.com/JacobYixi/ladybug-yoyo-pomodoro/main/package.json',
  repoUrl: 'https://github.com/JacobYixi/ladybug-yoyo-pomodoro', // repository shown in the update prompt
  onPhaseChange({ phase, remainingMs, rounds }) {},
  onFinish({ phase, remainingMs, rounds }) {},
});

yoyo.mount();
yoyo.start();
yoyo.setTheme({ accent: '#00A86B', accentDeep: '#007A4D', ink: '#171114' });
yoyo.unmount();
```

Returned methods:

```text
mount / hide / show / unmount
start / pause / resume / reset
setTheme / setPosition / adopt / checkForUpdates / getState
```

ESM import:

```js
import { createYoyoWidget } from 'dsh-ladybug-yoyo-pomodoro/widget';
```

“Check for updates” reads the repository's `main`-branch `package.json` by default; set
`updateUrl` to point at your own release source. It sends one request only when the
user clicks, and a failed check only shows a message—it never affects the timer. You
can also call `checkForUpdates()` on the instance. When a newer version exists, the panel
shows a copyable prompt with the version and repository, ready to paste into an agent.
The prompt tells the agent not to restart DSH itself; the user restarts it manually.

External clock mode: the host owns the state. The widget turns button presses into
`onIntent('start' | 'pause' | 'resume' | 'reset')` and never accumulates time
itself; the host pushes authoritative state back with `adopt`:

```js
const yoyo = createYoyoWidget({
  container,
  clock: 'external',
  onIntent(intent) { host.handle(intent); },
});

yoyo.mount();
yoyo.adopt({ phase: 'running', remainingMs: 1499000, rounds: 0 });
```

`adopt` is idempotent, applies the incoming remaining time immediately, and only
plays the completion chime on the first transition to `done`. Between adopts the
widget may interpolate the displayed seconds, but the next `adopt` always wins.
In external mode phase/remainingMs/rounds are never persisted; UI prefs keep the
existing `{ open, x, y, size }` shape and storage keys.

Open `demo.html` directly from disk to run the local-clock widget without DSH.
Open `demo/external-clock.html` for the two-widget, one-host synchronization demo.
The DSH client in `client.js` is a thin shell that mounts this same widget into
`shell.overlay` and adds the compact composer-dock launcher. Storage keys and the
saved `{ open, x, y, size }` shape are unchanged.

### Host-owned clock (DSH)

The DSH host half keeps the authoritative timer in memory. It survives a page
refresh, and every page that polls the state shows the same countdown. The host
routes are:

```text
GET  /dsh-yoyo/ping
     { ok: true, name: 'dsh-yoyo', apiVersion: 1, pluginVersion: '1.3.26' }

GET  /dsh-yoyo/state
     { ok: true, serverNow: 1700000000000,
       state: { phase, totalMs, remainingMs, rounds, deadlineMs } }

POST /dsh-yoyo/intent
     body: { "type": "start" | "pause" | "resume" | "reset" }
     returns the same shape as GET /state
```

`remainingMs` is always derived from `deadlineMs` while running; it is not
decremented by a timer. Unknown intents return `400 { ok: false, error:
"unknown intent" }`, invalid JSON returns `400 { ok: false, error: "invalid
json" }`, and unknown paths return `404 { ok: false, error: "not found" }`.

When a host is present, `client.js` switches the widget to `clock: 'external'`,
polls `/state` every second, and sends button presses to `/intent`. While the
page is visible it also retries the initial probe every 10 seconds, so a host
that starts late (or restarts) is picked up without a page refresh. If the host
disappears for three consecutive polls it falls back to a local countdown from
the last known `remainingMs`, logs one `console.warn`, and keeps retrying the
host; when the host returns the same widget adopts the host state again. With no
host at all the widget stays in the normal local-clock path. Any UI can display
the same timer by polling `/dsh-yoyo/state` and calling `adopt(state)`:

```js
const { state } = await fetch('/dsh-yoyo/state').then((r) => r.json());
yoyo.adopt(state);
```

Because DSH's client loader does not resolve relative ESM imports, the generated
`client.js` embeds the widget source. Rebuild it after editing `widget/yoyo-widget.js`:

```text
node scripts/build-client.cjs
```

### Install

Install from DSH Market, or add the bundle through the DSH plugin manager:

```text
https://github.com/JacobYixi/ladybug-yoyo-pomodoro
```

The package declares a `dsh.bundle` manifest (`cordis.patch.yml`) for installability.

### Fan-made notice

This is a **fan-made, non-commercial** project. It is **not official** and is **not
affiliated with or endorsed by ZAG / Toei Animation**. “Miraculous”, “Ladybug”,
“Tikki”, and related names are trademarks of their respective owners. The ladybug
artwork here is original vector fan art; no official still, logo, recording, or
theme melody is included. The completion chime is an original synthesized motif.

### License

MIT. See [LICENSE](LICENSE).
