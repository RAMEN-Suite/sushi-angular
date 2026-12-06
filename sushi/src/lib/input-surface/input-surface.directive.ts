import { booleanAttribute, Directive, input, type InputSignal, type InputSignalWithTransform } from '@angular/core';
import { type FormControlSeverity, type FormControlSize } from '../form-control';

/** Creates one visual field around a native input and optional inline content. */
@Directive({
  selector: 'div[suiInputSurface]',
  host: {
    class: 'input sui-input-surface sui-internal-size-text',
    '[attr.data-size]': 'size()',
    '[class.input-primary]': 'severity() === "primary"',
    '[class.input-secondary]': 'severity() === "secondary"',
    '[class.input-accent]': 'severity() === "accent"',
    '[class.input-neutral]': 'severity() === "neutral"',
    '[class.input-info]': 'severity() === "info"',
    '[class.input-success]': 'severity() === "success"',
    '[class.input-warning]': 'severity() === "warning"',
    '[class.input-error]': 'severity() === "error" || invalid()',
    '[class.input-xs]': 'size() === "xs"',
    '[class.input-sm]': 'size() === "sm"',
    '[class.input-md]': 'size() === "md"',
    '[class.input-lg]': 'size() === "lg"',
    '[class.input-xl]': 'size() === "xl"',
    '[class.w-full]': 'fluid()',
  },
})
export class InputSurface {
  /** Applies a semantic border color. */
  public readonly severity: InputSignal<FormControlSeverity | null> = input<FormControlSeverity | null>(null);
  /** Sets the surface dimensions. */
  public readonly size: InputSignal<FormControlSize> = input<FormControlSize>('md');
  /** Expands the surface to the available width. */
  public readonly fluid: InputSignalWithTransform<boolean, unknown> = input(false, { transform: booleanAttribute });
  /** Forces the invalid appearance. The surface also follows the visible invalid state of its control. */
  public readonly invalid: InputSignalWithTransform<boolean, unknown> = input(false, { transform: booleanAttribute });
}
