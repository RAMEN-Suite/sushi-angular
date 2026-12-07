import { Component, signal, type Signal, viewChild, type WritableSignal } from '@angular/core';
import { type ComponentFixture } from '@angular/core/testing';
import { describe, expect, it } from 'vitest';
import { press, query, queryAll, render, requireItem } from '../../../../testing/test-utils';
import { ColorPicker } from '../color-picker.component';
import type { ColorPickerPresetValue } from '../color-picker.interfaces';
import { ColorPickerPresetTemplate } from '../color-picker.templates';

const presets: readonly ColorPickerPresetValue[] = [
  { label: 'Red', value: '#ff0000' },
  { label: 'Unavailable green', value: '#00ff00', disabled: true },
  { label: 'Blue', value: '#0000ff' },
];

@Component({
  imports: [ColorPicker, ColorPickerPresetTemplate],
  template: `
    <sui-color-picker
      ariaLabel="Accent color"
      defaultValue="#123456"
      [disabled]="disabled()"
      [presets]="presets"
      [(value)]="value"
      (touch)="touches += 1"
    >
      <ng-template
        suiColorPickerPreset
        let-color
        let-label="label"
        let-custom="custom"
        let-selected="selected"
        let-disabled="disabled"
      >
        <span
          [attr.data-preset]="color"
          [attr.data-label]="label"
          [attr.data-custom]="custom"
          [attr.data-selected]="selected"
          [attr.data-disabled]="disabled"
        ></span>
      </ng-template>
    </sui-color-picker>
  `,
})
class ColorPickerHost {
  public readonly control: Signal<ColorPicker> = viewChild.required(ColorPicker);
  public readonly disabled: WritableSignal<boolean> = signal<boolean>(false);
  public readonly value: WritableSignal<string> = signal<string>('#ff0000');
  public readonly presets: readonly ColorPickerPresetValue[] = presets;
  public touches: number = 0;
}

describe('ColorPicker editing', (): void => {
  it('updates its model from valid hex input', (): void => {
    const fixture: ComponentFixture<ColorPickerHost> = render(ColorPickerHost);
    const text: HTMLInputElement = query(fixture, 'input[type="text"]') as HTMLInputElement;
    text.value = '#aabbcc';
    text.dispatchEvent(new Event('input', { bubbles: true }));
    fixture.detectChanges();

    expect(fixture.componentInstance.value()).toBe('#aabbcc');
    expect(text.value).toBe('#aabbcc');

    text.dispatchEvent(new FocusEvent('blur', { bubbles: true }));
    fixture.detectChanges();

    expect(text.value).toBe('#AABBCC');
  });
});

describe('ColorPicker validation', (): void => {
  it('keeps an invalid draft and connects its validation message', (): void => {
    const fixture: ComponentFixture<ColorPickerHost> = render(ColorPickerHost);
    const text: HTMLInputElement = query(fixture, 'input[type="text"]') as HTMLInputElement;
    text.value = '#bad';
    text.dispatchEvent(new Event('input', { bubbles: true }));
    text.dispatchEvent(new FocusEvent('blur', { bubbles: true }));
    fixture.detectChanges();

    const alert: Element = query(fixture, '[role="alert"]');

    expect(fixture.componentInstance.value()).toBe('#ff0000');
    expect(text.value).toBe('#bad');
    expect(text.getAttribute('aria-invalid')).toBe('true');
    expect(text.getAttribute('aria-describedby')).toContain(alert.id);
  });

  it('updates from the native color input and clears local validation', (): void => {
    const fixture: ComponentFixture<ColorPickerHost> = render(ColorPickerHost);
    const text: HTMLInputElement = query(fixture, 'input[type="text"]') as HTMLInputElement;
    text.value = '#bad';
    text.dispatchEvent(new Event('input', { bubbles: true }));
    text.dispatchEvent(new FocusEvent('blur', { bubbles: true }));
    fixture.detectChanges();

    expect(text.getAttribute('aria-invalid')).toBe('true');

    const native: HTMLInputElement = query(fixture, 'input[type="color"]') as HTMLInputElement;
    native.value = '#abcdef';
    native.dispatchEvent(new Event('input', { bubbles: true }));
    fixture.detectChanges();

    expect(fixture.componentInstance.value()).toBe('#abcdef');
    expect(query(fixture, 'input[type="text"]').getAttribute('aria-invalid')).toBeNull();
  });
});

describe('ColorPicker presets', (): void => {
  it('exposes stable preset state and keeps every interaction on the neutral treatment', (): void => {
    const fixture: ComponentFixture<ColorPickerHost> = render(ColorPickerHost);
    const radios: readonly HTMLButtonElement[] = queryAll(fixture, 'button[role="radio"]') as readonly HTMLButtonElement[];

    expect(radios).toHaveLength(4);
    expect(query(fixture, '[data-preset="#ff0000"]').getAttribute('data-selected')).toBe('true');
    expect(query(fixture, '[data-preset="#00ff00"]').getAttribute('data-disabled')).toBe('true');
    expect(query(fixture, '[data-custom="true"]').getAttribute('data-label')).toBe('Custom');
    expect(radios.every((radio: HTMLButtonElement): boolean => radio.classList.contains('btn-neutral'))).toBe(true);
    expect(radios.every((radio: HTMLButtonElement): boolean => radio.classList.contains('btn-outline'))).toBe(true);
  });

  it('selects enabled presets and skips disabled presets with arrow keys', (): void => {
    const fixture: ComponentFixture<ColorPickerHost> = render(ColorPickerHost);
    const radios: readonly HTMLButtonElement[] = queryAll(fixture, 'button[role="radio"]') as readonly HTMLButtonElement[];
    press(requireItem(radios, 0), 'ArrowRight');
    fixture.detectChanges();

    expect(document.activeElement).toBe(requireItem(radios, 2));
    expect(fixture.componentInstance.value()).toBe('#0000ff');

    requireItem(radios, 1).click();

    expect(fixture.componentInstance.value()).toBe('#0000ff');
  });

  it('preserves the last custom color while switching through presets', (): void => {
    const fixture: ComponentFixture<ColorPickerHost> = render(ColorPickerHost);
    const native: HTMLInputElement = query(fixture, 'input[type="color"]') as HTMLInputElement;
    native.value = '#123456';
    native.dispatchEvent(new Event('input', { bubbles: true }));
    fixture.detectChanges();

    const radios: readonly HTMLButtonElement[] = queryAll(fixture, 'button[role="radio"]') as readonly HTMLButtonElement[];
    requireItem(radios, 0).click();
    fixture.detectChanges();
    const custom: HTMLButtonElement | undefined = radios.at(-1);
    if (!custom) throw new Error('Expected the custom-color preset.');
    custom.click();

    expect(fixture.componentInstance.value()).toBe('#123456');
  });
});

describe('ColorPicker public and disabled behavior', (): void => {
  it('focuses the native picker and restores its configured default', (): void => {
    const fixture: ComponentFixture<ColorPickerHost> = render(ColorPickerHost);
    const native: HTMLInputElement = query(fixture, 'input[type="color"]') as HTMLInputElement;
    fixture.componentInstance.control().focus();

    expect(document.activeElement).toBe(native);

    fixture.componentInstance.control().reset();
    fixture.detectChanges();

    expect(fixture.componentInstance.value()).toBe('#123456');
  });

  it('disables native controls and blocks every color change', (): void => {
    const fixture: ComponentFixture<ColorPickerHost> = render(ColorPickerHost);
    const native: HTMLInputElement = query(fixture, 'input[type="color"]') as HTMLInputElement;
    const text: HTMLInputElement = query(fixture, 'input[type="text"]') as HTMLInputElement;
    fixture.componentInstance.disabled.set(true);
    fixture.detectChanges();

    const presets: readonly HTMLButtonElement[] = queryAll(fixture, 'button[role="radio"]') as readonly HTMLButtonElement[];

    fixture.componentInstance.control().focus();
    native.value = '#abcdef';
    native.dispatchEvent(new Event('input', { bubbles: true }));
    text.value = '#123123';
    text.dispatchEvent(new Event('input', { bubbles: true }));
    query(fixture, '[data-preset="#0000ff"]').parentElement?.dispatchEvent(new MouseEvent('click', { bubbles: true }));

    expect(document.activeElement).not.toBe(native);
    expect(native.disabled).toBe(true);
    expect(text.disabled).toBe(true);
    expect(presets.every((preset: HTMLButtonElement): boolean => preset.tabIndex === -1)).toBe(true);
    expect(fixture.componentInstance.value()).toBe('#ff0000');
  });

  it('emits touch only when focus leaves the complete composite control', (): void => {
    const fixture: ComponentFixture<ColorPickerHost> = render(ColorPickerHost);
    const native: HTMLInputElement = query(fixture, 'input[type="color"]') as HTMLInputElement;
    const text: HTMLInputElement = query(fixture, 'input[type="text"]') as HTMLInputElement;

    native.dispatchEvent(new FocusEvent('focusout', { bubbles: true, relatedTarget: text }));

    expect(fixture.componentInstance.touches).toBe(0);

    text.dispatchEvent(new FocusEvent('focusout', { bubbles: true, relatedTarget: null }));

    expect(fixture.componentInstance.touches).toBe(1);
  });
});

@Component({
  imports: [ColorPicker],
  template: `<sui-color-picker ariaLabel="Accent color" invalid [touched]="touched()" [(value)]="value" />`,
})
class InvalidColorPickerHost {
  public readonly touched: WritableSignal<boolean> = signal<boolean>(false);
  public readonly value: WritableSignal<string> = signal('#123456');
}

describe('ColorPicker validation state', (): void => {
  it('shows external invalid state only after the control is touched', (): void => {
    const fixture: ComponentFixture<InvalidColorPickerHost> = render(InvalidColorPickerHost);
    const text: Element = query(fixture, 'input[type="text"]');

    expect(text.hasAttribute('aria-invalid')).toBe(false);

    fixture.componentInstance.touched.set(true);
    fixture.detectChanges();

    expect(text.getAttribute('aria-invalid')).toBe('true');
  });
});

@Component({
  imports: [ColorPicker],
  template: `
    <sui-color-picker
      ariaLabel="Akzentfarbe"
      hexLabel="Hex-Wert"
      presetsLabel="Vorgaben"
      customLabel="Eigene"
      value="#123456"
      [currentColorMessage]="currentColorMessage"
      [presets]="['#ff0000']"
    />
  `,
})
class LocalizedColorPickerHost {
  public readonly currentColorMessage: (color: string) => string = (color: string): string => `Aktuelle Farbe ${color}`;
}

it('translates ColorPicker labels and color announcements', (): void => {
  const fixture: ComponentFixture<LocalizedColorPickerHost> = render(LocalizedColorPickerHost);

  expect(query(fixture, 'input[type="color"]').getAttribute('aria-label')).toBe('Akzentfarbe. Aktuelle Farbe #123456');
  expect(query(fixture, 'input[type="text"]').getAttribute('aria-label')).toBe('Hex-Wert');
  expect(query(fixture, '[role="radiogroup"]').getAttribute('aria-label')).toBe('Vorgaben');
  expect(query(fixture, '[aria-label="Eigene (#123456)"]')).toBeTruthy();
  expect(query(fixture, '[aria-live="polite"]').textContent).toBe('');

  query(fixture, '[aria-label="#ff0000 (#ff0000)"]').dispatchEvent(new MouseEvent('click', { bubbles: true }));
  fixture.detectChanges();

  expect(query(fixture, '[aria-live="polite"]').textContent).toBe('Aktuelle Farbe #ff0000');
});
