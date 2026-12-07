import { NgTemplateOutlet } from '@angular/common';
import { Menu as AriaMenu } from '@angular/aria/menu';
import {
  ChangeDetectionStrategy,
  Component,
  inject,
  input,
  type InputSignal,
  output,
  type OutputEmitterRef,
  type Signal,
  viewChild,
} from '@angular/core';
import { Divider } from '../../divider';
import { MenuAction } from './menu-action.component';
import { MENU_CONTEXT, type MenuContext } from './menu-context';
import { type MenuEntry, type MenuGroup, type MenuGroupContext, type MenuItem, type MenuSeparator } from '../menu.interfaces';

/** @internal */
@Component({
  selector: 'sui-menu-level',
  imports: [AriaMenu, Divider, MenuAction, NgTemplateOutlet],
  templateUrl: './menu-level.component.html',
  styleUrl: './menu-level.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MenuLevel<I extends MenuItem = MenuItem> {
  public readonly items: InputSignal<readonly MenuEntry<I>[]> = input.required<readonly MenuEntry<I>[]>();
  public readonly id: InputSignal<string> = input.required<string>();
  public readonly ariaLabel: InputSignal<string | null> = input<string | null>(null);
  public readonly ariaLabelledby: InputSignal<string | null> = input<string | null>(null);
  public readonly nested: InputSignal<boolean> = input<boolean>(false);

  public readonly escapePressed: OutputEmitterRef<undefined> = output<undefined>();

  public readonly ariaMenu: Signal<AriaMenu<I['value']>> = viewChild.required(AriaMenu<I['value']>);

  protected readonly menu: MenuContext = inject(MENU_CONTEXT);

  public focus(): void {
    const menu: HTMLElement = this.ariaMenu().element;
    const firstItem: HTMLElement | null = menu.querySelector<HTMLElement>(
      '[role="menuitem"]:not([aria-disabled="true"]):not([disabled])',
    );
    firstItem?.focus();
  }

  protected isGroup(entry: MenuEntry<I>): entry is MenuGroup<I> {
    return 'type' in entry && entry.type === 'group';
  }

  protected isSeparator(entry: MenuEntry<I>): entry is MenuSeparator {
    return 'type' in entry && entry.type === 'separator';
  }

  protected groupContext(group: MenuGroup<I>): MenuGroupContext<I> {
    return { $implicit: group, group };
  }

  protected groupId(index: number): string {
    return `${this.id()}-group-${index}`;
  }
}
