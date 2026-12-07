import {
  booleanAttribute,
  ChangeDetectionStrategy,
  Component,
  computed,
  type ElementRef,
  input,
  type InputSignal,
  type InputSignalWithTransform,
  model,
  type ModelSignal,
  output,
  type OutputEmitterRef,
  type Signal,
  viewChild,
} from '@angular/core';
import { type FormValueControl } from '@angular/forms/signals';
import { FormControlState, type FormControlSize } from '../form-control';
import { positiveInteger } from '../number.transforms';
import { resolveTexts } from '../texts/texts';
import { type SushiTexts } from '../texts/texts.interfaces';

/** Edits a fixed-length one-time code through one accessible native input. */
@Component({
  selector: 'sui-input-otp',
  templateUrl: './input-otp.component.html',
  host: { class: 'sui-input-otp inline-block max-w-full' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class InputOtp extends FormControlState implements FormValueControl<string> {
  /** Current verification code. */
  public readonly value: ModelSignal<string> = model<string>('');

  /** Number of characters accepted and displayed. */
  public readonly length: InputSignalWithTransform<number, unknown> = input(6, { transform: positiveInteger });
  /** Sets the slot height and text size. */
  public readonly size: InputSignal<FormControlSize> = input<FormControlSize>('md');

  /** ID forwarded to the native input for label association. */
  public readonly id: InputSignal<string | null> = input<string | null>(null);
  /** Accessible name for the native input. */
  public readonly ariaLabel: InputSignal<string | undefined> = input<string>();
  /** IDs of elements that label the native input. */
  public readonly ariaLabelledby: InputSignal<string | null> = input<string | null>(null);
  /** IDs of elements that describe the native input. */
  public readonly ariaDescribedby: InputSignal<string | null> = input<string | null>(null);

  /** Disables code entry and focus. */
  public readonly disabled: InputSignalWithTransform<boolean, unknown> = input(false, { transform: booleanAttribute });

  /** Masks entered characters. */
  public readonly masked: InputSignalWithTransform<boolean, unknown> = input(false, { transform: booleanAttribute });
  /** Restricts entry to numeric characters. */
  public readonly numeric: InputSignalWithTransform<boolean, unknown> = input(true, { transform: booleanAttribute });
  /** Connects adjacent slots into one visual group. */
  public readonly joined: InputSignalWithTransform<boolean, unknown> = input(false, { transform: booleanAttribute });

  /** Emits when the native input loses focus. */
  public readonly touch: OutputEmitterRef<void> = output();

  private readonly inputElement: Signal<ElementRef<HTMLInputElement>> = viewChild.required('inputElement');

  protected readonly text: Signal<SushiTexts['inputOtp']> = resolveTexts('inputOtp', { ariaLabel: this.ariaLabel });

  protected readonly indices: Signal<readonly number[]> = computed(() =>
    Array.from({ length: this.length() }, (_value: unknown, index: number): number => index),
  );

  /** Moves focus to the native input. */
  public focus(): void {
    if (this.disabled()) return;
    this.inputElement().nativeElement.focus();
  }

  /** Clears the current code. */
  public reset(): void {
    this.value.set('');
  }

  protected handleInput(event: Event): void {
    if (this.disabled()) return;
    const inputElement: EventTarget | null = event.currentTarget;
    if (!(inputElement instanceof HTMLInputElement)) return;

    const nextValue: string = (this.numeric() ? inputElement.value.replace(/\D/g, '') : inputElement.value).slice(
      0,
      this.length(),
    );
    inputElement.value = nextValue;
    this.value.set(nextValue);
  }
}
