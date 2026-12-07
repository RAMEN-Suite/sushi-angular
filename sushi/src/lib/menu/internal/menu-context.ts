import { InjectionToken, type Signal, type TemplateRef } from '@angular/core';
import {
  type MenuGroupContext,
  type MenuItemContext,
  type MenuSeverity,
  type MenuSize,
  type MenuValue,
} from '../menu.interfaces';

/** @internal Settings and selection shared by every level of one Menu. */
export interface MenuContext {
  readonly disabled: Signal<boolean>;
  readonly severity: Signal<MenuSeverity>;
  readonly size: Signal<MenuSize>;
  readonly wrap: Signal<boolean>;
  readonly typeaheadDelay: Signal<number>;
  readonly itemTemplate: Signal<TemplateRef<MenuItemContext> | undefined>;
  readonly groupTemplate: Signal<TemplateRef<MenuGroupContext> | undefined>;
  select(value: MenuValue): void;
}

/** @internal */
export const MENU_CONTEXT: InjectionToken<MenuContext> = new InjectionToken<MenuContext>('MENU_CONTEXT');
