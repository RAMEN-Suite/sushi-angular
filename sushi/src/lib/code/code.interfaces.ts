import { type Signal } from '@angular/core';

/** Context exposed to the complete code copy-button template. */
export interface CodeButtonContext {
  /** Runs the copy action, available as the implicit template value. */
  readonly $implicit: () => void;
  /** Runs the copy action. */
  readonly copy: () => void;
  /** Reactive success state of the latest copy attempt. */
  readonly copied: Signal<boolean>;
}
