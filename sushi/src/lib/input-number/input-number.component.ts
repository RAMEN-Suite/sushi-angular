import { NgTemplateOutlet } from '@angular/common';
import {
  booleanAttribute,
  ChangeDetectionStrategy,
  Component,
  computed,
  contentChild,
  type ElementRef,
  inject,
  input,
  LOCALE_ID,
  type InputSignal,
  type InputSignalWithTransform,
  model,
  type ModelSignal,
  numberAttribute,
  output,
  type OutputEmitterRef,
  signal,
  type Signal,
  TemplateRef,
  viewChild,
  type WritableSignal,
} from '@angular/core';
import { type FormValueControl } from '@angular/forms/signals';
import { LucideChevronDown, LucideChevronUp } from '@lucide/angular';
import { Button } from '../button';
import { FormControlState, type FormControlSize } from '../form-control';
import { nonNegativeInteger } from '../number.transforms';
import { Join, JoinItem } from '../join';
import { resolveTexts } from '../texts/texts';
import { type SushiTexts } from '../texts/texts.interfaces';
import { type InputNumberButtonsContext } from './input-number.interfaces';
import { InputNumberButtonsTemplate } from './input-number.templates';

const optionalNumber: (value: unknown) => number | undefined = (value: unknown): number | undefined =>
  value === null || value === undefined || value === '' ? undefined : numberAttribute(value);

/** Edits numeric values with locale formatting and optional step controls. */
@Component({
  selector: 'sui-input-number',
  imports: [NgTemplateOutlet, LucideChevronDown, LucideChevronUp, Button, Join, JoinItem],
  templateUrl: './input-number.component.html',
  host: { class: 'inline-block max-w-full', '[class.w-full]': 'fluid()' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class InputNumber extends FormControlState implements FormValueControl<number | null> {
  /** Current numeric value. */
  public readonly value: ModelSignal<number | null> = model<number | null>(null);
  /** Placeholder shown when no value is present. */
  public readonly placeholder: InputSignal<string> = input<string>('');

  /** Locale used to format and parse the value. Defaults to the application's `LOCALE_ID`. */
  public readonly locale: InputSignal<string> = input<string>(inject(LOCALE_ID));
  /** Optional ISO 4217 currency code used for currency formatting. */
  public readonly currency: InputSignal<string | null> = input<string | null>(null);

  /** Text displayed before the formatted value. */
  public readonly prefix: InputSignal<string> = input<string>('');
  /** Text displayed after the formatted value. */
  public readonly suffix: InputSignal<string> = input<string>('');

  /** Smallest permitted value. */
  public readonly min: InputSignalWithTransform<number | undefined, unknown> = input<number | undefined, unknown>(undefined, {
    transform: optionalNumber,
  });
  /** Largest permitted value. */
  public readonly max: InputSignalWithTransform<number | undefined, unknown> = input<number | undefined, unknown>(undefined, {
    transform: optionalNumber,
  });

  /** Minimum number of displayed fraction digits. */
  public readonly minFractionDigits: InputSignalWithTransform<number, unknown> = input(0, { transform: nonNegativeInteger });
  /** Maximum number of displayed fraction digits. */
  public readonly maxFractionDigits: InputSignalWithTransform<number, unknown> = input(3, { transform: nonNegativeInteger });
  /** Amount added or subtracted by the step controls and arrow keys. */
  public readonly step: InputSignalWithTransform<number, unknown> = input(1, { transform: numberAttribute });

  /** ID forwarded to the internal spin-button for native label association. */
  public readonly id: InputSignal<string | null> = input<string | null>(null);
  /** Accessible name for the internal spin-button. */
  public readonly ariaLabel: InputSignal<string | null> = input<string | null>(null);
  /** IDs of elements that label the internal spin-button. */
  public readonly ariaLabelledby: InputSignal<string | null> = input<string | null>(null);
  /** IDs of elements that describe the internal spin-button. */
  public readonly ariaDescribedby: InputSignal<string | null> = input<string | null>(null);
  /** Sets the control height and text size. */
  public readonly size: InputSignal<FormControlSize> = input<FormControlSize>('md');
  /** Shows increment and decrement controls. */
  public readonly showButtons: InputSignalWithTransform<boolean, unknown> = input(false, { transform: booleanAttribute });
  /** Accessible label for the default increment button, independent of number locale. */
  public readonly incrementLabel: InputSignal<string | undefined> = input<string>();
  /** Accessible label for the default decrement button, independent of number locale. */
  public readonly decrementLabel: InputSignal<string | undefined> = input<string>();
  /** Expands the component to the available width. */
  public readonly fluid: InputSignalWithTransform<boolean, unknown> = input(false, { transform: booleanAttribute });
  /** Disables numeric entry, focus, and step actions. */
  public readonly disabled: InputSignalWithTransform<boolean, unknown> = input(false, { transform: booleanAttribute });

  /** Emits when the user completes an interaction. */
  public readonly touch: OutputEmitterRef<void> = output();

  protected readonly buttonsTemplate: Signal<TemplateRef<InputNumberButtonsContext> | undefined> = contentChild(
    InputNumberButtonsTemplate,
    { read: TemplateRef },
  );
  private readonly inputElement: Signal<ElementRef<HTMLInputElement>> = viewChild.required('inputElement');

  protected readonly text: Signal<SushiTexts['inputNumber']> = resolveTexts('inputNumber', {
    incrementLabel: this.incrementLabel,
    decrementLabel: this.decrementLabel,
  });

  protected readonly formatter: Signal<Intl.NumberFormat> = computed(
    () =>
      new Intl.NumberFormat(this.locale(), {
        style: this.currency() ? 'currency' : 'decimal',
        currency: this.currency() ?? undefined,
        minimumFractionDigits: this.minFractionDigits(),
        maximumFractionDigits: Math.max(this.minFractionDigits(), this.maxFractionDigits()),
      }),
  );
  protected readonly displayValue: Signal<string> = computed((): string => {
    const value: number | null = this.value();
    if (value === null) return '';
    return this.editing() ? String(value) : this.formatter().format(value);
  });
  protected readonly buttonsContext: Signal<InputNumberButtonsContext> = computed((): InputNumberButtonsContext => ({
    $implicit: this.value(),
    value: this.value(),
    disabled: this.disabled(),
    size: this.size(),
    decrement: this.decrement,
    increment: this.increment,
  }));

  private readonly editing: WritableSignal<boolean> = signal(false);
  private readonly decrement: () => void = (): void => this.handleStep(-1);
  private readonly increment: () => void = (): void => this.handleStep(1);

  /** Moves focus to the internal spinbutton. */
  public focus(): void {
    if (this.disabled()) return;
    this.inputElement().nativeElement.focus();
  }

  /** Leaves editing mode so the current value is formatted again. */
  public reset(): void {
    this.editing.set(false);
  }

  protected handleFocus(): void {
    this.editing.set(true);
  }

  protected handleInput(event: Event): void {
    if (this.disabled()) return;
    const input: EventTarget | null = event.currentTarget;
    if (!(input instanceof HTMLInputElement)) return;

    const parts: Intl.NumberFormatPart[] = this.formatter().formatToParts(12345.6);
    const group: string = parts.find((part): boolean => part.type === 'group')?.value ?? ',';
    const decimal: string = parts.find((part): boolean => part.type === 'decimal')?.value ?? '.';

    const normalized: string = input.value
      .replaceAll(group, '')
      .replace(decimal, '.')
      .replace(/[^\d.+-]/g, '');
    const parsed: number = Number(normalized);

    this.value.set(normalized && Number.isFinite(parsed) ? parsed : null);
  }

  protected adjust(direction: 1 | -1): void {
    if (this.disabled()) return;
    this.value.set(this.clamp((this.value() ?? 0) + this.step() * direction));
  }

  protected handleStep(direction: 1 | -1): void {
    this.adjust(direction);
    this.touch.emit();
  }

  protected handleBlur(): void {
    const value: number | null = this.value();
    if (value !== null && this.clamp(value) !== value) this.value.set(this.clamp(value));
    this.editing.set(false);
    this.touch.emit();
  }

  private clamp(value: number): number {
    return Math.min(this.max() ?? Infinity, Math.max(this.min() ?? -Infinity, value));
  }
}
