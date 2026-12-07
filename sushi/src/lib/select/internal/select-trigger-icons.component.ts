import { NgTemplateOutlet } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  input,
  type InputSignal,
  output,
  type OutputEmitterRef,
  type TemplateRef,
} from '@angular/core';
import { LucideChevronDown, LucideX } from '@lucide/angular';
import { Spinner } from '../../spinner';

/** @internal Renders the loading, clear and dropdown icons at the end of a Select or MultiSelect trigger. */
@Component({
  selector: 'sui-select-trigger-icons',
  imports: [NgTemplateOutlet, LucideChevronDown, LucideX, Spinner],
  templateUrl: './select-trigger-icons.component.html',
  host: { class: 'contents' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SelectTriggerIcons {
  /** @internal */
  public readonly loading: InputSignal<boolean> = input.required<boolean>();
  /** @internal Shows the clear action. */
  public readonly clearable: InputSignal<boolean> = input.required<boolean>();
  /** @internal */
  public readonly clearLabel: InputSignal<string> = input.required<string>();
  /** @internal */
  public readonly loadingIconTemplate: InputSignal<TemplateRef<void> | undefined> = input<TemplateRef<void> | undefined>();
  /** @internal */
  public readonly clearIconTemplate: InputSignal<TemplateRef<void> | undefined> = input<TemplateRef<void> | undefined>();
  /** @internal */
  public readonly dropdownIconTemplate: InputSignal<TemplateRef<void> | undefined> = input<TemplateRef<void> | undefined>();

  /** @internal */
  public readonly clear: OutputEmitterRef<Event> = output<Event>();
}
