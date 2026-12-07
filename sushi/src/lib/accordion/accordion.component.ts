import { NgTemplateOutlet } from '@angular/common';
import {
  AccordionContent as AriaAccordionContent,
  AccordionGroup as AriaAccordionGroup,
  AccordionPanel as AriaAccordionPanel,
  AccordionTrigger as AriaAccordionTrigger,
} from '@angular/aria/accordion';
import {
  booleanAttribute,
  ChangeDetectionStrategy,
  Component,
  contentChild,
  contentChildren,
  input,
  type InputSignal,
  type InputSignalWithTransform,
  model,
  type ModelSignal,
  type Signal,
  TemplateRef,
} from '@angular/core';
import { LucideChevronDown } from '@lucide/angular';
import { integerAtLeast } from '../number.transforms';
import { AccordionItem } from './accordion-item.directive';
import {
  type AccordionItemContext,
  type AccordionItemData,
  type AccordionSize,
  type AccordionValue,
  type AccordionVariant,
} from './accordion.interfaces';
import { AccordionActionsTemplate, AccordionHeaderTemplate, AccordionIndicatorTemplate } from './accordion.templates';

function headingLevel(value: unknown): number {
  return Math.min(6, integerAtLeast(value, 1));
}

/** Organizes related content into accessible expandable sections. */
@Component({
  selector: 'sui-accordion',
  imports: [
    AriaAccordionContent,
    AriaAccordionGroup,
    AriaAccordionPanel,
    AriaAccordionTrigger,
    LucideChevronDown,
    NgTemplateOutlet,
  ],
  templateUrl: './accordion.component.html',
  styleUrl: './accordion.component.css',
  host: { class: 'sui-accordion block', '[attr.data-size]': 'size()' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Accordion {
  /** Expanded item values. Single mode keeps at most one value. */
  public readonly value: ModelSignal<readonly AccordionValue[]> = model<readonly AccordionValue[]>([]);

  /** Allows more than one item to remain expanded. */
  public readonly multiple: InputSignalWithTransform<boolean, unknown> = input(false, { transform: booleanAttribute });
  /** Changes whether item borders are connected or separated. */
  public readonly variant: InputSignal<AccordionVariant> = input<AccordionVariant>('joined');
  /** Controls header type, spacing, and content density. */
  public readonly size: InputSignal<AccordionSize> = input<AccordionSize>('sm');
  /** Disables every accordion trigger. */
  public readonly disabled: InputSignalWithTransform<boolean, unknown> = input(false, { transform: booleanAttribute });
  /** Allows disabled items to receive focus while remaining inactive. */
  public readonly softDisabled: InputSignalWithTransform<boolean, unknown> = input(true, { transform: booleanAttribute });
  /** Wraps arrow-key navigation between the first and last trigger. */
  public readonly wrap: InputSignalWithTransform<boolean, unknown> = input(false, { transform: booleanAttribute });
  /** Heading level of each item trigger, from 1 to 6, so the accordion fits the page outline. */
  public readonly headingLevel: InputSignalWithTransform<number, unknown> = input(3, { transform: headingLevel });

  protected readonly items: Signal<readonly AccordionItem[]> = contentChildren(AccordionItem);
  protected readonly headerTemplate: Signal<TemplateRef<AccordionItemContext> | undefined> = contentChild(
    AccordionHeaderTemplate,
    { read: TemplateRef },
  );
  protected readonly actionsTemplate: Signal<TemplateRef<AccordionItemContext> | undefined> = contentChild(
    AccordionActionsTemplate,
    { read: TemplateRef },
  );
  protected readonly indicatorTemplate: Signal<TemplateRef<AccordionItemContext> | undefined> = contentChild(
    AccordionIndicatorTemplate,
    { read: TemplateRef },
  );

  /** Expands every enabled item when multiple expansion is enabled. */
  public expandAll(): void {
    if (!this.multiple() || this.disabled()) return;
    this.value.set(
      this.items()
        .filter((item: AccordionItem): boolean => !item.disabled())
        .map((item: AccordionItem): AccordionValue => item.value()),
    );
  }

  /** Collapses every accordion item. */
  public collapseAll(): void {
    this.value.set([]);
  }

  protected handleContentKeydown(event: KeyboardEvent): void {
    // Angular Aria handles these keys at the group, including events bubbled from panel controls and sibling actions.
    if (['Enter', ' ', 'ArrowUp', 'ArrowDown', 'Home', 'End'].includes(event.key)) event.stopPropagation();
  }

  protected handleExpanded(value: AccordionValue, expanded: boolean): void {
    if (expanded) {
      this.value.set(this.multiple() ? [...new Set([...this.value(), value])] : [value]);
      return;
    }

    this.value.set(this.value().filter((item: AccordionValue): boolean => item !== value));
  }

  protected itemContext(item: AccordionItem): AccordionItemContext {
    const data: AccordionItemData = {
      value: item.value(),
      label: item.label(),
      disabled: item.disabled(),
    };
    return { $implicit: data, item: data, expanded: this.value().includes(data.value) };
  }
}
