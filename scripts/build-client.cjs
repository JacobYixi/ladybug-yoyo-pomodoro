const fs = require('fs');
const path = require('path');
const root = path.resolve(__dirname, '..');
const widgetSource = fs.readFileSync(path.join(root, 'widget/yoyo-widget.js'), 'utf8');
const packageJson = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8'));

const shell = `window.__ModuleLoader__.load({
  id: 'dsh-ladybug-yoyo-pomodoro',
  factory(require) {
    const React = require('react');
    const h = React.createElement;
    const NAMESPACE = 'ladybug-yoyo-pomodoro';
    const THEME = (() => {
      try {
        const styles = getComputedStyle(document.documentElement);
        const pick = (name, fallback) => styles.getPropertyValue(name).trim() || fallback;
        return {
          accent: pick('--dsw-alias-brand-primary', '#D81E36'),
          accentDeep: pick('--dsw-alias-brand-primary', '#B3122A'),
          ink: pick('--dsw-alias-label-primary', '#171114'),
        };
      } catch (error) {
        return { accent: '#D81E36', accentDeep: '#B3122A', ink: '#171114' };
      }
    })();
    const ZH = {
      'timer.start': '开始 25 分钟 Ladybug 专注',
      'timer.pause': '暂停专注',
      'timer.resume': '继续专注',
      'timer.done': 'Pound it!',
      'timer.startFlash': 'Tikki, spots on!',
      'timer.pauseFlash': 'Lucky Charm!',
      'timer.resumeFlash': 'Lucky Charm!',
      'timer.resetFlash': 'Miraculous Ladybug!',
      'timer.remaining': '剩余 {time}',
      'timer.hint': '单击开始或暂停，双击重置',
      'timer.reset': '重置',
      'timer.announce.start': '专注开始，25 分钟',
      'timer.announce.resume': '专注继续',
      'timer.announce.pause': '专注已暂停',
      'timer.announce.done': 'Pound it！专注完成。',
      'timer.announce.reset': '计时已重置为 25 分钟',
      'phase.idle': '准备专注',
      'phase.running': '专注中',
      'phase.paused': '已暂停',
      'phase.done': '完成',
      'widget.title': 'Ladybug 专注',
      'widget.expand': '展开专注小组件',
      'widget.collapse': '收起专注小组件',
      'widget.drag': '拖动悠悠球移动小组件，拖边缘调整大小',
      'widget.start': '开始专注',
      'widget.pause': '暂停',
      'widget.resume': '继续',
      'widget.again': '再来一轮',
      'widget.reset': '重置',
      'widget.hint': '拖动悠悠球移动，拖边缘缩放；收起后计时继续',
      'widget.credit': '粉丝作品 · 非官方出品 · 与 ZAG / Toei Animation 无关',
      'widget.info': '关于这个小组件',
      'widget.infoTitle': '关于小组件',
      'widget.sound': '完成铃声',
      'widget.soundOn': '铃声：开',
      'widget.soundOff': '铃声：关',
      'widget.soundToggle': '切换完成铃声',
      'widget.soundNote': '按 4312 旋律合成的小铃，不含原版录音',
      'widget.mute': '静音完成铃声',
      'widget.unmute': '解除静音',
      'widget.version': '版本 {version}',
      'widget.update': '检查更新',
      'widget.updateChecking': '正在检查更新…',
      'widget.updateCheckingShort': '检查中…',
      'widget.updateCurrent': '已是最新版本。',
      'widget.updateAvailable': '发现新版本 {version}。',
      'widget.updateAhead': '当前版本高于线上版本。',
      'widget.updateError': '检查更新失败。',
      'widget.updatePrompt': '把 DSH 插件 dsh-ladybug-yoyo-pomodoro 更新到 {version}：{repo}。不要自行重启 DSH，完成后告诉我，我自己重启。',
      'widget.updatePromptCopy': '复制更新指令',
      'widget.updatePromptCopied': '已复制',
      'widget.updatePromptFailed': '请手动选择复制',
    };

    const EN = {
      'timer.start': 'Start a 25-minute focus session',
      'timer.pause': 'Pause focus',
      'timer.resume': 'Resume focus',
      'timer.done': 'Pound it!',
      'timer.startFlash': 'Tikki, spots on!',
      'timer.pauseFlash': 'Lucky Charm!',
      'timer.resumeFlash': 'Lucky Charm!',
      'timer.resetFlash': 'Miraculous Ladybug!',
      'timer.remaining': '{time} left',
      'timer.hint': 'Click to start or pause; double-click to reset',
      'timer.reset': 'Reset',
      'timer.announce.start': 'Focus started for 25 minutes',
      'timer.announce.resume': 'Focus resumed',
      'timer.announce.pause': 'Focus paused',
      'timer.announce.done': 'Pound it! Focus complete.',
      'timer.announce.reset': 'Timer reset to 25 minutes',
      'phase.idle': 'Ready',
      'phase.running': 'Focusing',
      'phase.paused': 'Paused',
      'phase.done': 'Done',
      'widget.title': 'Ladybug Focus',
      'widget.expand': 'Open focus widget',
      'widget.collapse': 'Close focus widget',
      'widget.drag': 'Drag the yoyo to move it; drag the edge to resize',
      'widget.start': 'Start focus',
      'widget.pause': 'Pause',
      'widget.resume': 'Resume',
      'widget.again': 'Focus again',
      'widget.reset': 'Reset',
      'widget.hint': 'Drag the yoyo to move; drag the edge to resize. The timer keeps running when closed',
      'widget.credit': 'Fan-made, not official. Not affiliated with ZAG / Toei Animation.',
      'widget.info': 'About this widget',
      'widget.infoTitle': 'About this widget',
      'widget.sound': 'Completion ringtone',
      'widget.soundOn': 'Ringtone: on',
      'widget.soundOff': 'Ringtone: off',
      'widget.soundToggle': 'Toggle completion ringtone',
      'widget.soundNote': 'A synthesized take on the 4312 melody; no official recording.',
      'widget.mute': 'Mute the completion ringtone',
      'widget.unmute': 'Unmute the completion ringtone',
      'widget.version': 'Version {version}',
      'widget.update': 'Check for updates',
      'widget.updateChecking': 'Checking for updates…',
      'widget.updateCheckingShort': 'Checking…',
      'widget.updateCurrent': 'You are on the latest version.',
      'widget.updateAvailable': 'Version {version} is available.',
      'widget.updateAhead': 'This build is newer than the published version.',
      'widget.updateError': 'Could not check for updates.',
      'widget.updatePrompt': 'Update dsh-ladybug-yoyo-pomodoro to {version}: {repo}. Do not restart DSH yourself; report back and I will restart it.',
      'widget.updatePromptCopy': 'Copy the update prompt',
      'widget.updatePromptCopied': 'Copied',
      'widget.updatePromptFailed': 'Select and copy the prompt manually',
    };

__WIDGET_SOURCE__

    const createYoyoWidget = globalThis.createYoyoWidget;
    if (typeof createYoyoWidget !== 'function') {
      throw new Error('yoyo widget factory missing');
    }

    let translate = (key) => key;
    const SHARED = {
      widget: null,
      state: null,
      listeners: new Set(),
    };
    const HOST_ROUTE = '/dsh-yoyo';
    const HOST_TIMEOUT_MS = 2000;
    const FOCUS_SECONDS = 25 * 60;

    async function fetchHostJson(path, options = {}) {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), HOST_TIMEOUT_MS);
      try {
        const response = await fetch(HOST_ROUTE + path, {
          cache: 'no-store',
          credentials: 'same-origin',
          ...options,
          signal: controller.signal,
        });
        if (!response.ok) throw new Error('http ' + response.status);
        return await response.json();
      } finally {
        clearTimeout(timeout);
      }
    }

    function formatTime(ms) {
      const safe = Math.max(0, Math.ceil(ms / 1000));
      const minutes = Math.floor(safe / 60);
      const seconds = safe % 60;
      return minutes + ':' + String(seconds).padStart(2, '0');
    }

    function publish(state) {
      SHARED.state = state;
      SHARED.listeners.forEach((listener) => {
        try { listener(state); } catch (error) { /* consumer */ }
      });
    }

    function DockBugIcon() {
      return h(
        'svg',
        { viewBox: '0 0 20 20', 'aria-hidden': 'true', focusable: 'false' },
        h('circle', { cx: 10, cy: 10, r: 7.6, fill: '#D81E36', stroke: '#171114', strokeWidth: 1.3 }),
        h('circle', { cx: 6.8, cy: 7.2, r: 1.7, fill: '#171114' }),
        h('circle', { cx: 13.2, cy: 7.2, r: 1.7, fill: '#171114' }),
        h('circle', { cx: 10, cy: 10.8, r: 1.8, fill: '#171114' }),
        h('circle', { cx: 6.8, cy: 14, r: 1.5, fill: '#171114' }),
        h('circle', { cx: 13.2, cy: 14, r: 1.5, fill: '#171114' })
      );
    }

    function DockExpandIcon() {
      return h(
        'svg',
        { viewBox: '0 0 16 16', 'aria-hidden': 'true', focusable: 'false' },
        h('path', {
          d: 'M9 7h5V2M7 9H2v5M14 2 9 7M2 14l5-5',
          fill: 'none',
          stroke: 'currentColor',
          strokeWidth: 1.5,
          strokeLinecap: 'round',
          strokeLinejoin: 'round',
        })
      );
    }

    function DockButton() {
      const [state, setState] = React.useState(() => SHARED.state);
      React.useEffect(() => {
        const listener = (next) => setState(next);
        SHARED.listeners.add(listener);
        setState(SHARED.state);
        return () => SHARED.listeners.delete(listener);
      }, []);
      const running = state && state.phase === 'running';
      const expanded = !!(state && state.visible);
      const label = state && state.flash
        ? translate(state.flash)
        : state && state.phase === 'done'
          ? translate('timer.done')
          : state
            ? formatTime(state.remainingMs)
            : '25:00';
      function onClick(event) {
        if (event.detail > 1) return;
        const widget = SHARED.widget;
        if (!widget) return;
        const current = widget.getState();
        if (current.phase === 'running') widget.pause();
        else widget.start();
      }
      function onDoubleClick() {
        if (SHARED.widget) SHARED.widget.reset();
      }
      function onExpand(event) {
        event.stopPropagation();
        const widget = SHARED.widget;
        if (!widget) return;
        const current = widget.getState();
        if (current.visible) {
          widget.hide();
          return;
        }
        widget.mount();
        const state = widget.getState();
        const width = window.innerWidth || 380;
        const height = window.innerHeight || 420;
        widget.setPosition(
          Math.max(8, width - state.size - 24),
          Math.max(8, height - state.size - 24)
        );
      }
      return h(
        'span',
        { className: 'mlb-dsh-control' },
        h(
          'button',
          {
            type: 'button',
            className: 'mlb-dsh-dock' + (running ? ' is-running' : ''),
            onClick,
            onDoubleClick,
            'aria-label': translate('widget.title'),
            title: translate('widget.title'),
          },
          h('span', { className: 'mlb-dsh-bug', 'aria-hidden': 'true' }, h(DockBugIcon)),
          h('span', { className: 'mlb-dsh-time' }, label)
        ),
        h(
          'button',
          {
            type: 'button',
            className: 'mlb-dsh-expand' + (expanded ? ' is-open' : ''),
            onClick: onExpand,
            'aria-pressed': expanded,
            'aria-label': translate(expanded ? 'widget.collapse' : 'widget.expand'),
            title: translate(expanded ? 'widget.collapse' : 'widget.expand'),
          },
          h(DockExpandIcon)
        )
      );
    }

    function YoyoLayer() {
      React.useEffect(() => {
        for (const stale of document.querySelectorAll('.mlb-dsh-layer')) stale.remove();
        const layer = document.createElement('div');
        layer.className = 'mlb-dsh-layer';
        layer.style.position = 'fixed';
        layer.style.inset = '0';
        layer.style.width = '100vw';
        layer.style.height = '100vh';
        layer.style.pointerEvents = 'none';
        layer.style.zIndex = '60';
        document.body.appendChild(layer);

        let widget = null;
        let disposed = false;
        let hostActive = false;
        let failures = 0;
        let pollId = 0;
        let probeId = 0;
        let probeInFlight = false;
        let wantHost = true;
        let externalMode = false;
        let fallbackId = 0;
        let fallback = null;
        let lastHostState = null;
        let visibilityBound = false;

        function createWidget(mode) {
          return createYoyoWidget({
            container: layer,
            theme: THEME,
            locale: (key) => translate(key),
            storage: window.localStorage,
            version: __PLUGIN_VERSION__,
            clock: mode,
            onIntent: handleIntent,
            onPhaseChange: publish,
            onFinish: publish,
          });
        }

        function publishCurrent() {
          if (SHARED.widget) publish(SHARED.widget.getState());
        }

        function fallbackSnapshot() {
          if (!fallback) return null;
          if (fallback.phase === 'running' && fallback.deadlineMs !== null) {
            const remaining = Math.max(0, fallback.deadlineMs - Date.now());
            if (remaining <= 0) {
              fallback.phase = 'done';
              fallback.remainingMs = 0;
              fallback.deadlineMs = null;
              fallback.rounds += 1;
            } else {
              fallback.remainingMs = remaining;
            }
          }
          return {
            phase: fallback.phase,
            totalMs: FOCUS_SECONDS * 1000,
            remainingMs: fallback.remainingMs,
            rounds: fallback.rounds,
          };
        }

        function stopFallback() {
          if (fallbackId) {
            clearInterval(fallbackId);
            fallbackId = 0;
          }
        }

        function fallbackTick() {
          const snapshot = fallbackSnapshot();
          if (snapshot && SHARED.widget) SHARED.widget.adopt(snapshot);
        }

        function fallbackIntent(type) {
          if (!fallback) return;
          if (type === 'start') {
            if (fallback.phase !== 'idle' && fallback.phase !== 'done') return;
            fallback.phase = 'running';
            fallback.remainingMs = FOCUS_SECONDS * 1000;
            fallback.deadlineMs = Date.now() + fallback.remainingMs;
          } else if (type === 'pause') {
            if (fallback.phase !== 'running') return;
            fallback.remainingMs = Math.max(0, fallback.deadlineMs - Date.now());
            fallback.deadlineMs = null;
            fallback.phase = 'paused';
          } else if (type === 'resume') {
            if (fallback.phase !== 'paused') return;
            fallback.deadlineMs = Date.now() + fallback.remainingMs;
            fallback.phase = 'running';
          } else if (type === 'reset') {
            fallback.phase = 'idle';
            fallback.remainingMs = FOCUS_SECONDS * 1000;
            fallback.deadlineMs = null;
          }
          fallbackTick();
        }

        async function handleIntent(type) {
          if (!hostActive) {
            fallbackIntent(type);
            return;
          }
          try {
            const result = await fetchHostJson('/intent', {
              method: 'POST',
              headers: { 'content-type': 'application/json' },
              body: JSON.stringify({ type }),
            });
            if (result && result.ok && result.state && SHARED.widget) {
              lastHostState = result.state;
              SHARED.widget.adopt(result.state);
            }
          } catch (error) {
            /* The next poll or the 3-strike fallback handles it. */
          }
        }

        function stopPolling() {
          if (pollId) {
            clearInterval(pollId);
            pollId = 0;
          }
        }

        function clearProbe() {
          if (probeId) {
            clearTimeout(probeId);
            probeId = 0;
          }
        }

        function scheduleProbe(delay = 10000) {
          if (disposed || hostActive || !wantHost) return;
          if (probeId) clearTimeout(probeId);
          probeId = 0;
          if (document.visibilityState !== 'visible') return;
          probeId = setTimeout(() => {
            probeId = 0;
            void probeHost();
          }, delay);
        }

        function useLocalFallback() {
          if (!hostActive || disposed) return;
          hostActive = false;
          stopPolling();
          const last = SHARED.widget ? SHARED.widget.getState() : lastHostState;
          if (!last) {
            scheduleProbe();
            return;
          }
          console.warn('[ladybug-yoyo-pomodoro] host clock unavailable; using local fallback');
          fallback = {
            phase: last.phase,
            remainingMs: last.remainingMs,
            rounds: last.rounds,
            deadlineMs: last.phase === 'running' ? Date.now() + last.remainingMs : null,
          };
          stopFallback();
          fallbackId = setInterval(fallbackTick, 250);
          fallbackTick();
          scheduleProbe();
        }

        async function pollHost() {
          if (!hostActive || disposed) return;
          try {
            const result = await fetchHostJson('/state');
            if (!result || result.ok !== true || !result.state) throw new Error('bad state');
            failures = 0;
            lastHostState = result.state;
            if (SHARED.widget) SHARED.widget.adopt(result.state);
          } catch (error) {
            failures += 1;
            if (failures >= 3) useLocalFallback();
          }
        }

        function onVisibility() {
          if (disposed) return;
          if (document.visibilityState === 'visible') {
            if (hostActive) {
              void pollHost();
            } else if (wantHost) {
              void probeHost();
            }
          }
        }

        function startPolling() {
          if (pollId) clearInterval(pollId);
          pollId = setInterval(pollHost, 1000);
        }

        function adoptHost(state) {
          if (!state || !SHARED.widget) return;
          lastHostState = state;
          SHARED.widget.adopt(state);
        }

        function toExternal(state) {
          if (disposed || !state) return;
          const previous = widget ? widget.getState() : null;
          if (widget) widget.unmount();
          widget = createWidget('external');
          SHARED.widget = widget;
          widget.mount();
          if (previous && previous.position) {
            widget.setPosition(previous.position.x, previous.position.y);
          }
          adoptHost(state);
          if (previous && !previous.visible) widget.hide();
          publishCurrent();
          externalMode = true;
          hostActive = true;
          failures = 0;
          clearProbe();
          startPolling();
        }

        function reconnectExternal(state) {
          if (disposed || !state) return;
          stopFallback();
          fallback = null;
          hostActive = true;
          failures = 0;
          clearProbe();
          adoptHost(state);
          startPolling();
          publishCurrent();
        }

        async function probeHost() {
          if (disposed || hostActive || !wantHost || probeInFlight) return;
          probeInFlight = true;
          try {
            const stateResult = await fetchHostJson('/state');
            if (!stateResult || stateResult.ok !== true || !stateResult.state) {
              scheduleProbe();
              return;
            }
            const ping = await fetchHostJson('/ping');
            if (!ping || ping.ok !== true || !(Number(ping.apiVersion) >= 1)) {
              scheduleProbe();
              return;
            }
            if (disposed) return;
            clearProbe();
            if (externalMode && widget) reconnectExternal(stateResult.state);
            else toExternal(stateResult.state);
          } catch (error) {
            scheduleProbe();
          } finally {
            probeInFlight = false;
          }
        }

        const frame = window.requestAnimationFrame(() => {
          if (disposed) return;
          widget = createWidget('local');
          SHARED.widget = widget;
          widget.mount();
          const mountedState = widget.getState();
          const viewportWidth = window.innerWidth || 380;
          const viewportHeight = window.innerHeight || 420;
          widget.setPosition(
            Math.max(8, viewportWidth - mountedState.size - 24),
            Math.max(8, viewportHeight - mountedState.size - 24),
          );
          widget.hide();
          publishCurrent();
          document.addEventListener('visibilitychange', onVisibility);
          visibilityBound = true;
          void probeHost();
        });

        return () => {
          disposed = true;
          wantHost = false;
          hostActive = false;
          clearProbe();
          stopPolling();
          stopFallback();
          if (visibilityBound) {
            document.removeEventListener('visibilitychange', onVisibility);
            visibilityBound = false;
          }
          window.cancelAnimationFrame(frame);
          SHARED.widget = null;
          SHARED.state = null;
          if (widget) widget.unmount();
          layer.remove();
        };
      }, []);
      return null;
    }

    const STYLE = \`
      .mlb-dsh-layer {
        position: fixed;
        inset: 0;
        pointer-events: none;
        z-index: 60;
      }
      .mlb-dsh-dock {
        display: inline-flex;
        align-items: center;
        gap: 5px;
        height: 22px;
        padding: 1px 7px;
        border: 0;
        border-radius: var(--dsw-radius-sm);
        background: transparent;
        color: var(--dsw-alias-label-secondary);
        font: inherit;
        font-size: 12px;
        line-height: 20px;
        font-variant-numeric: tabular-nums;
        cursor: pointer;
      }
      .mlb-dsh-dock:hover {
        background: var(--dsw-alias-interactive-bg-hover);
        color: var(--dsw-alias-label-primary);
      }
      .mlb-dsh-dock:focus-visible {
        outline: 2px solid var(--dsw-alias-brand-primary);
        outline-offset: 2px;
      }
      .mlb-dsh-dock.is-running { color: var(--dsw-alias-brand-primary); }
      .mlb-dsh-control {
        display: inline-flex;
        align-items: center;
        gap: 2px;
      }
      .mlb-dsh-expand {
        display: inline-grid;
        place-items: center;
        width: 20px;
        height: 22px;
        padding: 0;
        border: 0;
        border-radius: var(--dsw-radius-sm);
        background: transparent;
        color: var(--dsw-alias-label-tertiary);
        cursor: pointer;
      }
      .mlb-dsh-expand svg { width: 12px; height: 12px; transition: transform 140ms ease; }
      .mlb-dsh-expand.is-open { color: var(--dsw-alias-brand-primary); }
      .mlb-dsh-expand.is-open svg { transform: rotate(180deg); }
      .mlb-dsh-expand:hover {
        background: var(--dsw-alias-interactive-bg-hover);
        color: var(--dsw-alias-label-primary);
      }
      .mlb-dsh-expand:focus-visible {
        outline: 2px solid var(--dsw-alias-brand-primary);
        outline-offset: 2px;
      }
      .mlb-dsh-bug {
        display: inline-grid;
        place-items: center;
        width: 14px;
        height: 14px;
        flex: none;
      }
      .mlb-dsh-bug svg { width: 14px; height: 14px; display: block; }
      .mlb-dsh-time { min-width: 34px; text-align: right; }
    \`;

    function apply(ctx) {
      for (const stale of document.querySelectorAll('.mlb-dsh-layer')) stale.remove();
      ctx.effect(() => {
        const style = document.createElement('style');
        style.dataset.pluginCss = 'ladybug-yoyo-pomodoro/client.css';
        style.textContent = STYLE;
        document.head.appendChild(style);
        return () => style.remove();
      }, 'ladybug-yoyo-pomodoro: shell styles');
      ctx.effect(() => ctx.locale.register(NAMESPACE, 'zh', ZH), 'ladybug-yoyo-pomodoro: zh');
      ctx.effect(() => ctx.locale.register(NAMESPACE, 'en', EN), 'ladybug-yoyo-pomodoro: en');
      translate = ctx.locale.bind(NAMESPACE);
      ctx.slots.inject('conversation.composer.dock', () => ctx.slots.register({
        name: 'conversation.composer.dock',
        id: 'ladybug-yoyo-pomodoro',
        order: 3,
        locale: NAMESPACE,
      }, DockButton));
      ctx.slots.inject('shell.overlay', () => ctx.slots.register({
        name: 'shell.overlay',
        id: 'ladybug-yoyo-pomodoro-widget',
        order: 40,
        locale: NAMESPACE,
      }, YoyoLayer));
    }

    return { inject: ['slots', 'locale', 'theme'], apply };
  },
});
`;

const output = shell
  .replace('__WIDGET_SOURCE__', widgetSource)
  .replace('__PLUGIN_VERSION__', JSON.stringify(packageJson.version));
fs.writeFileSync(path.join(root, 'client.js'), output);
console.log('client.js bytes', output.length);
