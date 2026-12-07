import { NgTemplateOutlet } from '@angular/common';
import {
  booleanAttribute,
  ChangeDetectionStrategy,
  Component,
  computed,
  contentChild,
  ElementRef,
  inject,
  input,
  type InputSignal,
  type InputSignalWithTransform,
  model,
  type ModelSignal,
  output,
  type OutputEmitterRef,
  type Signal,
  signal,
  TemplateRef,
  viewChild,
  type WritableSignal,
} from '@angular/core';
import { type FormValueControl } from '@angular/forms/signals';
import { Button } from '../button';
import { FormControlState } from '../form-control';
import { Input } from '../input';
import { Join, JoinItem } from '../join';
import { resolveTexts } from '../texts/texts';
import { type SushiTexts } from '../texts/texts.interfaces';
import { type ColorPickerPresetContext, type ColorPickerPresetValue } from './color-picker.interfaces';
import { ColorPickerPresetTemplate } from './color-picker.templates';

interface ColorPickerOption {
  color: string;
  label: string;
  custom: boolean;
  selected: boolean;
  disabled: boolean;
}

const HEX_COLOR_PATTERN: RegExp = /^#[\da-f]{6}$/i;
let nextColorPickerId: number = 0;

/** Selects a color through a native picker, text value, or preset palette. */
@Component({
  selector: 'sui-color-picker',
  imports: [NgTemplateOutlet, Button, Input, Join, JoinItem],
  templateUrl: './color-picker.component.html',
  styleUrl: './color-picker.component.css',
  host: {
    class: 'sui-internal-size-text sui-color-picker inline-grid max-w-full gap-2',
    '[class.w-full]': 'fluid()',
    '[attr.id]': 'null',
    '[attr.aria-disabled]': 'disabled() || null',
    '(focusout)': 'handleFocusout($event)',
  },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ColorPicker extends FormControlState implements FormValueControl<string> {
  /** Current six-digit hex color. */
  public readonly value: ModelSignal<string> = model<string>('#000000');

  /** Optional six-digit hex colors rendered as a radiogroup, followed by a reusable custom-color option. */
  public readonly presets: InputSignal<readonly ColorPickerPresetValue[]> = input<readonly ColorPickerPresetValue[]>([]);

  /** Six-digit hex color restored by `reset()` when the picker is used outside Signal Forms. */
  public readonly defaultValue: InputSignal<string> = input<string>('#000000');
  /** Validation message shown for an incomplete or invalid hex value. */
  public readonly invalidMessage: InputSignal<string | undefined> = input<string>();

  /** ID applied to the text input, or to the native color input when `showInput` is false. */
  public readonly id: InputSignal<string | null> = input<string | null>(null);
  /** Accessible name used when no labelled-by reference is supplied. */
  public readonly ariaLabel: InputSignal<string | undefined> = input<string>();
  /** ID of an element that labels the picker. */
  public readonly ariaLabelledby: InputSignal<string | null> = input<string | null>(null);
  /** IDs of elements that describe the picker. */
  public readonly ariaDescribedby: InputSignal<string | null> = input<string | null>(null);
  /** Accessible label for the hex text input when no ID or labelled-by reference is supplied. */
  public readonly hexLabel: InputSignal<string | undefined> = input<string>();
  /** Accessible label for the preset radiogroup when no labelled-by reference is supplied. */
  public readonly presetsLabel: InputSignal<string | undefined> = input<string>();
  /** Label for the custom-color option that follows the presets. */
  public readonly customLabel: InputSignal<string | undefined> = input<string>();
  /** Formats the current color for the native picker's accessible name and live announcements. */
  public readonly currentColorMessage: InputSignal<((color: string) => string) | undefined> = input<(color: string) => string>();

  /** Disables color entry, focus, and preset selection. */
  public readonly disabled: InputSignalWithTransform<boolean, unknown> = input(false, { transform: booleanAttribute });
  /** Expands the editable picker to the available width. */
  public readonly fluid: InputSignalWithTransform<boolean, unknown> = input(false, { transform: booleanAttribute });
  /** Shows the editable hex value beside the native color picker. */
  public readonly showInput: InputSignalWithTransform<boolean, unknown> = input(true, { transform: booleanAttribute });

  /** Emits when focus leaves the complete picker. */
  public readonly touch: OutputEmitterRef<void> = output();

  protected readonly presetTemplate: Signal<TemplateRef<ColorPickerPresetContext> | undefined> = contentChild(
    ColorPickerPresetTemplate,
    {
      read: TemplateRef,
    },
  );
  private readonly picker: Signal<ElementRef<HTMLInputElement>> = viewChild.required('pickerElement');

  protected readonly text: Signal<SushiTexts['colorPicker']> = resolveTexts('colorPicker', {
    ariaLabel: this.ariaLabel,
    hexLabel: this.hexLabel,
    presetsLabel: this.presetsLabel,
    customLabel: this.customLabel,
    invalidMessage: this.invalidMessage,
    currentColorMessage: this.currentColorMessage,
  });

  protected readonly localInvalid: WritableSignal<boolean> = signal(false);
  protected readonly showInvalid: Signal<boolean> = computed((): boolean => this.isInvalid() || this.localInvalid());

  protected readonly announcement: Signal<string> = computed(() =>
    this.changed() ? this.text().currentColorMessage(this.value()) : '',
  );
  protected readonly inputValue: Signal<string> = computed(() => this.draft() ?? this.value().toUpperCase());
  protected readonly controlId: Signal<string> = computed(() => this.id() ?? this.generatedId);
  protected readonly errorId: Signal<string> = computed(() => `${this.controlId()}-error`);
  protected readonly describedBy: Signal<string | null> = computed(() => {
    const ids: string[] = [this.ariaDescribedby(), this.localInvalid() ? this.errorId() : null].filter(
      (id: string | null): id is string => Boolean(id),
    );
    return ids.length ? ids.join(' ') : null;
  });
  protected readonly options: Signal<readonly ColorPickerOption[]> = computed(() => {
    const current: string = this.value();
    const isPreset: boolean = this.isPreset(current);
    const options: ColorPickerOption[] = this.presets().map((preset: ColorPickerPresetValue): ColorPickerOption => {
      const color: string = typeof preset === 'string' ? preset : preset.value;
      return {
        color,
        label: typeof preset === 'string' ? color : preset.label,
        custom: false,
        selected: color.toLowerCase() === current.toLowerCase(),
        disabled: typeof preset === 'string' ? false : Boolean(preset.disabled),
      };
    });
    const customColor: string = isPreset ? this.customColor() : current;
    return [
      ...options,
      { color: customColor, label: this.text().customLabel, custom: true, selected: !isPreset, disabled: false },
    ];
  });

  private readonly generatedId: string = `sui-color-picker-${nextColorPickerId++}`;
  private readonly draft: WritableSignal<string | null> = signal(null);
  private readonly customColor: WritableSignal<string> = signal('#000000');
  /** Announces colors only after the user changed one, not for the initial or loaded value. */
  private readonly changed: WritableSignal<boolean> = signal(false);
  private readonly element: ElementRef<HTMLElement> = inject<ElementRef<HTMLElement>>(ElementRef);

  /** Moves focus to the native color picker. */
  public focus(options?: FocusOptions): void {
    if (this.disabled()) return;
    this.picker().nativeElement.focus(options);
  }

  /** Restores `defaultValue` and clears local validation state. */
  public reset(): void {
    const value: string = HEX_COLOR_PATTERN.test(this.defaultValue()) ? this.defaultValue() : '#000000';
    this.customColor.set(value);
    this.draft.set(null);
    this.localInvalid.set(false);
    this.value.set(value);
  }

  protected handleColorInput(event: Event): void {
    if (this.disabled()) return;
    const input: EventTarget | null = event.currentTarget;
    if (!(input instanceof HTMLInputElement)) return;

    this.draft.set(null);
    this.localInvalid.set(false);
    this.customColor.set(input.value);
    this.value.set(input.value);
    this.changed.set(true);
  }

  protected handleTextInput(event: Event): void {
    if (this.disabled()) return;
    const input: EventTarget | null = event.currentTarget;
    if (!(input instanceof HTMLInputElement)) return;

    this.draft.set(input.value);
    if (!HEX_COLOR_PATTERN.test(input.value)) return;
    this.localInvalid.set(false);
    this.customColor.set(input.value);
    this.value.set(input.value);
    this.changed.set(true);
  }

  protected validateInput(): void {
    if (this.disabled()) return;
    const value: string | null = this.draft();
    if (value === null) return;
    const valid: boolean = HEX_COLOR_PATTERN.test(value);
    this.localInvalid.set(!valid);
    if (valid) this.draft.set(null);
  }

  protected selectOption(option: ColorPickerOption): void {
    if (this.disabled() || option.disabled) return;
    const current: string = this.value();
    if (!this.isPreset(current)) this.customColor.set(current);

    this.draft.set(null);
    this.localInvalid.set(false);
    this.value.set(option.color);
    this.changed.set(true);
  }

  protected isTabStop(option: ColorPickerOption, index: number): boolean {
    if (this.disabled() || option.disabled) return false;
    if (option.selected) return true;

    const options: readonly ColorPickerOption[] = this.options();
    const hasEnabledSelection: boolean = options.some(
      (candidate: ColorPickerOption): boolean => candidate.selected && !candidate.disabled,
    );
    return !hasEnabledSelection && options.findIndex((candidate: ColorPickerOption): boolean => !candidate.disabled) === index;
  }

  protected handlePresetKeydown(event: KeyboardEvent, index: number): void {
    if (this.disabled()) return;
    const keys: readonly string[] = ['ArrowRight', 'ArrowDown', 'ArrowLeft', 'ArrowUp', 'Home', 'End'];
    if (!keys.includes(event.key)) return;
    event.preventDefault();

    const options: readonly ColorPickerOption[] = this.options();
    const enabledIndices: number[] = options.reduce<number[]>((indices, option, optionIndex): number[] => {
      if (!option.disabled) indices.push(optionIndex);
      return indices;
    }, []);
    if (!enabledIndices.length) return;

    const currentPosition: number = Math.max(0, enabledIndices.indexOf(index));
    const direction: number = ['ArrowRight', 'ArrowDown'].includes(event.key) ? 1 : -1;
    let nextPosition: number = (currentPosition + direction + enabledIndices.length) % enabledIndices.length;
    if (event.key === 'Home') nextPosition = 0;
    else if (event.key === 'End') nextPosition = enabledIndices.length - 1;

    const nextIndex: number | undefined = enabledIndices[nextPosition];
    if (nextIndex === undefined) return;

    const option: ColorPickerOption | undefined = options[nextIndex];
    if (!option) return;

    const buttons: NodeListOf<HTMLButtonElement> = this.element.nativeElement.querySelectorAll('[role="radio"]');
    buttons.item(nextIndex).focus();
    this.selectOption(option);
  }

  protected presetContext(option: ColorPickerOption): ColorPickerPresetContext {
    return {
      $implicit: option.color,
      color: option.color,
      label: option.label,
      custom: option.custom,
      selected: option.selected,
      disabled: this.disabled() || option.disabled,
    };
  }

  protected handleFocusout(event: FocusEvent): void {
    const destination: EventTarget | null = event.relatedTarget;
    if (!(destination instanceof Node) || !this.element.nativeElement.contains(destination)) this.touch.emit();
  }

  protected handleDisabledEvent(event: Event): void {
    if (!this.disabled()) return;
    event.preventDefault();
    event.stopImmediatePropagation();
  }

  private isPreset(color: string): boolean {
    return this.presets().some((preset: ColorPickerPresetValue): boolean => {
      const value: string = typeof preset === 'string' ? preset : preset.value;
      return value.toLowerCase() === color.toLowerCase();
    });
  }
}
