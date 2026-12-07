import { NgTemplateOutlet } from '@angular/common';
import { MenuItem as AriaMenuItem } from '@angular/aria/menu';
import { ChangeDetectionStrategy, Component, forwardRef, inject, input, type InputSignal } from '@angular/core';
import { LucideChevronRight } from '@lucide/angular';
import { type MenuItem, type MenuItemContext } from '../menu.interfaces';
import { MENU_CONTEXT, type MenuContext } from './menu-context';
import { MenuLevel } from './menu-level.component';

let nextMenuActionId: number = 0;

/** @internal */
@Component({
  selector: 'sui-menu-action',
  imports: [AriaMenuItem, forwardRef(() => MenuLevel), LucideChevronRight, NgTemplateOutlet],
  templateUrl: './menu-action.component.html',
  styleUrl: './menu-action.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MenuAction<I extends MenuItem = MenuItem> {
  public readonly item: InputSignal<I> = input.required<I>();
  public readonly menuId: InputSignal<string> = input.required<string>();
  protected readonly menu: MenuContext = inject(MENU_CONTEXT);

  private readonly actionId: number = ++nextMenuActionId;

  protected handleSubmenu(event: Event, item: AriaMenuItem<I['value']>): void {
    if (this.menu.disabled() || this.item().disabled) {
      event.preventDefault();
      return;
    }
    event.stopPropagation();
    item.open();
  }

  protected handleAction(event: Event): void {
    if (!this.menu.disabled() && !this.item().disabled) return;
    event.preventDefault();
    event.stopImmediatePropagation();
  }

  protected itemContext(active: boolean): MenuItemContext<I> {
    const item: I = this.item();
    return { $implicit: item, item, active };
  }

  protected submenuId(): string {
    return `${this.menuId()}-submenu-${this.actionId}`;
  }
}
