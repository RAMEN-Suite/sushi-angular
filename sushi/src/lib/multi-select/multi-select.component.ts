import { NgTemplateOutlet } from '@angular/common';
import {
  afterRenderEffect,
  booleanAttribute,
  ChangeDetectionStrategy,
  Component,
  computed,
  contentChild,
  input,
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
import { Combobox, ComboboxPopup, ComboboxWidget } from '@angular/aria/combobox';
import { Listbox } from '@angular/aria/listbox';
import { CdkConnectedOverlay, CdkOverlayOrigin, type ConnectedPosition } from '@angular/cdk/overlay';
import { Checkbox } from '../checkbox';
import { type FormControlSeverity, type FormControlSize, FormControlState } from '../form-control';
import { SelectOptions } from '../select/internal/select-options.component';
import { SelectTriggerIcons } from '../select/internal/select-trigger-icons.component';
import {
  compareSelectionValues,
  SELECTION_ABOVE,
  SELECTION_BELOW,
  SELECTION_SECTION_HEIGHT,
  selectionListHeight,
  selectionOverlayPositions,
} from '../selection';
import { Spinner } from '../spinner';
import { resolveTexts } from '../texts/texts';
import { type SushiTexts } from '../texts/texts.interfaces';
import {
  type MultiSelectCompareWith,
  type MultiSelectGroupContext,
  type MultiSelectHeaderContext,
  type MultiSelectItemContext,
  type MultiSelectLoadingContext,
  type MultiSelectModelValue,
  type MultiSelectOption,
  type MultiSelectSelectedItemsContext,
  type MultiSelectValue,
  type MultiSelectVariant,
} from './multi-select.interfaces';
import {
  MultiSelectCheckmarkIconTemplate,
  MultiSelectClearIconTemplate,
  MultiSelectDropdownIconTemplate,
  MultiSelectEmptyTemplate,
  MultiSelectFooterTemplate,
  MultiSelectGroupTemplate,
  MultiSelectHeaderTemplate,
  MultiSelectItemTemplate,
  MultiSelectLoadingIconTemplate,
  MultiSelectLoadingTemplate,
  MultiSelectSelectedItemsTemplate,
} from './multi-select.templates';

/** Selects multiple values from a fixed list with keyboard-accessible popup behavior. */
@Component({
  selector: 'sui-multi-select',
  imports: [
    NgTemplateOutlet,
    Combobox,
    ComboboxPopup,
    ComboboxWidget,
    Listbox,
    CdkConnectedOverlay,
    CdkOverlayOrigin,
    Checkbox,
    SelectOptions,
    SelectTriggerIcons,
    Spinner,
  ],
  templateUrl: './multi-select.component.html',
  host: {
    class: 'sui-internal-size-text inline-block max-w-full',
    '[attr.data-size]': 'size()',
    '[class.w-full]': 'fluid()',
    '[class.cursor-not-allowed]': 'disabled()',
  },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MultiSelect<O extends MultiSelectOption = MultiSelectOption>
  extends FormControlState
  implements FormValueControl<MultiSelectModelValue>
{
  /** Accessible label for the action that clears the selection. */
  public readonly clearLabel: InputSignal<string | undefined> = input<string>();

  /** Selected option values in option order. */
  public readonly value: ModelSignal<MultiSelectModelValue> = model<MultiSelectModelValue>([]);

  /** Fixed options available for multiple selection. */
  public readonly options: InputSignal<readonly O[]> = input.required<readonly O[]>();
  /** Compares object values when reference identity is not sufficient. Primitive values use the default comparator. */
  public readonly compareWith: InputSignal<MultiSelectCompareWith> = input<MultiSelectCompareWith>(compareSelectionValues);

  /** Text shown while no options are selected. */
  public readonly placeholder: InputSignal<string | undefined> = input<string>();
  /** Message shown when no options are available. */
  public readonly emptyMessage: InputSignal<string | undefined> = input<string>();
  /** Message shown while options are loading. */
  public readonly loadingMessage: InputSignal<string | undefined> = input<string>();
  /** Formats the live announcement of the selection count, including singular and plural forms. */
  public readonly selectionMessage: InputSignal<((count: number) => string) | undefined> = input<(count: number) => string>();
  /** Label displayed beside the select-all checkbox. */
  public readonly selectAllLabel: InputSignal<string | undefined> = input<string>();

  /** Limits the popup height in pixels before it scrolls. */
  public readonly scrollHeight: InputSignalWithTransform<number, unknown> = input(240, { transform: numberAttribute });
  /** Sets the minimum height of each option in pixels. */
  public readonly optionHeight: InputSignalWithTransform<number, unknown> = input(44, { transform: numberAttribute });
  /** Sets the control dimensions. */
  public readonly size: InputSignal<FormControlSize> = input<FormControlSize>('md');
  /** Applies one semantic color to the control. */
  public readonly severity: InputSignal<FormControlSeverity | null> = input<FormControlSeverity | null>(null);
  /** Uses the filled control appearance. */
  public readonly variant: InputSignal<MultiSelectVariant | null> = input<MultiSelectVariant | null>(null);

  /** ID assigned to the combobox control. */
  public readonly id: InputSignal<string | null> = input<string | null>(null);
  /** Accessible label used when no visible label is available. */
  public readonly ariaLabel: InputSignal<string | null> = input<string | null>(null);
  /** ID of the element that labels the control. */
  public readonly ariaLabelledby: InputSignal<string | null> = input<string | null>(null);
  /** IDs of elements that describe the control. */
  public readonly ariaDescribedby: InputSignal<string | null> = input<string | null>(null);

  /** Shows a keyboard-accessible clear icon when values exist. */
  public readonly showClear: InputSignalWithTransform<boolean, unknown> = input(false, { transform: booleanAttribute });
  /** Shows a control for selecting or clearing all enabled options. */
  public readonly showSelectAll: InputSignalWithTransform<boolean, unknown> = input(false, { transform: booleanAttribute });
  /** Expands the control to the available width. */
  public readonly fluid: InputSignalWithTransform<boolean, unknown> = input(false, { transform: booleanAttribute });
  /** Prevents interaction and removes the combobox from sequential focus. */
  public readonly disabled: InputSignalWithTransform<boolean, unknown> = input(false, { transform: booleanAttribute });
  /** Marks the control as required for accessibility and forms. */
  public readonly required: InputSignalWithTransform<boolean, unknown> = input(false, { transform: booleanAttribute });
  /** Shows the loading state and prevents option selection. */
  public readonly loading: InputSignalWithTransform<boolean, unknown> = input(false, { transform: booleanAttribute });

  /** Emits when the user closes the popup after interaction. */
  public readonly touch: OutputEmitterRef<void> = output();

  protected readonly itemTemplate: Signal<TemplateRef<MultiSelectItemContext<O>> | undefined> = contentChild(
    MultiSelectItemTemplate,
    {
      read: TemplateRef,
    },
  );
  protected readonly selectedItemsTemplate: Signal<TemplateRef<MultiSelectSelectedItemsContext<O>> | undefined> = contentChild(
    MultiSelectSelectedItemsTemplate,
    { read: TemplateRef },
  );
  protected readonly headerTemplate: Signal<TemplateRef<MultiSelectHeaderContext<O>> | undefined> = contentChild(
    MultiSelectHeaderTemplate,
    {
      read: TemplateRef,
    },
  );
  protected readonly footerTemplate: Signal<TemplateRef<void> | undefined> = contentChild(MultiSelectFooterTemplate, {
    read: TemplateRef,
  });
  protected readonly emptyTemplate: Signal<TemplateRef<void> | undefined> = contentChild(MultiSelectEmptyTemplate, {
    read: TemplateRef,
  });
  protected readonly groupTemplate: Signal<TemplateRef<MultiSelectGroupContext<O>> | undefined> = contentChild(
    MultiSelectGroupTemplate,
    {
      read: TemplateRef,
    },
  );
  protected readonly loadingTemplate: Signal<TemplateRef<MultiSelectLoadingContext> | undefined> = contentChild(
    MultiSelectLoadingTemplate,
    { read: TemplateRef },
  );
  protected readonly loadingIconTemplate: Signal<TemplateRef<void> | undefined> = contentChild(MultiSelectLoadingIconTemplate, {
    read: TemplateRef,
  });
  protected readonly dropdownIconTemplate: Signal<TemplateRef<void> | undefined> = contentChild(MultiSelectDropdownIconTemplate, {
    read: TemplateRef,
  });
  protected readonly clearIconTemplate: Signal<TemplateRef<void> | undefined> = contentChild(MultiSelectClearIconTemplate, {
    read: TemplateRef,
  });
  protected readonly checkmarkIconTemplate: Signal<TemplateRef<void> | undefined> = contentChild(
    MultiSelectCheckmarkIconTemplate,
    {
      read: TemplateRef,
    },
  );

  protected readonly combobox: Signal<Combobox> = viewChild.required(Combobox);
  protected readonly listbox: Signal<Listbox<MultiSelectValue> | undefined> = viewChild(Listbox);

  protected readonly text: Signal<SushiTexts['multiSelect']> = resolveTexts('multiSelect', {
    placeholder: this.placeholder,
    clearLabel: this.clearLabel,
    selectAllLabel: this.selectAllLabel,
    emptyMessage: this.emptyMessage,
    loadingMessage: this.loadingMessage,
    selectionMessage: this.selectionMessage,
  });

  protected readonly expanded: WritableSignal<boolean> = signal(false);
  protected readonly positions: WritableSignal<ConnectedPosition[]> = signal([SELECTION_BELOW, SELECTION_ABOVE]);

  protected readonly selectedOptions: Signal<readonly O[]> = computed(() =>
    this.options().filter((option: O): boolean => this.isSelected(option)),
  );
  protected readonly displayValue: Signal<string> = computed(() => {
    const options: readonly O[] = this.selectedOptions();
    const first: O | undefined = options[0];
    if (!first) return this.text().placeholder;
    return options.length === 1 ? first.label : `${first.label} +${options.length - 1}`;
  });
  protected readonly enabledOptions: Signal<readonly O[]> = computed(() =>
    this.options().filter((option: O): boolean => !option.disabled),
  );
  protected readonly allSelected: Signal<boolean> = computed(() => {
    const options: readonly O[] = this.enabledOptions();
    return options.length > 0 && options.every((option: O): boolean => this.isSelected(option));
  });
  protected readonly partiallySelected: Signal<boolean> = computed(
    () => !this.allSelected() && this.enabledOptions().some((option: O): boolean => this.isSelected(option)),
  );
  protected readonly listboxValue: Signal<MultiSelectValue[]> = computed(() =>
    this.value().map(
      (value: MultiSelectValue): MultiSelectValue =>
        this.options().find((option: O): boolean => this.compareWith()(option.value, value))?.value ?? value,
    ),
  );
  protected readonly selectedContext: Signal<MultiSelectSelectedItemsContext<O>> = computed(() => ({
    $implicit: this.selectedOptions(),
    options: this.selectedOptions(),
    remove: (option: O): void => this.handleRemove(option),
    disabled: this.disabled(),
  }));
  protected readonly headerContext: Signal<MultiSelectHeaderContext<O>> = computed(() => ({
    $implicit: this.enabledOptions(),
    options: this.enabledOptions(),
    selectedCount: this.selectedOptions().length,
    allSelected: this.allSelected(),
    disabled: this.disabled(),
    toggleAll: (): void => this.handleToggleAll(),
  }));
  protected readonly selectionAnnouncement: Signal<string> = computed(() =>
    this.changed() ? this.text().selectionMessage(this.selectedOptions().length) : '',
  );

  /** Announces the count only after the user changed the selection, not for the initial or loaded value. */
  private readonly changed: WritableSignal<boolean> = signal(false);

  public constructor() {
    super();
    afterRenderEffect({
      write: () => {
        if (!this.expanded()) return;
        const listbox: Listbox<MultiSelectValue> | undefined = this.listbox();
        if (!listbox?.activeDescendant()) return;

        listbox.scrollActiveItemIntoView();
      },
    });
  }

  /** Moves focus to the combobox. */
  public focus(): void {
    if (this.disabled()) return;
    this.combobox().element.focus();
  }

  /** Clears all selected values and closes the popup. */
  public reset(): void {
    this.value.set([]);
    this.expanded.set(false);
  }

  protected handleExpanded(expanded: boolean): void {
    if (expanded && (this.disabled() || this.loading())) return;
    if (this.expanded() === expanded) return;

    if (expanded) this.preferAvailableSpace();
    this.expanded.set(expanded);
    if (expanded) return;
    this.touch.emit();
  }

  protected handleSelection(values: MultiSelectValue[]): void {
    if (this.disabled() || this.loading()) return;
    this.value.set(
      values.map(
        (value: MultiSelectValue): MultiSelectValue =>
          this.value().find((selected: MultiSelectValue): boolean => this.compareWith()(selected, value)) ?? value,
      ),
    );
    this.changed.set(true);
  }

  protected handleClear(event: Event): void {
    event.preventDefault();
    event.stopPropagation();
    if (this.disabled()) return;
    this.value.set([]);
    this.changed.set(true);
  }

  protected handleToggleAll(): void {
    if (this.disabled()) return;
    this.value.set(this.allSelected() ? [] : this.enabledOptions().map((option: O): MultiSelectValue => option.value));
    this.changed.set(true);
  }

  protected handleRemove(option: O): void {
    if (this.disabled()) return;
    this.value.set(this.value().filter((value: MultiSelectValue): boolean => !this.compareWith()(option.value, value)));
    this.changed.set(true);
    this.focus();
  }

  private preferAvailableSpace(): void {
    const panelHeight: number =
      selectionListHeight(this.options().length, this.optionHeight(), this.scrollHeight()) +
      (this.headerTemplate() || this.showSelectAll() ? SELECTION_SECTION_HEIGHT : 0) +
      (this.footerTemplate() ? SELECTION_SECTION_HEIGHT : 0);
    this.positions.set(selectionOverlayPositions(this.combobox().element, panelHeight));
  }

  private isSelected(option: O): boolean {
    return this.value().some((value: MultiSelectValue): boolean => this.compareWith()(option.value, value));
  }
}
