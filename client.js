window.__ModuleLoader__.load({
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

/*!
 * Ladybug Yoyo Pomodoro — framework-free widget
 * Exposes globalThis.createYoyoWidget (UMD also sets module.exports).
 * No DSH APIs, no dependencies.
 */
(function (root, factory) {
  const api = factory();
  root.createYoyoWidget = api.createYoyoWidget;
  if (typeof module === 'object' && module.exports) module.exports = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  const FOCUS_SECONDS = 25 * 60;
  const WIDGET_STORAGE_KEY = 'ladybug-yoyo-pomodoro:widget';
  const SOUND_STORAGE_KEY = 'ladybug-yoyo-pomodoro:sound';
  const WIDGET_MARGIN = 8;
  const WIDGET_SIZE = 240;
  const WIDGET_MIN_SIZE = 190;
  const WIDGET_MAX_SIZE = 420;
  const WIDGET_DEFAULT_OFFSET = 24;
  const FLASH_MS = 1600;
  const DONE_RESET_MS = 5000;
  const TICK_MS = 250;
  const DEFAULT_UPDATE_URL = 'https://raw.githubusercontent.com/JacobYixi/ladybug-yoyo-pomodoro/main/package.json';
  const DEFAULT_REPO_URL = 'https://github.com/JacobYixi/ladybug-yoyo-pomodoro';
  const UPDATE_TIMEOUT_MS = 8000;

  const DEFAULT_LOCALE = {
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

  /* User-provided phrase: 4312~ 0 4312~ 0 43122265 (1 = C4).
     Equal 0.3s steps; the final 4 is removed, the closing 5 is held;
     crescendo starts at the second 2. */
  const CHIME_MELODY = [
    [4, 0, 0.38, 0.46],
    [3, 0.3, 0.38, 0.42],
    [1, 0.6, 0.38, 0.4],
    [2, 0.9, 0.7, 0.46],
    [4, 1.95, 0.38, 0.46],
    [3, 2.25, 0.38, 0.42],
    [1, 2.55, 0.38, 0.4],
    [2, 2.85, 0.7, 0.46],
    [4, 3.9, 0.38, 0.44],
    [3, 4.2, 0.38, 0.42],
    [1, 4.5, 0.38, 0.4],
    [2, 4.8, 0.38, 0.44],
    [2, 5.1, 0.38, 0.48],
    [2, 5.4, 0.38, 0.52],
    [6, 5.7, 0.38, 0.56],
    [5, 6, 0.9, 0.64],
  ];
  const CHIME_DEGREES = { 1: 261.63, 2: 293.66, 3: 329.63, 4: 349.23, 5: 392, 6: 440 };
  const CHIME_NOTES = CHIME_MELODY.map(([degree, offset, duration, level]) => [
    CHIME_DEGREES[degree], offset, duration, level,
  ]);

  const STYLE_TEXT = `
      .mlb-control {
        display: inline-flex;
        align-items: center;
        gap: 1px;
      }
      .mlb-timer {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 4px;
        height: 22px;
        padding: 1px 7px;
        border: 0;
        border-radius: var(--dsw-radius-sm);
        background: transparent;
        color: var(--dsw-alias-label-secondary);
        font-family: inherit;
        font-size: 12px;
        line-height: 20px;
        font-variant-numeric: tabular-nums;
        white-space: nowrap;
        cursor: pointer;
        transition: background-color 140ms ease, color 140ms ease, opacity 140ms ease;
      }
      .mlb-timer:hover {
        background: var(--dsw-alias-interactive-bg-hover);
        color: var(--dsw-alias-label-primary);
      }
      .mlb-timer:focus-visible,
      .mlb-expand:focus-visible,
      .mlb-widget button:focus-visible {
        outline: 2px solid var(--dsw-alias-brand-primary);
        outline-offset: 2px;
      }
      .mlb-timer:active .mlb-art { transform: scale(.92); }
      .mlb-art {
        display: inline-flex;
        width: 18px;
        height: 18px;
        transition: opacity 160ms ease, transform 120ms ease, filter 160ms ease;
      }
      .mlb-svg { display: block; width: 18px; height: 18px; }
      .mlb-time {
        min-width: 34px;
        text-align: right;
        font-weight: 500;
        letter-spacing: .2px;
      }
      .mlb-sr {
        position: absolute;
        width: 1px;
        height: 1px;
        padding: 0;
        margin: -1px;
        overflow: hidden;
        clip: rect(0 0 0 0);
        white-space: nowrap;
        border: 0;
      }
      .mlb-timer[data-phase='running'] {
        color: var(--dsw-alias-brand-primary);
        background: color-mix(in srgb, var(--dsw-alias-brand-primary) 8%, transparent);
      }
      .mlb-timer[data-phase='running'] .mlb-art {
        animation: mlb-focus-pulse 2.4s ease-in-out infinite;
      }
      .mlb-timer[data-phase='paused'] { opacity: .78; }
      .mlb-timer[data-phase='done'] {
        color: var(--dsw-alias-brand-primary);
        background: color-mix(in srgb, var(--dsw-alias-brand-primary) 14%, transparent);
        font-weight: 600;
      }
      .mlb-expand {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 20px;
        height: 22px;
        padding: 0;
        border: 0;
        border-radius: var(--dsw-radius-sm);
        background: transparent;
        color: var(--dsw-alias-label-tertiary);
        cursor: pointer;
        opacity: .65;
        transition: background-color 140ms ease, color 140ms ease, opacity 140ms ease;
      }
      .mlb-expand:hover {
        background: var(--dsw-alias-interactive-bg-hover);
        color: var(--dsw-alias-label-primary);
        opacity: 1;
      }
      .mlb-expand[data-expanded='true'] {
        color: var(--dsw-alias-brand-primary);
        background: color-mix(in srgb, var(--dsw-alias-brand-primary) 10%, transparent);
        opacity: 1;
      }
      .mlb-expand-svg { display: block; width: 12px; height: 12px; }
      .mlb-widget {
        --mlb-red: var(--mlb-accent, #D81E36);
        --mlb-red-deep: var(--mlb-accent-deep, #B3122A);
        --mlb-ink: var(--mlb-ink, #171114);
        --mlb-paper: #FFF8F4;
        --mlb-paper-2: #FFEDE9;
        --mlb-rose: #F1D2D5;
        position: fixed;
        z-index: 60;
        width: min(336px, calc(100vw - 24px));
        padding: 0 0 10px;
        border: 2px solid var(--mlb-ink);
        border-radius: 22px;
        background:
          radial-gradient(circle at 6% 78%, rgba(216, 30, 54, .1) 0 7px, transparent 8px),
          radial-gradient(circle at 94% 28%, rgba(216, 30, 54, .08) 0 10px, transparent 11px),
          var(--mlb-paper);
        box-shadow:
          0 0 0 5px rgba(216, 30, 54, .12),
          0 26px 60px rgba(23, 17, 20, .35);
        color: var(--mlb-ink);
        pointer-events: auto;
        overflow: hidden;
      }
      .mlb-widget * { box-sizing: border-box; }
      .mlb-widget-head {
        position: relative;
        display: flex;
        align-items: center;
        gap: 10px;
        padding: 12px 13px 11px;
        border-bottom: 2px solid var(--mlb-ink);
        background:
          radial-gradient(circle at 11% 24%, var(--mlb-ink, #171114) 0 5px, transparent 6px),
          radial-gradient(circle at 82% 16%, var(--mlb-ink, #171114) 0 4px, transparent 5px),
          radial-gradient(circle at 93% 80%, var(--mlb-ink, #171114) 0 6px, transparent 7px),
          radial-gradient(circle at 28% 90%, var(--mlb-ink, #171114) 0 3px, transparent 4px),
          linear-gradient(135deg, #E43A4D, var(--mlb-accent, #D81E36) 56%, #B80F27);
        cursor: grab;
        touch-action: none;
        user-select: none;
      }
      .mlb-widget-head.is-dragging { cursor: grabbing; }
      .mlb-widget-orb {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 34px;
        height: 34px;
        flex: none;
        border: 2px solid var(--mlb-ink);
        border-radius: 50%;
        background: var(--mlb-paper);
        box-shadow: 0 0 0 2px rgba(255, 248, 244, .42);
      }
      .mlb-widget-orb .mlb-svg { width: 26px; height: 26px; }
      .mlb-widget-heading {
        display: flex;
        flex-direction: column;
        gap: 2px;
        min-width: 0;
        flex: 1;
      }
      .mlb-widget-kicker {
        display: flex;
        align-items: center;
        gap: 5px;
        color: #FFE7E2;
        font-size: 7.5px;
        font-weight: 800;
        line-height: 1;
        letter-spacing: .18em;
      }
      .mlb-widget-kicker-text { white-space: nowrap; }
      .mlb-mask-icon {
        display: block;
        width: 15px;
        height: 6px;
        flex: none;
      }
      .mlb-widget-title {
        font-size: 15px;
        line-height: 1.15;
        letter-spacing: .2px;
        color: #FFF8F4;
        text-shadow: 0 1px 0 rgba(0, 0, 0, .25);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .mlb-widget-phase {
        font-size: 10.5px;
        line-height: 1.2;
        color: #FFD8D4;
      }
      .mlb-widget-grip {
        display: grid;
        grid-template-columns: repeat(2, 3px);
        gap: 2px;
        flex: none;
        opacity: .6;
      }
      .mlb-widget-grip i {
        display: block;
        width: 3px;
        height: 3px;
        border-radius: 50%;
        background: #FFF8F4;
      }
      .mlb-widget-collapse {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 28px;
        height: 28px;
        padding: 0;
        flex: none;
        border: 1px solid rgba(255, 248, 244, .32);
        border-radius: 50%;
        background: rgba(23, 17, 20, .14);
        color: #FFF8F4;
        cursor: pointer;
      }
      .mlb-widget-collapse:hover {
        background: rgba(23, 17, 20, .35);
        color: #FFF8F4;
      }
      .mlb-widget-body {
        display: flex;
        justify-content: center;
        padding: 12px 10px 4px;
      }
      .mlb-widget-ring {
        position: relative;
        width: 190px;
        height: 190px;
      }
      .mlb-shell {
        position: absolute;
        inset: 0;
        z-index: 2;
        display: block;
        width: 190px;
        height: 190px;
        pointer-events: none;
      }
      .mlb-widget[data-phase='running'] .mlb-shell {
        animation: mlb-shell-breathe 4s ease-in-out infinite;
        transform-origin: 50% 50%;
      }
      .mlb-ring {
        position: absolute;
        inset: 0;
        z-index: 1;
        display: block;
        width: 190px;
        height: 190px;
        pointer-events: none;
      }
      .mlb-widget-face {
        position: absolute;
        left: 45px;
        top: 58px;
        z-index: 3;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 4px;
        width: 100px;
        height: 100px;
        padding: 10px;
        border: 2px solid var(--mlb-ink);
        border-radius: 50%;
        background: var(--mlb-paper);
        text-align: center;
        box-shadow:
          inset 0 0 0 5px rgba(216, 30, 54, .07),
          0 3px 0 rgba(23, 17, 20, .12);
      }
      .mlb-widget-time {
        max-width: 86px;
        font-size: 30px;
        font-weight: 800;
        line-height: 1;
        letter-spacing: -.6px;
        font-variant-numeric: tabular-nums;
      }
      .mlb-widget[data-flash='true'] .mlb-widget-time {
        max-width: 84px;
        color: var(--mlb-red);
        font-size: 12.5px;
        font-weight: 700;
        line-height: 1.2;
        letter-spacing: 0;
      }
      .mlb-widget-state {
        font-size: 8.5px;
        font-weight: 700;
        letter-spacing: .14em;
        text-transform: uppercase;
        color: var(--mlb-red);
      }
      .mlb-widget-actions {
        display: flex;
        gap: 9px;
        padding: 8px 14px 0;
      }
      .mlb-widget-primary {
        flex: 1;
        height: 42px;
        border: 2px solid var(--mlb-ink);
        border-radius: 13px;
        background-color: var(--mlb-red);
        background-image:
          radial-gradient(circle at 15% 28%, rgba(23, 17, 20, .28) 0 3px, transparent 4px),
          radial-gradient(circle at 82% 22%, rgba(23, 17, 20, .22) 0 2.5px, transparent 3.5px),
          radial-gradient(circle at 68% 78%, rgba(23, 17, 20, .25) 0 3.5px, transparent 4.5px),
          radial-gradient(circle at 34% 82%, rgba(23, 17, 20, .18) 0 2px, transparent 3px);
        color: #FFF8F4;
        font-family: inherit;
        font-size: 13px;
        font-weight: 700;
        letter-spacing: .2px;
        cursor: pointer;
        box-shadow:
          0 3px 0 #8E0E21,
          0 8px 16px rgba(216, 30, 54, .22);
      }
      .mlb-widget-primary:hover { filter: brightness(1.06); }
      .mlb-widget-primary:active {
        transform: translateY(2px);
        box-shadow: 0 1px 0 #8E0E21;
      }
      .mlb-widget-secondary {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 5px;
        min-width: 86px;
        height: 42px;
        padding: 0 12px;
        border: 2px solid var(--mlb-ink);
        border-radius: 13px;
        background: var(--mlb-paper);
        color: var(--mlb-ink);
        font-family: inherit;
        font-size: 12.5px;
        font-weight: 700;
        cursor: pointer;
        box-shadow: 0 2px 0 rgba(23, 17, 20, .18);
      }
      .mlb-yoyo-icon {
        display: block;
        width: 18px;
        height: 18px;
        flex: none;
      }
      .mlb-widget-secondary:hover {
        background: #FBE3E6;
      }
      .mlb-widget-secondary:active {
        transform: translateY(1px);
        box-shadow: none;
      }
      .mlb-widget-hint {
        margin: 10px 16px 0;
        padding-top: 8px;
        border-top: 1px dashed rgba(23, 17, 20, .22);
        color: #7A5A5F;
        font-size: 10px;
        line-height: 1.35;
        text-align: center;
      }
      @keyframes mlb-shell-breathe {
        0%, 100% { transform: scale(1); }
        50% { transform: scale(1.015); }
      }
      @keyframes mlb-focus-pulse {
        0%, 100% { transform: scale(1); }
        50% { transform: scale(1.08); }
      }
      /* Restrained card built around the show still, not fan-drawn spots. */
      .mlb-widget {
        width: min(312px, calc(100vw - 24px));
        padding: 0 0 4px;
        border: 1px solid rgba(255, 255, 255, .55);
        border-radius: 34px 34px 40px 40px;
        box-shadow:
          0 18px 48px rgba(29, 17, 19, .18),
          0 2px 6px rgba(29, 17, 19, .06),
          inset 0 1px 0 rgba(255, 255, 255, .8);
        color: #1D1113;
      }
      .mlb-widget[data-surface='glass'] {
        background:
          conic-gradient(
            from 215deg at 30% 18%,
            rgba(255, 214, 229, .28),
            rgba(211, 231, 255, .24) 22%,
            rgba(255, 247, 214, .2) 44%,
            rgba(255, 212, 230, .26) 68%,
            rgba(255, 214, 229, .28)
          ),
          radial-gradient(90% 65% at 12% 0%, rgba(255, 214, 226, .46), transparent 62%),
          radial-gradient(75% 55% at 92% 18%, rgba(211, 225, 255, .42), transparent 66%),
          linear-gradient(
            135deg,
            rgba(255, 255, 255, .72) 0%,
            rgba(255, 246, 250, .58) 36%,
            rgba(238, 247, 255, .56) 68%,
            rgba(255, 251, 246, .7) 100%
          );
        -webkit-backdrop-filter: blur(24px) saturate(150%);
        backdrop-filter: blur(24px) saturate(150%);
      }
      .mlb-widget[data-surface='solid'] {
        border-color: #E6C9CE;
        background:
          linear-gradient(135deg, #FFFDFB 0%, #FFF8F4 52%, #FFFDFB 100%);
      }
      .mlb-widget-head {
        position: relative;
        display: flex;
        align-items: flex-end;
        gap: 8px;
        height: 132px;
        padding: 0;
        overflow: hidden;
        border-bottom: 1px solid #E6C9CE;
        border-radius: 34px 34px 0 0;
        background: var(--mlb-ink, #171114);
      }
      .mlb-widget-head::after {
        content: '';
        position: absolute;
        inset: 0;
        background: linear-gradient(
          180deg,
          rgba(10, 5, 7, .1) 0%,
          rgba(10, 5, 7, .04) 36%,
          rgba(10, 5, 7, .76) 100%
        );
        pointer-events: none;
      }
      .mlb-widget-still {
        position: absolute;
        inset: 0;
        display: block;
        width: 100%;
        height: 100%;
        object-fit: cover;
        object-position: 50% 34%;
        pointer-events: none;
        user-select: none;
      }
      .mlb-widget-heading {
        position: relative;
        z-index: 1;
        display: flex;
        flex-direction: column;
        gap: 2px;
        min-width: 0;
        flex: 1;
        padding: 0 0 13px 14px;
      }
      .mlb-widget-title {
        font-size: 15px;
        font-weight: 800;
        letter-spacing: .1px;
        color: #FFF8F4;
        text-shadow: 0 1px 6px rgba(20, 8, 10, .65);
      }
      .mlb-widget-phase {
        color: rgba(255, 248, 244, .82);
        font-size: 10.5px;
        text-shadow: 0 1px 4px rgba(20, 8, 10, .65);
      }
      .mlb-widget-grip {
        position: relative;
        z-index: 1;
        align-self: flex-start;
        margin: 12px 0 0 auto;
        opacity: .45;
      }
      .mlb-widget-grip i { background: #FFF8F4; }
      .mlb-surface-toggle {
        position: relative;
        z-index: 1;
        display: inline-flex;
        align-items: center;
        gap: 4px;
        flex: none;
        align-self: flex-start;
        height: 24px;
        margin: 10px 6px 0 0;
        padding: 0 7px;
        border: 1px solid rgba(255, 248, 244, .32);
        border-radius: 999px;
        background: rgba(23, 17, 20, .3);
        color: #FFF8F4;
        font-family: inherit;
        font-size: 9px;
        font-weight: 600;
        line-height: 1;
        white-space: nowrap;
        cursor: pointer;
        -webkit-backdrop-filter: blur(8px);
        backdrop-filter: blur(8px);
      }
      .mlb-surface-toggle:hover {
        background: rgba(23, 17, 20, .52);
      }
      .mlb-surface-toggle:focus-visible {
        outline: 2px solid #FFF8F4;
        outline-offset: 2px;
      }
      .mlb-surface-swatch {
        width: 9px;
        height: 9px;
        flex: none;
        border: 1px solid #FFF8F4;
        border-radius: 50%;
        background: #FFFDFB;
      }
      .mlb-surface-toggle[data-mode='glass'] .mlb-surface-swatch {
        background: linear-gradient(135deg, rgba(255, 255, 255, .95), rgba(196, 222, 255, .8));
        box-shadow: inset 0 0 0 1px rgba(23, 17, 20, .18);
      }
      .mlb-widget-collapse {
        position: relative;
        z-index: 1;
        align-self: flex-start;
        width: 26px;
        height: 26px;
        flex: none;
        margin: 10px 12px 0 0;
        border: 1px solid rgba(255, 248, 244, .3);
        background: rgba(23, 17, 20, .28);
        color: #FFF8F4;
      }
      .mlb-widget-collapse:hover {
        background: rgba(23, 17, 20, .5);
        color: #FFF8F4;
      }
      .mlb-widget-body {
        padding: 18px 12px 6px;
      }
      .mlb-widget-readout {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 3px;
        margin-top: 10px;
        text-align: center;
      }
      .mlb-widget-ring {
        position: relative;
        box-sizing: border-box;
        width: 176px;
        height: 176px;
        border: 2px solid var(--mlb-accent-deep, #B3122A);
        border-radius: 50%;
        background:
          radial-gradient(circle at 29% 28%, rgba(255, 255, 255, .92) 0 2.2%, transparent 3.2%),
          radial-gradient(circle at 65% 28%, rgba(255, 255, 255, .72) 0 1.8%, transparent 2.8%),
          radial-gradient(circle at 47% 46%, rgba(255, 255, 255, .86) 0 2.2%, transparent 3.2%),
          radial-gradient(circle at 29% 66%, rgba(255, 255, 255, .7) 0 1.8%, transparent 2.8%),
          radial-gradient(circle at 65% 66%, rgba(255, 255, 255, .82) 0 2.2%, transparent 3.2%),
          radial-gradient(circle at 32% 31%, var(--mlb-ink, #171114) 0 9.2%, transparent 10.2%),
          radial-gradient(circle at 68% 31%, var(--mlb-ink, #171114) 0 9.2%, transparent 10.2%),
          radial-gradient(circle at 50% 50%, var(--mlb-ink, #171114) 0 11.5%, transparent 12.5%),
          radial-gradient(circle at 32% 69%, var(--mlb-ink, #171114) 0 9.2%, transparent 10.2%),
          radial-gradient(circle at 68% 69%, var(--mlb-ink, #171114) 0 9.2%, transparent 10.2%),
          radial-gradient(circle at 38% 28%, #FF6E7D 0%, #F23A4D 22%, var(--mlb-accent, #D81E36) 58%, var(--mlb-accent-deep, #B3122A) 100%);
        box-shadow:
          inset 0 9px 18px rgba(255, 255, 255, .18),
          inset 0 -14px 24px rgba(80, 0, 12, .2),
          0 10px 20px rgba(23, 17, 20, .18);
        isolation: isolate;
      }
      .mlb-widget-ring::before {
        content: '';
        position: absolute;
        inset: 7px;
        z-index: 1;
        border: 1px solid rgba(255, 248, 244, .28);
        border-radius: 50%;
        box-shadow: inset 0 2px 6px rgba(255, 255, 255, .12);
        pointer-events: none;
      }
      .mlb-yoyo-string {
        position: absolute;
        z-index: 4;
        left: 50%;
        top: -16px;
        width: 2px;
        height: 26px;
        border-radius: 2px;
        background: var(--mlb-ink, #171114);
        box-shadow: 0 0 0 1px rgba(255, 248, 244, .45);
        transform: rotate(14deg);
        transform-origin: bottom center;
        pointer-events: none;
      }
      .mlb-yoyo-string::before {
        content: '';
        position: absolute;
        left: -5px;
        top: -7px;
        width: 12px;
        height: 8px;
        border: 2px solid var(--mlb-accent, #D81E36);
        border-radius: 50%;
        background: transparent;
        box-shadow: 0 0 0 1px var(--mlb-ink, #171114);
      }
      .mlb-ring {
        position: absolute;
        inset: 0;
        z-index: 2;
        width: 176px;
        height: 176px;
      }
      .mlb-widget-time {
        max-width: 100%;
        color: #1D1113;
        font-size: 34px;
        font-weight: 800;
        letter-spacing: -.8px;
        line-height: 1.05;
        font-variant-numeric: tabular-nums;
      }
      .mlb-widget[data-flash='true'] .mlb-widget-time {
        max-width: 100%;
        color: var(--mlb-accent, #D81E36);
        font-size: 13px;
        line-height: 1.3;
      }
      .mlb-widget-state {
        color: #8A6B70;
        font-size: 9px;
        font-weight: 500;
        letter-spacing: .12em;
      }
      .mlb-widget-actions {
        gap: 8px;
        padding: 10px 14px 0;
      }
      .mlb-widget-primary {
        height: 40px;
        border: 1px solid var(--mlb-accent-deep, #B3122A);
        border-radius: 10px;
        background-image: none;
        font-size: 13px;
        font-weight: 600;
        box-shadow: 0 6px 14px rgba(216, 30, 54, .2);
      }
      .mlb-widget-primary:active {
        transform: translateY(1px);
        box-shadow: 0 2px 6px rgba(216, 30, 54, .18);
      }
      .mlb-widget-secondary {
        min-width: 82px;
        height: 40px;
        padding: 0 11px;
        border: 1px solid #E6C9CE;
        border-radius: 10px;
        background: #FFFFFF;
        color: #1D1113;
        font-size: 12.5px;
        font-weight: 600;
        box-shadow: none;
      }
      .mlb-widget-secondary:hover { background: #FFF5F2; }
      .mlb-reset-icon {
        display: block;
        width: 16px;
        height: 16px;
        flex: none;
        color: var(--mlb-accent, #D81E36);
      }
      .mlb-widget-hint {
        margin: 10px 16px 0;
        padding-top: 8px;
        border-top: 1px solid #F0DADD;
        color: #8A6B70;
        font-size: 9.5px;
      }
      .mlb-widget-credit {
        margin: 6px 16px 10px;
        color: #8A6B70;
        font-size: 8.5px;
        font-weight: 500;
        line-height: 1.35;
        letter-spacing: .01em;
        text-align: center;
      }
      .mlb-round {
        position: fixed;
        z-index: 70;
        width: 240px;
        height: 240px;
        padding: 0;
        border: 0;
        border-radius: 50%;
        background: transparent;
        box-shadow: none;
        pointer-events: auto;
        color: #1D1113;
        font-family: inherit;
        overflow: visible;
        outline: none;
      }
      .mlb-round:focus-visible .mlb-yoyo {
        outline: 3px solid rgba(216, 30, 54, .42);
        outline-offset: 5px;
      }
      .mlb-yoyo {
        position: absolute;
        top: 0;
        left: 0;
        width: 240px;
        height: 240px;
        border-radius: 50%;
        cursor: grab;
        touch-action: none;
        user-select: none;
      }
      .mlb-yoyo.is-dragging { cursor: grabbing; }
      .mlb-yoyo.is-open { cursor: default; }
      .mlb-yoyo::before { display: none; }
      .mlb-string {
        position: absolute;
        left: 50%;
        top: -46px;
        width: 24px;
        height: 52px;
        margin-left: -12px;
        padding: 0;
        border: 0;
        background: transparent;
        display: flex;
        flex-direction: column;
        align-items: center;
        cursor: pointer;
        z-index: 8;
        pointer-events: auto;
      }
      .mlb-string-loop {
        width: 16px;
        height: 16px;
        border: 1px solid var(--mlb-ink, #171114);
        border-radius: 50%;
        background: #FFFFFF;
        box-sizing: border-box;
        display: flex;
        align-items: center;
        justify-content: center;
        color: var(--mlb-ink, #171114);
      }
      .mlb-string-icon {
        display: flex;
        align-items: center;
        justify-content: center;
        pointer-events: none;
      }
      .mlb-string-icon .mlb-expand-svg {
        width: 9px;
        height: 9px;
      }
      .mlb-string-thread {
        width: 4px;
        height: 34px;
        margin-top: -1px;
        border: 1px solid var(--mlb-ink, #171114);
        border-radius: 3px;
        background: #FFFFFF;
        box-sizing: border-box;
      }
      .mlb-string:hover .mlb-string-loop {
        border-color: var(--mlb-accent, #D81E36);
        background: #FFF3F1;
      }
      .mlb-string:hover .mlb-string-icon { color: var(--mlb-accent, #D81E36); }
      .mlb-string:focus-visible {
        outline: 2px solid var(--mlb-accent, #D81E36);
        outline-offset: 3px;
        border-radius: 10px;
      }
      .mlb-closed {
        opacity: 0;
        transition: opacity .16s ease;
      }
      .mlb-yoyo:not(.is-open) .mlb-closed {
        opacity: 1;
        transition-delay: .66s;
      }
      .mlb-yoyo.is-open .mlb-closed {
        opacity: 0;
        transition-delay: 0s;
      }
      .mlb-yoyo::after {
        content: '';
        position: absolute;
        inset: 0;
        z-index: 3;
        border: 2px solid var(--mlb-accent-deep, #B3122A);
        border-radius: 50%;
        box-sizing: border-box;
        background-color: var(--mlb-accent, #D81E36);
        background-image:
          radial-gradient(circle at 34% 24%, rgba(255, 255, 255, .3) 0 6px, transparent 7px),
          radial-gradient(circle at 22% 26%, var(--mlb-ink, #171114) 0 24px, transparent 24.5px),
          radial-gradient(circle at 78% 26%, var(--mlb-ink, #171114) 0 24px, transparent 24.5px),
          radial-gradient(circle at 50% 50%, var(--mlb-ink, #171114) 0 27px, transparent 27.5px),
          radial-gradient(circle at 22% 74%, var(--mlb-ink, #171114) 0 24px, transparent 24.5px),
          radial-gradient(circle at 78% 74%, var(--mlb-ink, #171114) 0 24px, transparent 24.5px),
          linear-gradient(145deg, #F04A5A 0%, var(--mlb-accent, #D81E36) 46%, var(--mlb-accent-deep, #B3122A) 100%);
        box-shadow: inset 0 0 0 1px rgba(255, 240, 240, .16);
        opacity: 1;
        transition: opacity .22s ease;
        pointer-events: none;
      }
      .mlb-yoyo.is-open::after { opacity: 0; }
      .mlb-yoyo::after { display: none; }
      .mlb-shell {
        position: absolute;
        inset: 0;
        z-index: 4;
        width: 100%;
        height: 100%;
        pointer-events: none;
        overflow: visible;
      }
      .mlb-shell-half {
        transform-box: view-box;
        transform-origin: 120px 3px;
        transition: transform .65s cubic-bezier(.22, .9, .26, 1);
        will-change: transform;
      }
      .mlb-yoyo.is-open .mlb-shell-half-left { transform: rotate(84deg); }
      .mlb-yoyo.is-open .mlb-shell-half-right { transform: rotate(-84deg); }
      .mlb-round-inner {
        position: absolute;
        inset: 0;
        z-index: 1;
        border: 0;
        background: transparent;
        border-radius: 50%;
        box-shadow: none;
        overflow: visible;
      }
      .mlb-round-face {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        z-index: 0;
        pointer-events: none;
        filter: drop-shadow(0 8px 18px rgba(129, 30, 45, .12));
      }
      .mlb-round-glass {
        position: absolute;
        inset: 0;
        z-index: 0;
        border-radius: 50%;
        clip-path: circle(118px at 50% 50%);
        background: rgba(255, 255, 255, .34);
        backdrop-filter: blur(26px) saturate(140%);
        -webkit-backdrop-filter: blur(26px) saturate(140%);
        pointer-events: none;
        transition: opacity .22s ease;
      }
      .mlb-yoyo:not(.is-open) .mlb-round-inner { pointer-events: none; }
      .mlb-round[data-surface='glass'] .mlb-round-inner {
        background: transparent;
        border-color: transparent;
        backdrop-filter: none;
        -webkit-backdrop-filter: none;
        box-shadow: none;
      }
      .mlb-round-still {
        position: absolute;
        top: 9px;
        left: 50%;
        z-index: 2;
        width: 30px;
        height: 30px;
        object-fit: cover;
        object-position: 50% 30%;
        border-radius: 50%;
        border: 1.5px solid #FFFFFF;
        box-shadow: 0 2px 7px rgba(90, 22, 32, .24);
        transform: translateX(-50%);
        pointer-events: none;
      }
      .mlb-round-ring {
        position: absolute;
        inset: 2px;
        z-index: 1;
        width: calc(100% - 4px);
        height: calc(100% - 4px);
        pointer-events: none;
      }
      .mlb-round-readout {
        position: absolute;
        top: 50%;
        left: 0;
        z-index: 2;
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 1px;
        width: 100%;
        transform: translateY(-50%);
        pointer-events: none;
        text-align: center;
      }
      .mlb-round-time {
        color: #1D1113;
        font-size: 36px;
        font-weight: 800;
        line-height: 1;
        letter-spacing: -.02em;
        font-variant-numeric: tabular-nums;
        text-shadow: 0 1px 0 rgba(255, 255, 255, .55);
      }
      .mlb-round[data-phase='running'] .mlb-round-time { color: var(--mlb-accent-deep, #B3122A); }
      .mlb-round[data-phase='paused'] .mlb-round-time { opacity: .72; }
      .mlb-round[data-phase='done'] .mlb-round-time { color: var(--mlb-accent, #D81E36); }
      .mlb-round-state {
        color: var(--mlb-accent, #D81E36);
        font-size: 9px;
        font-weight: 700;
        line-height: 1.35;
        letter-spacing: .05em;
      }
      .mlb-round-actions {
        position: absolute;
        bottom: 15px;
        left: 50%;
        z-index: 3;
        display: flex;
        align-items: center;
        gap: 6px;
        transform: translateX(-50%);
      }
      .mlb-round-primary {
        min-width: 68px;
        height: 25px;
        padding: 0 10px;
        border: 1px solid var(--mlb-accent-deep, #B3122A);
        border-radius: 13px;
        background: var(--mlb-accent, #D81E36);
        color: #FFF8F4;
        font-family: inherit;
        font-size: 10px;
        font-weight: 700;
        line-height: 23px;
        text-align: center;
        cursor: pointer;
        box-shadow: 0 2px 0 #8E0B1E, 0 4px 8px rgba(110, 12, 28, .2);
      }
      .mlb-round-primary:hover { background: #C4172E; }
      .mlb-round-primary:focus-visible { outline: 2px solid var(--mlb-accent, #D81E36); outline-offset: 2px; }
      .mlb-round-reset {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 25px;
        height: 25px;
        padding: 0;
        border: 1px solid #E6A6B1;
        border-radius: 50%;
        background: rgba(255, 253, 251, .9);
        color: var(--mlb-accent, #D81E36);
        cursor: pointer;
      }
      .mlb-round-reset:hover { background: #FFF1ED; }
      .mlb-round-reset:focus-visible { outline: 2px solid var(--mlb-accent, #D81E36); outline-offset: 2px; }
      .mlb-round-reset svg { width: 12px; height: 12px; }
      .mlb-round-surface {
        position: absolute;
        top: 11px;
        left: 11px;
        z-index: 3;
        display: inline-flex;
        align-items: center;
        gap: 3px;
        height: 18px;
        padding: 0 6px 0 4px;
        border: 1px solid rgba(200, 171, 176, .75);
        border-radius: 9px;
        background: rgba(255, 253, 251, .82);
        color: #6E454C;
        font-family: inherit;
        font-size: 8px;
        font-weight: 600;
        line-height: 16px;
        cursor: pointer;
      }
      .mlb-round-surface:hover { background: #FFFFFF; }
      .mlb-round-surface:focus-visible { outline: 2px solid var(--mlb-accent, #D81E36); outline-offset: 2px; }
      .mlb-round-surface-dot {
        display: block;
        width: 7px;
        height: 7px;
        border-radius: 50%;
        background: #F1D2D5;
        box-shadow: inset 0 0 0 1px rgba(179, 18, 42, .22);
      }
      .mlb-round[data-surface='glass'] .mlb-round-surface-dot {
        background: linear-gradient(135deg, #FFFFFF, #E9DADD);
      }
      .mlb-lid {
        position: absolute;
        top: 0;
        width: 50%;
        height: 100%;
        z-index: 2;
        overflow: hidden;
        pointer-events: none;
        transform: rotate(0deg);
        transition: transform .65s cubic-bezier(.22, .9, .26, 1);
        backface-visibility: hidden;
        will-change: transform;
      }
      .mlb-lid-left { left: 0; transform-origin: 100% 0; }
      .mlb-lid-right { right: 0; transform-origin: 0 0; }
      .mlb-lid-skin {
        position: absolute;
        top: 0;
        width: 100%;
        height: 100%;
        border: 2px solid var(--mlb-accent-deep, #B3122A);
        border-radius: 120px 0 0 120px;
        box-sizing: border-box;
        background-color: var(--mlb-accent, #D81E36);
        background-size: 240px 240px;
        background-repeat: no-repeat;
        background-position: left top;
        background-image:
          radial-gradient(circle at 34% 24%, rgba(255, 255, 255, .3) 0 6px, transparent 7px),
          radial-gradient(circle at 22% 26%, var(--mlb-ink, #171114) 0 24px, transparent 24.5px),
          radial-gradient(circle at 78% 26%, var(--mlb-ink, #171114) 0 24px, transparent 24.5px),
          radial-gradient(circle at 50% 50%, var(--mlb-ink, #171114) 0 27px, transparent 27.5px),
          radial-gradient(circle at 22% 74%, var(--mlb-ink, #171114) 0 24px, transparent 24.5px),
          radial-gradient(circle at 78% 74%, var(--mlb-ink, #171114) 0 24px, transparent 24.5px),
          linear-gradient(145deg, #F04A5A 0%, var(--mlb-accent, #D81E36) 46%, var(--mlb-accent-deep, #B3122A) 100%);
        box-shadow: inset 0 0 0 1px rgba(255, 240, 240, .16);
      }
      .mlb-lid-right .mlb-lid-skin {
        left: auto;
        right: 0;
        border-radius: 0 120px 120px 0;
        background-position: right top;
      }
      .mlb-yoyo.is-open .mlb-lid-left { transform: rotate(84deg); }
      .mlb-yoyo.is-open .mlb-lid-right { transform: rotate(-84deg); }
      .mlb-round-close {
        position: absolute;
        top: -8px;
        right: -8px;
        z-index: 10;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 24px;
        height: 24px;
        padding: 0;
        border: 1px solid #E6C9CE;
        border-radius: 50%;
        background: #FFFDFB;
        color: #6E454C;
        cursor: pointer;
        box-shadow: 0 3px 8px rgba(94, 20, 30, .18);
      }
      .mlb-round-close:hover { color: var(--mlb-accent, #D81E36); border-color: #E3A6B0; }
      .mlb-round-close:focus-visible { outline: 2px solid var(--mlb-accent, #D81E36); outline-offset: 2px; }
      .mlb-round-close svg { width: 12px; height: 12px; }
      .mlb-resize {
        position: absolute;
        right: -5px;
        bottom: -5px;
        z-index: 11;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 22px;
        height: 22px;
        padding: 0;
        border: 1px solid #E3A6B0;
        border-radius: 50%;
        background: #FFFDFB;
        color: var(--mlb-accent-deep, #B3122A);
        cursor: nwse-resize;
        touch-action: none;
        box-shadow: 0 3px 8px rgba(94, 20, 30, .2);
      }
      .mlb-resize:hover { border-color: var(--mlb-accent, #D81E36); background: #FFF3F1; }
      .mlb-resize:focus-visible { outline: 2px solid var(--mlb-accent, #D81E36); outline-offset: 2px; }
      .mlb-resize-grip {
        display: block;
        width: 9px;
        height: 9px;
        border-right: 2px solid currentColor;
        border-bottom: 2px solid currentColor;
        border-radius: 0 0 2px 0;
        transform: translate(1px, -1px);
      }
      .mlb-round[data-resizing='true'] .mlb-yoyo { cursor: nwse-resize; }
      .mlb-round-info {
        position: absolute;
        top: 40px;
        left: 40px;
        z-index: 30;
        display: grid;
        place-items: center;
        width: 22px;
        pointer-events: auto;
        height: 22px;
        padding: 0;
        border: 1px solid rgba(23, 17, 20, .12);
        border-radius: 50%;
        background: rgba(255, 255, 255, .84);
        color: var(--mlb-accent-deep, #B3122A);
        box-shadow: 0 2px 6px rgba(23, 17, 20, .12);
        cursor: pointer;
        backdrop-filter: blur(8px);
      }
      .mlb-round-info:hover { background: #FFFFFF; }
      .mlb-round-info:focus-visible { outline: 2px solid var(--mlb-accent, #D81E36); outline-offset: 2px; }
      .mlb-round-info-mark {
        font-size: 11px;
        font-style: italic;
        font-weight: 700;
        line-height: 1;
        transform: translateY(-1px);
      }
      .mlb-round-sound {
        position: absolute;
        top: 40px;
        left: 68px;
        z-index: 12;
        display: grid;
        place-items: center;
        width: 22px;
        height: 22px;
        padding: 0;
        border: 1px solid rgba(23, 17, 20, .12);
        border-radius: 50%;
        background: rgba(255, 255, 255, .84);
        color: var(--mlb-accent-deep, #B3122A);
        box-shadow: 0 2px 6px rgba(23, 17, 20, .12);
        cursor: pointer;
        backdrop-filter: blur(8px);
      }
      .mlb-round-sound:hover { background: #FFFFFF; }
      .mlb-round-sound:focus-visible { outline: 2px solid var(--mlb-accent, #D81E36); outline-offset: 2px; }
      .mlb-round-sound.is-muted {
        background: rgba(255, 255, 255, .84);
        border-color: rgba(23, 17, 20, .12);
        box-shadow: 0 2px 6px rgba(23, 17, 20, .12);
        color: var(--mlb-accent-deep, #B3122A);
      }
      .mlb-sound-icon {
        width: 14px;
        height: 14px;
        display: block;
      }
      .mlb-round-info-panel {
        position: absolute;
        top: 62px;
        left: 20px;
        z-index: 13;
        width: 194px;
        padding: 10px 12px;
        border: 1px solid #EBCBD0;
        border-radius: 12px;
        background: #FFFDFB;
        color: #3A2629;
        box-shadow: 0 10px 24px rgba(70, 20, 28, .22);
        font-size: 10px;
        line-height: 1.45;
      }
      .mlb-round-info-panel strong {
        display: block;
        margin-bottom: 3px;
        color: var(--mlb-ink, #171114);
        font-size: 11px;
      }
      .mlb-round-info-panel p { margin: 0 0 4px; }
      .mlb-round-info-panel p:last-child { margin-bottom: 0; }
      .mlb-info-credit { margin-bottom: 7px !important; }
      .mlb-update-row {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        padding-top: 7px;
        border-top: 1px solid rgba(23, 17, 20, .1);
      }
      .mlb-version {
        color: #7A5C60;
        font-size: 9.5px;
        font-variant-numeric: tabular-nums;
        letter-spacing: .01em;
      }
      .mlb-update-check {
        flex: none;
        padding: 4px 7px;
        border: 1px solid rgba(216, 30, 54, .32);
        border-radius: 999px;
        background: rgba(216, 30, 54, .06);
        color: var(--mlb-accent-deep, #B3122A);
        font-family: inherit;
        font-size: 9.5px;
        line-height: 1;
        cursor: pointer;
        white-space: nowrap;
      }
      .mlb-update-check:hover { background: rgba(216, 30, 54, .12); }
      .mlb-update-check:focus-visible { outline: 2px solid var(--mlb-accent, #D81E36); outline-offset: 2px; }
      .mlb-update-check:disabled { opacity: .55; cursor: wait; }
      .mlb-update-status {
        min-height: 13px;
        margin: 5px 0 0 !important;
        color: #7A5C60;
        font-size: 9px;
        line-height: 1.35;
      }
      .mlb-update-status[data-tone='available'] { color: var(--mlb-accent-deep, #B3122A); font-weight: 600; }
      .mlb-update-status[data-tone='error'] { color: #9A3A3A; }
      .mlb-update-prompt {
        margin-top: 6px;
        padding: 7px 8px;
        border: 1px dashed rgba(216, 30, 54, .3);
        border-radius: 8px;
        background: rgba(216, 30, 54, .045);
      }
      .mlb-update-prompt[hidden] { display: none; }
      .mlb-update-prompt-text {
        margin: 0 0 5px !important;
        color: #6E454C;
        font-size: 9px;
        line-height: 1.4;
        user-select: text;
        word-break: break-word;
      }
      .mlb-update-copy {
        width: 100%;
        padding: 4px 6px;
        border: 1px solid rgba(216, 30, 54, .28);
        border-radius: 6px;
        background: rgba(255, 255, 255, .72);
        color: var(--mlb-accent-deep, #B3122A);
        font-family: inherit;
        font-size: 9px;
        line-height: 1.2;
        cursor: pointer;
      }
      .mlb-update-copy:hover { background: #FFFFFF; }
      .mlb-update-copy:focus-visible { outline: 2px solid var(--mlb-accent, #D81E36); outline-offset: 2px; }
      .mlb-sound {
        display: flex;
        align-items: center;
        gap: 5px;
        width: 100%;
        margin: 6px 0 5px;
        padding: 5px 7px;
        border: 1px solid rgba(23, 17, 20, .16);
        border-radius: 8px;
        background: rgba(255, 255, 255, .58);
        color: var(--mlb-ink, #171114);
        font-family: inherit;
        font-size: 10px;
        line-height: 1.2;
        text-align: left;
        cursor: pointer;
      }
      .mlb-sound:hover { background: rgba(255, 255, 255, .88); }
      .mlb-sound:focus-visible { outline: 2px solid var(--mlb-accent, #D81E36); outline-offset: 2px; }
      .mlb-sound-mark {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 15px;
        height: 15px;
        border-radius: 50%;
        background: var(--mlb-accent, #D81E36);
        color: #FFFFFF;
        font-size: 10px;
        font-weight: 800;
      }
      .mlb-sound-note {
        margin: 0 !important;
        color: rgba(23, 17, 20, .56);
        font-size: 9px;
        line-height: 1.35;
      }
      @media (max-width: 420px) {
        .mlb-widget { width: calc(100vw - 16px); }
      }
      @media (prefers-reduced-motion: reduce) {
        .mlb-timer, .mlb-art, .mlb-expand, .mlb-widget-primary, .mlb-widget-secondary, .mlb-widget-collapse,
        .mlb-lid, .mlb-round-primary, .mlb-round-reset, .mlb-round-close {
          transition: none;
          animation: none;
        }
        .mlb-timer[data-phase='running'] .mlb-art,
        .mlb-widget[data-phase='running'] .mlb-shell { animation: none; }
        .mlb-timer:hover, .mlb-timer:active .mlb-art,
        .mlb-widget-primary:active { transform: none; }
      }
    
      /* framework-free host: the widget lives inside an arbitrary container */
      .mlb-widget-host {
        position: absolute;
        inset: 0;
        z-index: 70;
        overflow: visible;
        pointer-events: none;
      }
      .mlb-widget-host .mlb-round {
        position: absolute;
        margin: 0;
        pointer-events: auto;
      }
      .mlb-widget-host .mlb-round[hidden] { display: none; }
      .mlb-widget-host .mlb-round-info-panel[hidden] { display: none; }
      .mlb-widget-host .mlb-sound-slash { display: none; }
      .mlb-widget-host .mlb-round-sound.is-muted .mlb-sound-slash { display: inline; }
      .mlb-widget-host .mlb-round-sound.is-muted .mlb-sound-wave { display: none; }
      .mlb-widget-host .mlb-round-info { top: 40px; left: 40px; }
      .mlb-widget-host .mlb-round-readout { pointer-events: none; }
      .mlb-widget-host .mlb-round-actions { pointer-events: auto; }
`;

  function formatTime(totalSeconds) {
    const safe = Math.max(0, totalSeconds);
    const minutes = Math.floor(safe / 60);
    const seconds = safe % 60;
    return `${minutes}:${String(seconds).padStart(2, '0')}`;
  }

  function createMemoryStorage() {
    const values = Object.create(null);
    return {
      getItem(key) {
        return Object.prototype.hasOwnProperty.call(values, key) ? values[key] : null;
      },
      setItem(key, value) {
        values[key] = String(value);
      },
    };
  }

  function createStorage(injected) {
    if (injected && typeof injected.getItem === 'function' && typeof injected.setItem === 'function') {
      return injected;
    }
    try {
      const local = typeof window !== 'undefined' ? window.localStorage : null;
      if (local) {
        const probe = '__yoyo_probe__';
        local.setItem(probe, '1');
        local.removeItem(probe);
        return local;
      }
    } catch (error) {
      /* file:// or private mode may deny storage; fall back to memory */
    }
    return createMemoryStorage();
  }

  function normalizeLocale(locale) {
    if (typeof locale === 'function') return locale;
    if (locale && typeof locale === 'object') {
      return (key) => (Object.prototype.hasOwnProperty.call(locale, key) ? locale[key] : DEFAULT_LOCALE[key] || key);
    }
    return (key) => DEFAULT_LOCALE[key] || key;
  }

  function createChime(storage, initialEnabled) {
    let context = null;
    let enabled = typeof initialEnabled === 'boolean'
      ? initialEnabled
      : storage.getItem(SOUND_STORAGE_KEY) !== 'off';

    function persist() {
      try {
        storage.setItem(SOUND_STORAGE_KEY, enabled ? 'on' : 'off');
      } catch (error) {
        /* session-only fallback */
      }
    }

    function ensureContext() {
      if (context) return context;
      const AudioContextClass = typeof window !== 'undefined' && (window.AudioContext || window.webkitAudioContext);
      if (!AudioContextClass) return null;
      try {
        context = new AudioContextClass();
      } catch (error) {
        return null;
      }
      return context;
    }

    function schedule(audio) {
      const start = audio.currentTime + 0.05;
      const master = audio.createGain();
      master.gain.value = 0.36;
      let tail = audio.destination;
      if (typeof audio.createDynamicsCompressor === 'function') {
        const compressor = audio.createDynamicsCompressor();
        compressor.threshold.value = -22;
        compressor.knee.value = 20;
        compressor.ratio.value = 3;
        compressor.attack.value = 0.006;
        compressor.release.value = 0.3;
        compressor.connect(audio.destination);
        tail = compressor;
      }
      if (typeof audio.createBiquadFilter === 'function') {
        const filter = audio.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.value = 1750;
        filter.Q.value = 0.55;
        filter.connect(tail);
        tail = filter;
      }
      master.connect(tail);

      CHIME_NOTES.forEach(([frequency, offset, duration, level]) => {
        const body = audio.createOscillator();
        const bodyGain = audio.createGain();
        body.type = 'sine';
        body.frequency.value = frequency;
        const attack = 0.035;
        const release = 0.11;
        bodyGain.gain.setValueAtTime(0.0001, start + offset);
        bodyGain.gain.exponentialRampToValueAtTime(level, start + offset + attack);
        bodyGain.gain.setValueAtTime(level, start + offset + Math.max(attack, duration - release));
        bodyGain.gain.exponentialRampToValueAtTime(0.0001, start + offset + duration);
        body.connect(bodyGain);
        bodyGain.connect(master);
        body.start(start + offset);
        body.stop(start + offset + duration + 0.02);

        const shimmer = audio.createOscillator();
        const shimmerGain = audio.createGain();
        shimmer.type = 'sine';
        shimmer.frequency.value = frequency * 2;
        shimmerGain.gain.setValueAtTime(0.0001, start + offset);
        shimmerGain.gain.exponentialRampToValueAtTime(level * 0.05, start + offset + 0.06);
        shimmerGain.gain.setValueAtTime(level * 0.05, start + offset + Math.max(0.06, duration * 0.8 - 0.12));
        shimmerGain.gain.exponentialRampToValueAtTime(0.0001, start + offset + duration * 0.8);
        shimmer.connect(shimmerGain);
        shimmerGain.connect(master);
        shimmer.start(start + offset);
        shimmer.stop(start + offset + duration * 0.8 + 0.02);
      });
    }

    return {
      unlock() {
        const audio = ensureContext();
        if (!audio) return;
        if (audio.state === 'suspended') audio.resume().catch(() => {});
      },
      play() {
        if (!enabled) return;
        const audio = ensureContext();
        if (!audio) return;
        if (audio.state === 'suspended') {
          audio.resume().then(() => schedule(audio)).catch(() => {});
          return;
        }
        schedule(audio);
      },
      toggle() {
        enabled = !enabled;
        persist();
        if (enabled) this.unlock();
        return enabled;
      },
      isEnabled() {
        return enabled;
      },
      dispose() {
        if (context && typeof context.close === 'function') context.close().catch(() => {});
        context = null;
      },
    };
  }

  function versionParts(value) {
    return String(value || '')
      .trim()
      .replace(/^v/i, '')
      .split('-')[0]
      .split('.')
      .map((part) => {
        const match = /^\d+/.exec(part);
        return match ? Number(match[0]) : 0;
      });
  }

  function compareVersions(a, b) {
    const left = versionParts(a);
    const right = versionParts(b);
    const length = Math.max(left.length, right.length);
    for (let index = 0; index < length; index += 1) {
      const one = left[index] || 0;
      const two = right[index] || 0;
      if (one !== two) return one > two ? 1 : -1;
    }
    return 0;
  }

  function createYoyoWidget(options) {
    const opts = options || {};
    const container = opts.container;
    if (!container || typeof container.appendChild !== 'function') {
      throw new Error('createYoyoWidget requires a container element');
    }
    const storage = createStorage(opts.storage);
    const tr = normalizeLocale(opts.locale);
    const chime = createChime(storage, opts.soundEnabled);
    const callbacks = {
      onPhaseChange: typeof opts.onPhaseChange === 'function' ? opts.onPhaseChange : null,
      onFinish: typeof opts.onFinish === 'function' ? opts.onFinish : null,
    };
    const clockMode = opts.clock === 'external' ? 'external' : 'local';
    const onIntent = typeof opts.onIntent === 'function' ? opts.onIntent : null;
    const currentVersion = typeof opts.version === 'string' && opts.version.trim() ? opts.version.trim() : 'dev';
    const updateUrl = typeof opts.updateUrl === 'string' && opts.updateUrl.trim()
      ? opts.updateUrl.trim()
      : DEFAULT_UPDATE_URL;
    const repoUrl = typeof opts.repoUrl === 'string' && opts.repoUrl.trim()
      ? opts.repoUrl.trim()
      : DEFAULT_REPO_URL;

    let host = null;
    let root = null;
    let yoyo = null;
    let refs = null;
    let mounted = false;
    let visible = false;
    let lidOpen = false;
    let lidTimer = 0;
    let infoOpen = false;
    let updating = false;
    let copyTimer = 0;
    let soundOn = chime.isEnabled();
    let pos = null;
    let size = WIDGET_SIZE;
    let needsDefaultPosition = false;
    let dragging = false;
    let resizing = false;
    let dragState = null;
    let resizeState = null;
    let resizeObserver = null;
    let theme = opts.theme || {};

    let storeState = {
      phase: 'idle',
      remaining: FOCUS_SECONDS,
      remainingMs: FOCUS_SECONDS * 1000,
      rounds: 0,
      flash: '',
    };
    let deadline = 0;
    let tickId = 0;
    let flashId = 0;
    let doneId = 0;
    let externalBaseMs = 0;
    let externalBaseAt = 0;
    let externalTickId = 0;
    let destroyed = false;

    function readPrefs() {
      try {
        const raw = storage.getItem(WIDGET_STORAGE_KEY);
        if (!raw) return { open: false, pos: null, size: WIDGET_SIZE };
        const value = JSON.parse(raw);
        const nextPos = value && Number.isFinite(value.x) && Number.isFinite(value.y)
          ? { x: value.x, y: value.y }
          : null;
        const nextSize = value && Number.isFinite(value.size)
          ? Math.min(WIDGET_MAX_SIZE, Math.max(WIDGET_MIN_SIZE, Math.round(value.size)))
          : WIDGET_SIZE;
        return { open: value ? !!value.open : false, pos: nextPos, size: nextSize };
      } catch (error) {
        return { open: false, pos: null, size: WIDGET_SIZE };
      }
    }

    function writePrefs(patch) {
      try {
        const current = readPrefs();
        const has = (key) => Object.prototype.hasOwnProperty.call(patch, key);
        const nextPos = has('pos') ? patch.pos : current.pos;
        const nextSize = has('size') ? patch.size : current.size;
        storage.setItem(WIDGET_STORAGE_KEY, JSON.stringify({
          open: has('open') ? patch.open : current.open,
          x: nextPos ? nextPos.x : null,
          y: nextPos ? nextPos.y : null,
          size: nextSize,
        }));
      } catch (error) {
        /* position is a convenience */
      }
    }

    function containerSize() {
      const rect = typeof container.getBoundingClientRect === 'function' ? container.getBoundingClientRect() : null;
      const width = container.clientWidth || container.offsetWidth || (rect ? rect.width : 0) || 0;
      const height = container.clientHeight || container.offsetHeight || (rect ? rect.height : 0) || 0;
      /* A host shell may hand us a zero-sized layer during first paint.
         Never fall back to the window: the widget must stay inside its host. */
      if (width < 80 || height < 80) return { width: 0, height: 0 };
      return { width, height };
    }

    function maxSize() {
      const area = containerSize();
      if (!area.width || !area.height) return WIDGET_MAX_SIZE;
      return Math.max(WIDGET_MIN_SIZE, Math.min(WIDGET_MAX_SIZE, area.width - WIDGET_MARGIN * 2, area.height - WIDGET_MARGIN * 2));
    }

    function clampPos(x, y, width, height) {
      const area = containerSize();
      if (!area.width || !area.height) {
        return {
          x: Math.max(WIDGET_MARGIN, Number.isFinite(x) ? x : WIDGET_MARGIN),
          y: Math.max(WIDGET_MARGIN, Number.isFinite(y) ? y : WIDGET_MARGIN),
        };
      }
      const maxX = Math.max(WIDGET_MARGIN, area.width - width - WIDGET_MARGIN);
      const maxY = Math.max(WIDGET_MARGIN, area.height - height - WIDGET_MARGIN);
      return {
        x: Math.min(Math.max(Number.isFinite(x) ? x : WIDGET_MARGIN, WIDGET_MARGIN), maxX),
        y: Math.min(Math.max(Number.isFinite(y) ? y : WIDGET_MARGIN, WIDGET_MARGIN), maxY),
      };
    }

    function defaultPosition(nextSize) {
      const area = containerSize();
      if (!area.width || !area.height) return { x: WIDGET_MARGIN, y: WIDGET_MARGIN };
      const bottomMargin = 24;
      /* leave room for the string and the open lid above the disc */
      const roomForString = 104;
      const preferredY = area.height - nextSize - bottomMargin;
      const y = Math.max(WIDGET_MARGIN, Math.min(preferredY, area.height - nextSize - WIDGET_MARGIN));
      return clampPos(
        area.width - nextSize - WIDGET_DEFAULT_OFFSET,
        Math.max(y, Math.min(roomForString, preferredY)),
        nextSize,
        nextSize
      );
    }

    function notifyPhase() {
      const snapshot = {
        phase: storeState.phase,
        remainingMs: storeState.remainingMs,
        rounds: storeState.rounds,
        flash: storeState.flash,
        visible,
      };
      if (callbacks.onPhaseChange) {
        try {
          callbacks.onPhaseChange({ ...snapshot });
        } catch (error) {
          /* consumer errors must not stop the timer */
        }
      }
    }

    function emit() {
      render();
      notifyPhase();
    }

    function adopt(next) {
      if (clockMode !== 'external' || !next) return getState();
      const phases = ['idle', 'running', 'paused', 'done'];
      const phase = phases.indexOf(next.phase) >= 0 ? next.phase : storeState.phase;
      const remainingMs = Number.isFinite(Number(next.remainingMs))
        ? Math.max(0, Math.round(Number(next.remainingMs)))
        : storeState.remainingMs;
      const rounds = Number.isFinite(Number(next.rounds))
        ? Math.max(0, Math.round(Number(next.rounds)))
        : storeState.rounds;

      if (phase === storeState.phase && remainingMs === storeState.remainingMs && rounds === storeState.rounds) {
        return getState();
      }

      const wasDone = storeState.phase === 'done';
      const intentFlash = ['timer.startFlash', 'timer.resumeFlash', 'timer.pauseFlash', 'timer.resetFlash'].indexOf(storeState.flash) >= 0;
      clearTick();
      clearDone();
      if (!intentFlash) clearFlash();
      externalBaseMs = remainingMs;
      externalBaseAt = Date.now();
      storeState = {
        ...storeState,
        phase,
        remaining: Math.max(0, Math.min(FOCUS_SECONDS, Math.ceil(remainingMs / 1000))),
        remainingMs,
        rounds,
        flash: intentFlash ? storeState.flash : '',
      };

      if (phase === 'done' && !wasDone) {
        clearFlash();
        chime.play();
        storeState.flash = 'timer.done';
        flashId = setTimeout(() => {
          flashId = 0;
          if (storeState.flash === 'timer.done') patch({ flash: '' });
        }, FLASH_MS);
      }

      if (phase === 'running') startExternalTick();
      else clearExternalTick();
      render();
      notifyPhase();
      return getState();
    }

    function clearTick() {
      if (tickId) {
        clearInterval(tickId);
        tickId = 0;
      }
    }

    function clearFlash() {
      if (flashId) {
        clearTimeout(flashId);
        flashId = 0;
      }
    }

    function clearDone() {
      if (doneId) {
        clearTimeout(doneId);
        doneId = 0;
      }
    }

    function clearExternalTick() {
      if (externalTickId) {
        clearInterval(externalTickId);
        externalTickId = 0;
      }
    }

    function startExternalTick() {
      clearExternalTick();
      if (clockMode !== 'external' || storeState.phase !== 'running') return;
      externalTickId = setInterval(() => {
        if (clockMode === 'external' && storeState.phase === 'running') render();
      }, 250);
    }

    function displayRemainingMs() {
      if (clockMode === 'external' && storeState.phase === 'running' && externalBaseAt) {
        return Math.max(0, externalBaseMs - (Date.now() - externalBaseAt));
      }
      return storeState.remainingMs;
    }

    function patch(next) {
      storeState = { ...storeState, ...next };
      emit();
    }

    function showFlash(key) {
      clearFlash();
      patch({ flash: key });
      flashId = setTimeout(() => {
        flashId = 0;
        if (storeState.flash === key) patch({ flash: '' });
      }, FLASH_MS);
    }

    function tick() {
      if (storeState.phase !== 'running') return;
      const ms = Math.max(0, deadline - Date.now());
      const seconds = Math.min(FOCUS_SECONDS, Math.ceil(ms / 1000));
      if (ms <= 0) {
        finish();
        return;
      }
      /* every tick reaches the host, even when the displayed second is unchanged */
      patch({ remaining: seconds, remainingMs: ms });
    }

    function startTick() {
      clearTick();
      tickId = setInterval(tick, TICK_MS);
    }

    function finish() {
      clearTick();
      clearDone();
      clearFlash();
      storeState = {
        ...storeState,
        phase: 'done',
        remaining: 0,
        remainingMs: 0,
        flash: '',
        rounds: storeState.rounds + 1,
      };
      chime.play();
      render();
      notifyPhase();
      if (callbacks.onFinish) {
        try {
          callbacks.onFinish({ phase: 'done', remainingMs: 0, rounds: storeState.rounds });
        } catch (error) {
          /* consumer error */
        }
      }
      doneId = setTimeout(() => {
        doneId = 0;
        if (storeState.phase === 'done') resetToIdle(true);
      }, DONE_RESET_MS);
    }

    function resetToIdle(withFlash) {
      clearTick();
      clearDone();
      clearFlash();
      storeState = {
        ...storeState,
        phase: 'idle',
        remaining: FOCUS_SECONDS,
        remainingMs: FOCUS_SECONDS * 1000,
        flash: '',
      };
      render();
      notifyPhase();
      if (withFlash) showFlash('timer.resetFlash');
    }

    function showIntentFlash(action) {
      const key = action === 'pause'
        ? 'timer.pauseFlash'
        : action === 'reset'
          ? 'timer.resetFlash'
          : action === 'resume'
            ? 'timer.resumeFlash'
            : 'timer.startFlash';
      showFlash(key);
    }

    function emitIntent(action) {
      if (clockMode !== 'external') return false;
      chime.unlock();
      showIntentFlash(action);
      if (onIntent) {
        try {
          onIntent(action, { phase: storeState.phase });
        } catch (error) {
          /* host failures must not change the last adopted frame */
        }
      }
      return true;
    }

    function startTimer() {
      if (clockMode === 'external') {
        emitIntent('start');
        return;
      }
      if (storeState.phase === 'running') return;
      const resuming = storeState.phase === 'paused';
      chime.unlock();
      clearDone();
      const base = storeState.phase === 'done' || storeState.remaining <= 0 ? FOCUS_SECONDS : storeState.remaining;
      deadline = Date.now() + base * 1000;
      storeState = { ...storeState, phase: 'running', remaining: base, remainingMs: base * 1000, flash: '' };
      startTick();
      showFlash(resuming ? 'timer.resumeFlash' : 'timer.startFlash');
      emit();
    }

    function pauseTimer() {
      if (clockMode === 'external') {
        emitIntent('pause');
        return;
      }
      if (storeState.phase !== 'running') return;
      const ms = Math.max(0, deadline - Date.now());
      if (ms <= 0) {
        finish();
        return;
      }
      clearTick();
      patch({ phase: 'paused', remaining: Math.ceil(ms / 1000), remainingMs: ms, flash: '' });
      showFlash('timer.pauseFlash');
    }

    function resetTimer() {
      if (clockMode === 'external') {
        emitIntent('reset');
        return;
      }
      resetToIdle(true);
    }

    function resumeTimer() {
      if (clockMode === 'external') {
        emitIntent('resume');
        return;
      }
      startTimer();
    }

    function toggleTimer() {
      if (clockMode === 'external') {
        if (storeState.phase === 'running') emitIntent('pause');
        else if (storeState.phase === 'paused') emitIntent('resume');
        else emitIntent('start');
        return;
      }
      if (storeState.phase === 'running') pauseTimer();
      else startTimer();
    }

    function toggleLid() {
      lidOpen = !lidOpen;
      render();
      if (!lidOpen) {
        infoOpen = false;
        render();
      }
    }

    function toggleInfo() {
      infoOpen = !infoOpen;
      render();
    }

    function toggleSound() {
      soundOn = chime.toggle();
      render();
    }

    function setTheme(nextTheme) {
      theme = nextTheme || {};
      applyTheme();
    }

    function applyTheme() {
      if (!host) return;
      const accent = theme.accent || theme.brand || theme.brandPrimary || '#D81E36';
      const deep = theme.accentDeep || theme.brandDeep || '#B3122A';
      const ink = theme.ink || theme.text || '#171114';
      host.style.setProperty('--mlb-accent', accent);
      host.style.setProperty('--mlb-accent-deep', deep);
      host.style.setProperty('--mlb-ink', ink);
    }

    function createIconSvg(kind) {
      if (kind === 'reset') {
        return '<svg class="mlb-reset-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M4.5 12a7.5 7.5 0 1 0 2.2-5.3M4.5 4.2v5h5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"></path></svg>';
      }
      if (kind === 'collapse') {
        return '<svg class="mlb-expand-svg" viewBox="0 0 16 16" aria-hidden="true" focusable="false"><path d="M9 7h5V2M7 9H2v5M14 2 9 7M2 14l5-5" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path></svg>';
      }
      return '<svg class="mlb-sound-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M4 9v6h4l5 4V5L8 9H4z" fill="currentColor"></path><path class="mlb-sound-wave" d="M16 8.5a5 5 0 0 1 0 7M18.8 6a9 9 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"></path><path class="mlb-sound-slash" d="M16 9l5 6M21 9l-5 6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"></path></svg>';
    }

    function template() {
      const uid = 'mlb-' + Math.random().toString(36).slice(2, 9);
      return `
        <div class="mlb-round" role="dialog" tabindex="0" aria-modal="false" data-surface="glass" data-phase="idle" data-lid="closed">
          <div class="mlb-yoyo">
            <div class="mlb-round-inner">
              <div class="mlb-round-glass" aria-hidden="true"></div>
              <svg class="mlb-round-face" viewBox="0 0 240 240" aria-hidden="true">
                <circle cx="120" cy="120" r="118" fill="rgba(255,255,255,.3)"></circle>
                <circle cx="120" cy="120" r="115.5" fill="none" stroke="#D81E36" stroke-width="5"></circle>
              </svg>
              <svg class="mlb-round-ring" viewBox="0 0 180 180" aria-hidden="true">
                <circle cx="90" cy="90" r="82" fill="none" stroke="#F1D2D5" stroke-width="5"></circle>
                <circle data-ring cx="90" cy="90" r="82" fill="none" stroke="#D81E36" stroke-width="5" stroke-linecap="round" transform="rotate(-90 90 90)"></circle>
              </svg>
              <button type="button" class="mlb-round-info" aria-expanded="false">
                <span class="mlb-round-info-mark" aria-hidden="true">i</span>
              </button>
              <button type="button" class="mlb-round-sound" aria-pressed="false">
                ${createIconSvg('sound')}
              </button>
              <div class="mlb-round-readout" aria-hidden="true">
                <span class="mlb-round-time">25:00</span>
                <span class="mlb-round-state">Ready</span>
              </div>
              <div class="mlb-round-actions">
                <button type="button" class="mlb-round-primary">Start focus</button>
                <button type="button" class="mlb-round-reset">${createIconSvg('reset')}</button>
              </div>
            </div>
            <button type="button" class="mlb-string">
              <span class="mlb-string-loop" aria-hidden="true"><span class="mlb-string-icon">${createIconSvg('collapse')}</span></span>
              <span class="mlb-string-thread" aria-hidden="true"></span>
            </button>
            <svg class="mlb-shell" viewBox="0 0 240 240" aria-hidden="true">
              <defs>
                <clipPath id="${uid}-left"><path d="M120 3 A117 117 0 0 0 120 237 Z"></path></clipPath>
                <clipPath id="${uid}-right"><path d="M120 3 A117 117 0 0 1 120 237 Z"></path></clipPath>
              </defs>
              <g class="mlb-shell-half mlb-shell-half-left" clip-path="url(#${uid}-left)">
                <circle cx="120" cy="120" r="117" fill="#D81E36" stroke="#B3122A" stroke-width="2"></circle>
                <ellipse cx="72" cy="55" rx="16" ry="9" fill="rgba(255,255,255,.28)" transform="rotate(-28 72 55)"></ellipse>
                <circle cx="53" cy="62" r="27" fill="#171114"></circle>
                <circle cx="187" cy="62" r="27" fill="#171114"></circle>
                <circle cx="120" cy="120" r="30" fill="#171114"></circle>
                <circle cx="53" cy="178" r="27" fill="#171114"></circle>
                <circle cx="187" cy="178" r="27" fill="#171114"></circle>
              </g>
              <g class="mlb-shell-half mlb-shell-half-right" clip-path="url(#${uid}-right)">
                <circle cx="120" cy="120" r="117" fill="#D81E36" stroke="#B3122A" stroke-width="2"></circle>
                <ellipse cx="72" cy="55" rx="16" ry="9" fill="rgba(255,255,255,.28)" transform="rotate(-28 72 55)"></ellipse>
                <circle cx="53" cy="62" r="27" fill="#171114"></circle>
                <circle cx="187" cy="62" r="27" fill="#171114"></circle>
                <circle cx="120" cy="120" r="30" fill="#171114"></circle>
                <circle cx="53" cy="178" r="27" fill="#171114"></circle>
                <circle cx="187" cy="178" r="27" fill="#171114"></circle>
              </g>
              <g class="mlb-closed" aria-hidden="true">
                <circle cx="120" cy="120" r="117" fill="#D81E36" stroke="#B3122A" stroke-width="2"></circle>
                <ellipse cx="72" cy="55" rx="16" ry="9" fill="rgba(255,255,255,.28)" transform="rotate(-28 72 55)"></ellipse>
                <circle cx="53" cy="62" r="27" fill="#171114"></circle>
                <circle cx="187" cy="62" r="27" fill="#171114"></circle>
                <circle cx="120" cy="120" r="30" fill="#171114"></circle>
                <circle cx="53" cy="178" r="27" fill="#171114"></circle>
                <circle cx="187" cy="178" r="27" fill="#171114"></circle>
              </g>
            </svg>
          </div>
          <div class="mlb-round-info-panel" role="dialog" hidden>
            <strong></strong>
            <p class="mlb-info-credit"></p>
            <div class="mlb-update-row">
              <span class="mlb-version"></span>
              <button type="button" class="mlb-update-check"></button>
            </div>
            <p class="mlb-update-status" role="status" aria-live="polite"></p>
            <div class="mlb-update-prompt" hidden>
              <p class="mlb-update-prompt-text"></p>
              <button type="button" class="mlb-update-copy"></button>
            </div>
          </div>
        </div>`;
    }

    function setUpdateStatus(key, vars, tone) {
      if (!refs || !refs.updateStatus) return;
      refs.updateStatus.dataset.tone = tone || '';
      refs.updateStatus.textContent = key
        ? tr(key).replace('{version}', vars && vars.version ? vars.version : '')
        : '';
      if (tone !== 'available') setUpdatePrompt(null);
    }

    function setUpdatePrompt(latest) {
      if (!refs || !refs.updatePrompt) return;
      refs.updatePrompt.hidden = !latest;
      if (!latest) return;
      const text = tr('widget.updatePrompt')
        .replace('{version}', latest)
        .replace('{repo}', repoUrl);
      refs.updatePromptText.textContent = text;
      if (refs.updateCopy) {
        refs.updateCopy.textContent = tr('widget.updatePromptCopy');
        refs.updateCopy.setAttribute('aria-label', tr('widget.updatePromptCopy'));
      }
    }

    async function copyUpdatePrompt() {
      if (!refs || !refs.updatePromptText || !refs.updateCopy) return;
      const text = refs.updatePromptText.textContent || '';
      let copied = false;
      try {
        if (typeof navigator !== 'undefined' && navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(text);
          copied = true;
        }
      } catch (error) {
        copied = false;
      }
      if (!copied) {
        try {
          const area = document.createElement('textarea');
          area.value = text;
          area.setAttribute('readonly', 'readonly');
          area.style.position = 'fixed';
          area.style.left = '-9999px';
          document.body.appendChild(area);
          area.select();
          copied = document.execCommand('copy');
          area.remove();
        } catch (error) {
          copied = false;
        }
      }
      refs.updateCopy.textContent = copied
        ? tr('widget.updatePromptCopied')
        : tr('widget.updatePromptFailed');
      if (copyTimer) clearTimeout(copyTimer);
      copyTimer = setTimeout(() => {
        if (refs && refs.updateCopy) refs.updateCopy.textContent = tr('widget.updatePromptCopy');
      }, 1800);
    }

    async function checkForUpdates() {
      if (updating) return null;
      if (!refs || !refs.updateCheck) return null;
      updating = true;
      refs.updateCheck.disabled = true;
      refs.updateCheck.textContent = tr('widget.updateCheckingShort');
      setUpdateStatus('widget.updateChecking', null, '');

      let timer = 0;
      try {
        if (typeof fetch !== 'function') throw new Error('fetch unavailable');
        const controller = typeof AbortController === 'function' ? new AbortController() : null;
        if (controller) {
          timer = setTimeout(() => controller.abort(), UPDATE_TIMEOUT_MS);
        }
        const response = await fetch(updateUrl, {
          cache: 'no-store',
          headers: { accept: 'application/json' },
          signal: controller ? controller.signal : undefined,
        });
        if (!response.ok) throw new Error('HTTP ' + response.status);
        const payload = await response.json();
        const latest = payload && typeof payload.version === 'string' ? payload.version.trim() : '';
        if (!latest) throw new Error('missing version');
        const comparison = compareVersions(latest, currentVersion);
        if (comparison > 0) {
          setUpdateStatus('widget.updateAvailable', { version: latest }, 'available');
          setUpdatePrompt(latest);
          return { ok: true, status: 'available', currentVersion, latestVersion: latest };
        }
        if (comparison === 0) {
          setUpdateStatus('widget.updateCurrent', null, 'current');
          return { ok: true, status: 'current', currentVersion, latestVersion: latest };
        }
        setUpdateStatus('widget.updateAhead', { version: latest }, 'ahead');
        return { ok: true, status: 'ahead', currentVersion, latestVersion: latest };
      } catch (error) {
        setUpdateStatus('widget.updateError', null, 'error');
        return { ok: false, status: 'error', currentVersion, error: String(error && error.message ? error.message : error) };
      } finally {
        if (timer) clearTimeout(timer);
        updating = false;
        if (refs && refs.updateCheck) {
          refs.updateCheck.disabled = false;
          refs.updateCheck.textContent = tr('widget.update');
        }
      }
    }

    function ensureStyle() {
      if (typeof document === 'undefined') return;
      if (document.querySelector('style[data-yoyo-widget]')) return;
      const style = document.createElement('style');
      style.setAttribute('data-yoyo-widget', 'ladybug-yoyo-pomodoro');
      style.textContent = STYLE_TEXT;
      document.head.appendChild(style);
    }

    function build() {
      ensureStyle();
      const initial = readPrefs();
      size = Math.min(maxSize(), Math.max(WIDGET_MIN_SIZE, initial.size || WIDGET_SIZE));
      const staleCorner = initial.pos && initial.pos.x <= WIDGET_MARGIN && initial.pos.y <= WIDGET_MARGIN;
      const hasSavedPos = Boolean(initial.pos) && !staleCorner;
      const area = containerSize();
      needsDefaultPosition = !hasSavedPos && (!area.width || !area.height);
      pos = hasSavedPos ? clampPos(initial.pos.x, initial.pos.y, size, size) : defaultPosition(size);

      const previousPosition = container.style.position;
      const computed = typeof getComputedStyle === 'function' ? getComputedStyle(container).position : '';
      if (previousPosition !== 'relative' && (computed === 'static' || computed === '')) {
        container.style.position = 'relative';
        container.dataset.mlbPosition = 'relative';
      }

      host = document.createElement('div');
      host.className = 'mlb-widget-host';
      host.innerHTML = template();
      container.appendChild(host);
      root = host.querySelector('.mlb-round');
      yoyo = host.querySelector('.mlb-yoyo');
      refs = {
        info: root.querySelector('.mlb-round-info'),
        infoPanel: root.querySelector('.mlb-round-info-panel'),
        sound: root.querySelector('.mlb-round-sound'),
        soundSlash: root.querySelector('.mlb-sound-slash'),
        soundWave: root.querySelector('.mlb-sound-wave'),
        primary: root.querySelector('.mlb-round-primary'),
        reset: root.querySelector('.mlb-round-reset'),
        string: root.querySelector('.mlb-string'),
        time: root.querySelector('.mlb-round-time'),
        state: root.querySelector('.mlb-round-state'),
        ring: root.querySelector('[data-ring]'),
        infoTitle: root.querySelector('.mlb-round-info-panel strong'),
        infoCredit: root.querySelector('.mlb-info-credit'),
        version: root.querySelector('.mlb-version'),
        updateCheck: root.querySelector('.mlb-update-check'),
        updateStatus: root.querySelector('.mlb-update-status'),
        updatePrompt: root.querySelector('.mlb-update-prompt'),
        updatePromptText: root.querySelector('.mlb-update-prompt-text'),
        updateCopy: root.querySelector('.mlb-update-copy'),
      };
      root.setAttribute('aria-label', tr('widget.title'));
      refs.info.setAttribute('aria-label', tr('widget.info'));
      refs.info.title = tr('widget.info');
      refs.string.setAttribute('aria-label', tr('widget.collapse'));
      refs.string.title = tr('widget.collapse');
      refs.reset.setAttribute('aria-label', tr('widget.reset'));
      refs.reset.title = tr('widget.reset');
      refs.infoTitle.textContent = tr('widget.infoTitle');
      refs.infoCredit.textContent = tr('widget.credit');
      refs.version.textContent = tr('widget.version').replace('{version}', currentVersion);
      refs.updateCheck.textContent = tr('widget.update');
      refs.updateCheck.setAttribute('aria-label', tr('widget.update'));
      refs.updateCopy.textContent = tr('widget.updatePromptCopy');
      refs.updateCopy.setAttribute('aria-label', tr('widget.updatePromptCopy'));
      refs.updatePrompt.hidden = true;
      setUpdateStatus(null, null, '');
      refs.string.querySelector('.mlb-string-icon').innerHTML = createIconSvg('collapse');
      applyTheme();
      bind();
      applySize();
      applyPosition();
      render();
    }

    function applySize() {
      if (!root || !yoyo) return;
      root.style.width = size + 'px';
      root.style.height = size + 'px';
      yoyo.style.transform = 'scale(' + (size / WIDGET_SIZE) + ')';
      yoyo.style.transformOrigin = '0 0';
    }

    function applyPosition() {
      if (!root || !pos) return;
      root.style.left = pos.x + 'px';
      root.style.top = pos.y + 'px';
    }

    function render() {
      if (!root || !refs) return;
      const phase = storeState.phase;
      const shownMs = displayRemainingMs();
      const shownSeconds = Math.max(0, Math.min(FOCUS_SECONDS, Math.ceil(shownMs / 1000)));
      const progress = Math.max(0, Math.min(1, 1 - shownMs / (FOCUS_SECONDS * 1000)));
      const circumference = 2 * Math.PI * 82;
      const actionLabel = phase === 'running'
        ? tr('widget.pause')
        : phase === 'paused'
          ? tr('widget.resume')
          : phase === 'done'
            ? tr('widget.again')
            : tr('widget.start');
      root.dataset.phase = phase;
      root.dataset.lid = lidOpen ? 'open' : 'closed';
      root.dataset.resizing = resizing ? 'true' : 'false';
      yoyo.classList.toggle('is-open', lidOpen);
      yoyo.classList.toggle('is-dragging', dragging);
      refs.time.textContent = formatTime(shownSeconds);
      refs.state.textContent = storeState.flash ? tr(storeState.flash) : tr('phase.' + phase);
      refs.ring.setAttribute('stroke-dasharray', circumference + ' ' + circumference);
      refs.ring.setAttribute('stroke-dashoffset', String(circumference * (1 - progress)));
      refs.primary.textContent = actionLabel;
      refs.primary.setAttribute('aria-label', tr('widget.start') + ' / ' + tr('widget.pause'));
      refs.info.setAttribute('aria-expanded', infoOpen ? 'true' : 'false');
      refs.infoPanel.hidden = !infoOpen;
      if (refs.sound) {
        refs.sound.classList.toggle('is-muted', !soundOn);
        refs.sound.setAttribute('aria-pressed', soundOn ? 'false' : 'true');
        const soundLabel = soundOn ? tr('widget.mute') : tr('widget.unmute');
        refs.sound.setAttribute('aria-label', soundLabel);
        refs.sound.title = soundLabel;
      }
    }

    function bind() {
      root.addEventListener('keydown', (event) => {
        if (event.target !== event.currentTarget) return;
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          toggleLid();
        }
        if (event.key === 'Escape') {
          event.preventDefault();
          hide();
        }
      });
      refs.info.addEventListener('pointerdown', (event) => event.stopPropagation());
      refs.info.addEventListener('click', (event) => {
        event.stopPropagation();
        toggleInfo();
      });
      refs.sound.addEventListener('pointerdown', (event) => event.stopPropagation());
      refs.sound.addEventListener('click', (event) => {
        event.stopPropagation();
        toggleSound();
      });
      if (refs.updateCheck) {
        refs.updateCheck.addEventListener('pointerdown', (event) => event.stopPropagation());
        refs.updateCheck.addEventListener('click', (event) => {
          event.stopPropagation();
          void checkForUpdates();
        });
      }
      if (refs.updateCopy) {
        refs.updateCopy.addEventListener('pointerdown', (event) => event.stopPropagation());
        refs.updateCopy.addEventListener('click', (event) => {
          event.stopPropagation();
          void copyUpdatePrompt();
        });
      }
      refs.primary.addEventListener('pointerdown', (event) => event.stopPropagation());
      refs.primary.addEventListener('click', (event) => {
        event.stopPropagation();
        toggleTimer();
      });
      refs.reset.addEventListener('pointerdown', (event) => event.stopPropagation());
      refs.reset.addEventListener('click', (event) => {
        event.stopPropagation();
        resetTimer();
      });
      refs.string.addEventListener('pointerdown', (event) => event.stopPropagation());
      refs.string.addEventListener('click', (event) => {
        event.stopPropagation();
        hide();
      });
      yoyo.addEventListener('pointerdown', beginDrag);
      yoyo.addEventListener('pointermove', (event) => {
        moveDrag(event);
        moveResize(event);
      });
      yoyo.addEventListener('pointerup', (event) => {
        endDrag(event);
        endResize(event);
      });
      yoyo.addEventListener('pointercancel', (event) => {
        endDrag(event);
        endResize(event);
      });
      root.addEventListener('dblclick', (event) => {
        if (event.target && event.target.closest && event.target.closest('.mlb-round-primary, .mlb-round-reset, .mlb-round-info, .mlb-round-sound, .mlb-update-check, .mlb-update-copy, .mlb-string')) return;
        resetTimer();
      });
    }

    function beginDrag(event) {
      if (event.button !== undefined && event.button !== 0) return;
      const target = event.target;
      if (target && target.closest && target.closest('.mlb-round-primary, .mlb-round-reset, .mlb-round-info, .mlb-round-sound, .mlb-update-check, .mlb-update-copy, .mlb-string')) return;
      if (!root) return;
      const rect = root.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const distance = Math.hypot(event.clientX - centerX, event.clientY - centerY);
      const radius = rect.width / 2;
      if (distance > radius - 22 && distance < radius + 12) {
        beginResize(event);
        return;
      }
      dragState = {
        pointerId: event.pointerId,
        startX: event.clientX,
        startY: event.clientY,
        originX: pos.x,
        originY: pos.y,
        moved: false,
      };
      dragging = true;
      render();
      if (yoyo.setPointerCapture) yoyo.setPointerCapture(event.pointerId);
    }

    function moveDrag(event) {
      if (!dragState) return;
      const dx = event.clientX - dragState.startX;
      const dy = event.clientY - dragState.startY;
      if (!dragState.moved && Math.abs(dx) + Math.abs(dy) < 4) return;
      dragState.moved = true;
      pos = clampPos(dragState.originX + dx, dragState.originY + dy, size, size);
      applyPosition();
    }

    function endDrag(event) {
      if (!dragState) return;
      const state = dragState;
      dragState = null;
      dragging = false;
      render();
      if (yoyo.releasePointerCapture) {
        try { yoyo.releasePointerCapture(state.pointerId); } catch (error) { /* already released */ }
      }
      if (!state.moved) {
        toggleLid();
        return;
      }
      writePrefs({ pos });
    }

    function beginResize(event) {
      event.stopPropagation();
      if (event.button !== undefined && event.button !== 0) return;
      if (!root) return;
      const rect = root.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      resizeState = {
        pointerId: event.pointerId,
        startDist: Math.hypot(event.clientX - centerX, event.clientY - centerY),
        centerX: pos.x + size / 2,
        centerY: pos.y + size / 2,
        startSize: size,
        moved: false,
      };
      resizing = true;
      render();
      if (yoyo.setPointerCapture) yoyo.setPointerCapture(event.pointerId);
    }

    function moveResize(event) {
      if (!resizeState) return;
      const centerOnScreenX = container.getBoundingClientRect().left + resizeState.centerX;
      const centerOnScreenY = container.getBoundingClientRect().top + resizeState.centerY;
      const distance = Math.hypot(event.clientX - centerOnScreenX, event.clientY - centerOnScreenY);
      const delta = distance - resizeState.startDist;
      if (!resizeState.moved && Math.abs(delta) < 4) return;
      resizeState.moved = true;
      const limit = maxSize();
      const next = Math.max(WIDGET_MIN_SIZE, Math.min(limit, Math.round(resizeState.startSize + delta * 2)));
      if (next !== size) {
        size = next;
        pos = clampPos(resizeState.centerX - size / 2, resizeState.centerY - size / 2, size, size);
        applySize();
        applyPosition();
      }
    }

    function endResize(event) {
      if (!resizeState) return;
      const state = resizeState;
      resizeState = null;
      resizing = false;
      render();
      if (yoyo.releasePointerCapture) {
        try { yoyo.releasePointerCapture(state.pointerId); } catch (error) { /* already released */ }
      }
      if (!state.moved) {
        toggleLid();
        return;
      }
      writePrefs({ size, pos });
    }

    function clampToContainer() {
      if (!root || !pos) return;
      const next = clampPos(pos.x, pos.y, size, size);
      if (next.x !== pos.x || next.y !== pos.y) {
        pos = next;
        applyPosition();
        writePrefs({ pos });
      }
    }

    function openLid() {
      lidOpen = false;
      render();
      clearTimeout(lidTimer);
      lidTimer = setTimeout(() => {
        lidOpen = true;
        render();
      }, 40);
    }

    function show() {
      if (!root) build();
      root.hidden = false;
      mounted = true;
      visible = true;
      openLid();
    }

    function hide() {
      if (!root) return;
      lidOpen = false;
      visible = false;
      render();
      root.hidden = true;
      notifyPhase();
    }

    function mount() {
      if (destroyed) return;
      if (!root) build();
      else {
        root.hidden = false;
        applySize();
        applyPosition();
      }
      mounted = true;
      visible = true;
      openLid();
      notifyPhase();
      if (typeof ResizeObserver === 'function') {
        if (!resizeObserver) {
          resizeObserver = new ResizeObserver(() => {
            const area = containerSize();
            if (needsDefaultPosition && area.width >= 80 && area.height >= 80) {
              needsDefaultPosition = false;
              size = Math.min(size, maxSize());
              pos = defaultPosition(size);
              applySize();
              applyPosition();
            }
            clampToContainer();
            if (size > maxSize()) {
              size = maxSize();
              pos = clampPos(pos.x, pos.y, size, size);
              applySize();
              applyPosition();
            }
          });
        }
        resizeObserver.observe(container);
      } else {
        window.addEventListener('resize', clampToContainer);
      }
    }

    function unmount() {
      if (destroyed) return;
      destroyed = true;
      clearTick();
      clearExternalTick();
      clearFlash();
      clearDone();
      clearTimeout(lidTimer);
      if (copyTimer) clearTimeout(copyTimer);
      if (resizeObserver) {
        resizeObserver.disconnect();
        resizeObserver = null;
      } else {
        window.removeEventListener('resize', clampToContainer);
      }
      if (host && host.parentNode) host.parentNode.removeChild(host);
      if (container.dataset.mlbPosition === 'relative') {
        container.style.position = '';
        delete container.dataset.mlbPosition;
      }
      host = null;
      root = null;
      yoyo = null;
      refs = null;
      mounted = false;
      chime.dispose();
    }

    function setPosition(x, y) {
      if (!root) return;
      needsDefaultPosition = false;
      pos = clampPos(x, y, size, size);
      applyPosition();
      writePrefs({ pos });
    }

    function getState() {
      return {
        phase: storeState.phase,
        remainingMs: storeState.remainingMs,
        rounds: storeState.rounds,
        remaining: storeState.remaining,
        flash: storeState.flash,
        size,
        position: pos ? { ...pos } : null,
        soundEnabled: soundOn,
        mounted,
        visible,
        clock: clockMode,
        version: currentVersion,
      };
    }

    return {
      mount,
      hide,
      show,
      unmount,
      start: startTimer,
      pause: pauseTimer,
      resume: resumeTimer,
      reset: resetTimer,
      adopt,
      setTheme,
      setPosition,
      checkForUpdates,
      getState,
    };
  }

  return { createYoyoWidget };
});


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
            version: "1.3.26",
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

    const STYLE = `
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
    `;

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
