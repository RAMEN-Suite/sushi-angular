import { NgTemplateOutlet } from '@angular/common';
import { ChangeDetectionStrategy, Component, input, type InputSignal, type TemplateRef } from '@angular/core';
import { Option } from '@angular/aria/listbox';
import { LucideCheck } from '@lucide/angular';
import { type SelectGroupContext, type SelectItemContext, type SelectOption, type SelectValue } from '../select.interfaces';

/** @internal Renders grouped options inside the listbox of a Select or MultiSelect. */
@Component({
  selector: 'sui-select-options',
  imports: [NgTemplateOutlet, Option, LucideCheck],
  templateUrl: './select-options.component.html',
  host: { class: 'contents', role: 'none' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SelectOptions<O extends SelectOption = SelectOption> {
  /** @internal */
  public readonly options: InputSignal<readonly O[]> = input.required<readonly O[]>();
  /** @internal Option values the listbox currently holds as selected. */
  public readonly selected: InputSignal<readonly SelectValue[]> = input.required<readonly SelectValue[]>();
  /** @internal */
  public readonly optionHeight: InputSignal<number> = input.required<number>();
  /** @internal */
  public readonly checkmark: InputSignal<boolean> = input.required<boolean>();
  /** @internal */
  public readonly itemTemplate: InputSignal<TemplateRef<SelectItemContext<O>> | undefined> = input<
    TemplateRef<SelectItemContext<O>> | undefined
  >();
  /** @internal */
  public readonly groupTemplate: InputSignal<TemplateRef<SelectGroupContext<O>> | undefined> = input<
    TemplateRef<SelectGroupContext<O>> | undefined
  >();
  /** @internal */
  public readonly checkmarkIconTemplate: InputSignal<TemplateRef<void> | undefined> = input<TemplateRef<void> | undefined>();

  protected itemContext(option: O, index: number): SelectItemContext<O> {
    const selected: boolean = this.selected().includes(option.value);
    return { $implicit: option, option, selected, disabled: Boolean(option.disabled), index };
  }

  protected groupContext(group: string, option: O, index: number): SelectGroupContext<O> {
    return { $implicit: group, group, option, index };
  }
}
