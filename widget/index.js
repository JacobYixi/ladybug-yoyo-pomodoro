// ESM entry for hosts that import the widget as a module.
// The implementation stays a classic UMD script so demo.html can load it
// directly from file:// without a build step.
import './yoyo-widget.js';

const factory = globalThis.createYoyoWidget;

if (typeof factory !== 'function') {
  throw new Error('ladybug-yoyo-pomodoro: widget factory did not initialize');
}

export { factory as createYoyoWidget };
export default factory;
