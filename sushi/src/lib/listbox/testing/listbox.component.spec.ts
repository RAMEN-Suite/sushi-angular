import { Component, signal, type Signal, viewChild, type WritableSignal } from '@angular/core';
import { type ComponentFixture } from '@angular/core/testing';
import { describe, expect, it } from 'vitest';
import { query, queryAll, render } from '../../../../testing/test-utils';
import { Listbox } from '../listbox.component';
import type { ListboxCompareWith, ListboxModelValue, ListboxOption, ListboxValue } from '../listbox.interfaces';
import { ListboxFilterTemplate, ListboxGroupTemplate, ListboxItemTemplate } from '../listbox.templates';

interface RamenOption extends ListboxOption {
  readonly note: string;
}

const options: readonly RamenOption[] = [
  { label: 'Miso', value: 'miso', group: 'Classic', note: 'Savory' },
  { label: 'Shoyu', value: 'shoyu', group: 'Classic', note: 'Soy' },
  { label: 'Sold out', value: 'sold-out', group: 'Seasonal', disabled: true, note: 'Unavailable' },
  { label: 'Yuzu', value: 'yuzu', group: 'Seasonal', note: 'Citrus' },
];

@Component({
  imports: [Listbox, ListboxFilterTemplate, ListboxItemTemplate],
  template: `
    <sui-listbox
      ariaLabel="Ramen styles"
      filter
      checkbox
      selectAll
      lazy
      required
      [multiple]="multiple()"
      [disabled]="disabled()"
      [readOnly]="readOnly()"
      [invalid]="invalid()"
      [loading]="loading()"
      [options]="options"
      [touched]="touched()"
      [(value)]="value"
      (loadMore)="offsets.push($event)"
      (touch)="touches += 1"
    >
      <ng-template suiListboxFilter let-query let-update="update">
        <input #filterInput data-filter [value]="query" (input)="update(filterInput.value)" />
      </ng-template>
      <ng-template [suiListboxItem]="options" let-option let-selected="selected" let-disabled="disabled">
        <span
          [attr.data-item]="option.value"
          [attr.data-note]="option.note"
          [attr.data-selected]="selected"
          [attr.data-disabled]="disabled"
        >
          {{ option.label }}
        </span>
      </ng-template>
    </sui-listbox>
  `,
})
class ListboxHost {
  public readonly control: Signal<Listbox<RamenOption>> = viewChild.required(Listbox<RamenOption>);
  public readonly disabled: WritableSignal<boolean> = signal<boolean>(false);
  public readonly invalid: WritableSignal<boolean> = signal<boolean>(false);
  public readonly loading: WritableSignal<boolean> = signal<boolean>(false);
  public readonly multiple: WritableSignal<boolean> = signal<boolean>(true);
  public readonly readOnly: WritableSignal<boolean> = signal<boolean>(false);
  public readonly touched: WritableSignal<boolean> = signal<boolean>(false);
  public readonly value: WritableSignal<ListboxModelValue> = signal<ListboxModelValue>(['shoyu']);
  public readonly options: readonly RamenOption[] = options;
  public readonly offsets: number[] = [];
  public touches: number = 0;
}

describe('Listbox value and templates', (): void => {
  it('renders grouped options and exposes item state', (): void => {
    const fixture: ComponentFixture<ListboxHost> = render(ListboxHost);

    expect(queryAll(fixture, '[role="option"]')).toHaveLength(4);
    expect(queryAll(fixture, '[role="presentation"]')).toHaveLength(2);
    expect(query(fixture, '[data-item="shoyu"]').getAttribute('data-selected')).toBe('true');
    expect(query(fixture, '[data-item="shoyu"]').getAttribute('data-note')).toBe('Soy');
    expect(query(fixture, '[data-item="sold-out"]').getAttribute('data-disabled')).toBe('true');
  });

  it('filters through the custom filter context', (): void => {
    const fixture: ComponentFixture<ListboxHost> = render(ListboxHost);
    const filter: HTMLInputElement = query(fixture, 'input');
    filter.value = 'yuz';
    filter.dispatchEvent(new Event('input', { bubbles: true }));
    fixture.detectChanges();

    expect(queryAll(fixture, '[role="option"]')).toHaveLength(1);
    expect(query(fixture, '[data-item="yuzu"]').textContent.trim()).toBe('Yuzu');
  });

  it('reflects external model updates', (): void => {
    const fixture: ComponentFixture<ListboxHost> = render(ListboxHost);
    fixture.componentInstance.value.set(['miso', 'yuzu']);
    fixture.detectChanges();

    expect(query(fixture, '[data-item="miso"]').getAttribute('data-selected')).toBe('true');
    expect(query(fixture, '[data-item="yuzu"]').getAttribute('data-selected')).toBe('true');
    expect(query(fixture, '[data-item="shoyu"]').getAttribute('data-selected')).toBe('false');
  });
});

describe('Listbox selection', (): void => {
  it('selects enabled options and clears visible selections', (): void => {
    const fixture: ComponentFixture<ListboxHost> = render(ListboxHost);
    const yuzu: HTMLElement | null = query(fixture, '[data-item="yuzu"]').closest<HTMLElement>('[role="option"]');
    if (yuzu === null) throw new Error('Expected Yuzu to be rendered inside an option.');
    yuzu.click();
    fixture.detectChanges();

    expect(fixture.componentInstance.value()).toEqual(['shoyu', 'yuzu']);

    const selectAll: HTMLButtonElement = query(fixture, 'button');
    selectAll.click();
    fixture.detectChanges();

    expect(fixture.componentInstance.value()).toEqual(['miso', 'shoyu', 'yuzu']);

    selectAll.click();
    fixture.detectChanges();

    expect(fixture.componentInstance.value()).toEqual([]);
  });
});

@Component({
  imports: [Listbox],
  template: `<sui-listbox ariaLabel="Broths" multiple [options]="options" [compareWith]="sameBroth" [(value)]="value" />`,
})
class ComparedListboxHost {
  public readonly options: readonly ListboxOption[] = [
    { label: 'Tonkotsu', value: { id: 1 } },
    { label: 'Shio', value: { id: 2 } },
  ];
  public readonly value: WritableSignal<ListboxModelValue> = signal<ListboxModelValue>([{ id: 2 }]);
  public readonly sameBroth: ListboxCompareWith = (first: ListboxValue, second: ListboxValue): boolean =>
    typeof first === 'object' && typeof second === 'object' && 'id' in first && 'id' in second && first.id === second.id;
}

describe('Listbox value comparison', (): void => {
  it('selects object values that match through compareWith', (): void => {
    const fixture: ComponentFixture<ComparedListboxHost> = render(ComparedListboxHost);
    const [tonkotsu, shio] = queryAll(fixture, '[role="option"]');

    expect(shio?.getAttribute('aria-selected')).toBe('true');
    expect(tonkotsu?.getAttribute('aria-selected')).toBe('false');
  });
});

describe('Listbox guarded selection', (): void => {
  it('hard-disables a listbox', (): void => {
    const fixture: ComponentFixture<ListboxHost> = render(ListboxHost);
    const listbox: HTMLElement = query(fixture, '[role="listbox"]') as HTMLElement;
    fixture.componentInstance.disabled.set(true);
    fixture.detectChanges();

    const previousFocus: Element | null = document.activeElement;
    expect(previousFocus).not.toBe(listbox);

    fixture.componentInstance.control().focus();

    expect(document.activeElement).toBe(previousFocus);

    const yuzu: HTMLElement = query(fixture, '[data-item="yuzu"]') as HTMLElement;
    yuzu.click();
    fixture.detectChanges();

    expect(listbox.tabIndex).toBe(-1);
    expect(fixture.componentInstance.value()).toEqual(['shoyu']);
  });

  it('keeps readonly selections unchanged', (): void => {
    const fixture: ComponentFixture<ListboxHost> = render(ListboxHost);
    fixture.componentInstance.readOnly.set(true);
    fixture.detectChanges();
    const miso: HTMLElement = query(fixture, '[data-item="miso"]') as HTMLElement;
    miso.click();

    expect(fixture.componentInstance.value()).toEqual(['shoyu']);
  });
});

describe('Listbox validation state', (): void => {
  it('exposes required and delayed invalid state', (): void => {
    const fixture: ComponentFixture<ListboxHost> = render(ListboxHost);
    const listbox: Element = query(fixture, '[role="listbox"]');
    fixture.componentInstance.invalid.set(true);
    fixture.detectChanges();

    expect(listbox.getAttribute('aria-required')).toBe('true');
    expect(listbox.hasAttribute('aria-invalid')).toBe(false);

    fixture.componentInstance.touched.set(true);
    fixture.detectChanges();

    expect(listbox.getAttribute('aria-invalid')).toBe('true');
  });
});

describe('Listbox lazy loading', (): void => {
  it('requests each loaded offset once at the scroll boundary', (): void => {
    const fixture: ComponentFixture<ListboxHost> = render(ListboxHost);
    const listbox: HTMLElement = query(fixture, '[role="listbox"]') as HTMLElement;
    Object.defineProperties(listbox, {
      clientHeight: { configurable: true, value: 100 },
      scrollHeight: { configurable: true, value: 200 },
      scrollTop: { configurable: true, value: 100 },
    });

    listbox.dispatchEvent(new Event('scroll'));
    listbox.dispatchEvent(new Event('scroll'));

    expect(fixture.componentInstance.offsets).toEqual([4]);

    fixture.componentInstance.loading.set(true);
    fixture.detectChanges();
    listbox.dispatchEvent(new Event('scroll'));

    expect(fixture.componentInstance.offsets).toEqual([4]);
  });
});

describe('Listbox focus', (): void => {
  it('focuses the listbox through its public method', (): void => {
    const fixture: ComponentFixture<ListboxHost> = render(ListboxHost);
    const listbox: Element = query(fixture, '[role="listbox"]');

    expect(document.activeElement).not.toBe(listbox);

    fixture.componentInstance.control().focus();

    expect(document.activeElement).toBe(listbox);
  });

  it('emits touch only after focus leaves the whole control', (): void => {
    const fixture: ComponentFixture<ListboxHost> = render(ListboxHost);
    const listbox: HTMLElement = query(fixture, '[role="listbox"]') as HTMLElement;
    const filter: HTMLInputElement = query(fixture, 'input');
    listbox.dispatchEvent(new FocusEvent('focusout', { bubbles: true, relatedTarget: filter }));

    expect(fixture.componentInstance.touches).toBe(0);

    listbox.dispatchEvent(new FocusEvent('focusout', { bubbles: true }));

    expect(fixture.componentInstance.touches).toBe(1);
  });
});

@Component({
  imports: [Listbox],
  template: `<sui-listbox
    loading
    multiple
    selectAll
    [options]="options()"
    selectAllLabel="Alle auswählen"
    clearAllLabel="Auswahl leeren"
    loadingMessage="Weitere Optionen werden geladen"
    emptyMessage="Keine Optionen"
  />`,
})
class LocalizedListboxHost {
  public readonly options: WritableSignal<readonly ListboxOption[]> = signal<readonly ListboxOption[]>([]);
}

it('translates Listbox empty and loading messages', (): void => {
  const fixture: ComponentFixture<LocalizedListboxHost> = render(LocalizedListboxHost);
  expect(query(fixture, 'sui-listbox').textContent).toContain('Keine Optionen');
  expect(query(fixture, '[role="status"]').textContent).toContain('Weitere Optionen werden geladen');
});

it('translates the Listbox select-all and clear-all actions', (): void => {
  const fixture: ComponentFixture<LocalizedListboxHost> = render(LocalizedListboxHost);
  fixture.componentInstance.options.set([{ label: 'Miso', value: 'miso' }]);
  fixture.detectChanges();
  const action: HTMLButtonElement = query(fixture, 'button');
  expect(action.textContent).toContain('Alle auswählen');
  action.click();
  fixture.detectChanges();
  expect(action.textContent).toContain('Auswahl leeren');
});

@Component({
  imports: [Listbox, ListboxGroupTemplate],
  template: `<sui-listbox filter filterLabel="Optionen filtern" [options]="options">
    <ng-template suiListboxGroup let-group let-option="option" let-index="index">
      <span data-group>{{ group }}:{{ option.label }}:{{ index }}</span>
    </ng-template>
  </sui-listbox>`,
})
class GroupedListboxHost {
  public readonly options: readonly ListboxOption[] = [
    { label: 'Miso', value: 'miso', group: 'Classic' },
    { label: 'Yuzu', value: 'yuzu', group: 'Seasonal' },
  ];
}

it('names the filter and exposes the first option and index to group headings', (): void => {
  const fixture: ComponentFixture<GroupedListboxHost> = render(GroupedListboxHost);

  expect(query(fixture, 'input[type="search"]').getAttribute('aria-label')).toBe('Optionen filtern');
  expect(queryAll(fixture, '[data-group]').map((group: Element): string | null => group.textContent)).toEqual([
    'Classic:Miso:0',
    'Seasonal:Yuzu:1',
  ]);
});
