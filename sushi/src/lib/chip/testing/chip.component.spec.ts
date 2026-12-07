import { Component, signal, type WritableSignal } from '@angular/core';
import { type ComponentFixture } from '@angular/core/testing';
import { describe, expect, it } from 'vitest';
import { press, query, render } from '../../../../testing/test-utils';
import { Chip } from '../chip.component';
import { ChipContentTemplate, ChipRemoveIconTemplate } from '../chip.templates';

@Component({
  imports: [Chip, ChipContentTemplate, ChipRemoveIconTemplate],
  template: `
    <sui-chip
      label="Draft"
      severity="warning"
      variant="soft"
      size="sm"
      removable
      [disabled]="disabled()"
      (remove)="removeCount = removeCount + 1"
    >
      <ng-template suiChipContent let-label let-disabled="disabled">
        <span data-content [attr.data-disabled]="disabled">{{ label }}</span>
      </ng-template>
      <ng-template suiChipRemoveIcon><span data-remove-icon>×</span></ng-template>
    </sui-chip>
  `,
})
class ChipHost {
  public readonly disabled: WritableSignal<boolean> = signal<boolean>(false);
  public removeCount: number = 0;
}

describe('Chip', (): void => {
  it('renders severity, density, and typed content templates', (): void => {
    const fixture: ComponentFixture<ChipHost> = render(ChipHost);
    const chip: Element = query(fixture, 'sui-chip');

    expect(chip.classList).toContain('badge-warning');
    expect(chip.classList).toContain('badge-soft');
    expect(chip.classList).toContain('sui-chip--sm');
    expect(query(fixture, '[data-content]').textContent).toBe('Draft');
    expect(query(fixture, '[data-remove-icon]').textContent).toBe('×');
    expect(chip.getAttribute('aria-label')).toBe('Remove Draft');
  });
});

@Component({
  imports: [Chip],
  template: `<sui-chip label="Static"><button type="button">Action</button></sui-chip>`,
})
class StaticChipHost {}

describe('Chip removal', (): void => {
  it('emits removal only once after repeated activation', (): void => {
    const fixture: ComponentFixture<ChipHost> = render(ChipHost);
    query(fixture, '.sui-chip__remove').dispatchEvent(new MouseEvent('click', { bubbles: true }));
    fixture.detectChanges();

    expect(fixture.componentInstance.removeCount).toBe(1);
    expect(query(fixture, 'sui-chip').classList).toContain('hidden');

    press(query(fixture, 'sui-chip'), 'Enter');

    expect(fixture.componentInstance.removeCount).toBe(1);
  });

  it.each(['Enter', ' ', 'Backspace'])('removes a chip with %s', (key: string): void => {
    const fixture: ComponentFixture<ChipHost> = render(ChipHost);
    const chip: HTMLElement = query(fixture, 'sui-chip') as HTMLElement;

    const event: KeyboardEvent = press(chip, key);
    fixture.detectChanges();

    expect(event.defaultPrevented).toBe(true);
    expect(fixture.componentInstance.removeCount).toBe(1);
    expect(chip.classList).toContain('hidden');
    expect(chip.hasAttribute('tabindex')).toBe(false);
  });

  it('keeps a disabled removable chip focusable while blocking removal', (): void => {
    const fixture: ComponentFixture<ChipHost> = render(ChipHost);
    fixture.componentInstance.disabled.set(true);
    fixture.detectChanges();
    const chip: HTMLElement = query(fixture, 'sui-chip') as HTMLElement;
    chip.focus();
    const event: KeyboardEvent = press(chip, 'Backspace');

    expect(event.defaultPrevented).toBe(false);
    expect(document.activeElement).toBe(chip);
    expect(chip.getAttribute('aria-disabled')).toBe('true');
    expect(fixture.componentInstance.removeCount).toBe(0);
  });

  it('leaves keys from a non-removable chip untouched', (): void => {
    const fixture: ComponentFixture<StaticChipHost> = render(StaticChipHost);
    const event: KeyboardEvent = press(query(fixture, 'sui-chip button'), 'Enter');

    expect(event.defaultPrevented).toBe(false);
  });
});

@Component({
  imports: [Chip],
  template: `<sui-chip label="Entwurf" removable [removeLabel]="removeLabel" />`,
})
class LocalizedChipHost {
  public readonly removeLabel: (label: string | null) => string = (label: string | null): string => `${label} entfernen`;
}

it('translates the accessible name of a removable chip', (): void => {
  const fixture: ComponentFixture<LocalizedChipHost> = render(LocalizedChipHost);

  expect(query(fixture, 'sui-chip').getAttribute('aria-label')).toBe('Entwurf entfernen');
});
