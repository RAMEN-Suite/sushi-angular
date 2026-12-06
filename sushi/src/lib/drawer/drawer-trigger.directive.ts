import {
  booleanAttribute,
  computed,
  Directive,
  ElementRef,
  inject,
  input,
  type InputSignal,
  type InputSignalWithTransform,
  type Signal,
} from '@angular/core';
import { OVERLAY_TRIGGER_OPEN } from '../internal/overlay-trigger-state';
import { type Drawer } from './drawer.component';

/** Opens and closes a Drawer from a native button. */
@Directive({
  selector: 'button[suiDrawerTrigger]',
  providers: [
    {
      provide: OVERLAY_TRIGGER_OPEN,
      useFactory: (): Signal<boolean> => {
        const trigger: DrawerTrigger = inject(DrawerTrigger);
        return computed((): boolean => trigger.drawer().isOpen());
      },
    },
  ],
  host: {
    type: 'button',
    '[attr.aria-controls]': 'drawer().drawerId',
    '[attr.aria-expanded]': 'drawer().isOpen()',
    '[attr.aria-haspopup]': '"dialog"',
    '[attr.aria-disabled]': 'disabled() || null',
    '[attr.disabled]': 'null',
    '(click)': 'handleClick($event)',
  },
})
export class DrawerTrigger {
  /** Drawer controlled by this trigger. */
  public readonly drawer: InputSignal<Drawer> = input.required<Drawer>({ alias: 'suiDrawerTrigger' });
  /** Prevents activation while keeping the trigger focusable. */
  public readonly disabled: InputSignalWithTransform<boolean, unknown> = input(false, { transform: booleanAttribute });

  private readonly element: ElementRef<HTMLButtonElement> = inject<ElementRef<HTMLButtonElement>>(ElementRef);

  protected handleClick(event: MouseEvent): void {
    if (this.disabled()) {
      event.preventDefault();
      event.stopImmediatePropagation();
      return;
    }
    this.drawer().toggle(this.element.nativeElement);
  }
}
