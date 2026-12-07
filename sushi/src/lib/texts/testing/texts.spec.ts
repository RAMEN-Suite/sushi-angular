import { Component, signal, type WritableSignal } from '@angular/core';
import { type ComponentFixture, TestBed } from '@angular/core/testing';
import { describe, expect, it } from 'vitest';
import { query, render } from '../../../../testing/test-utils';
import { Pagination } from '../../pagination/pagination.component';
import { provideSushiTexts } from '../texts';
import { type SushiTextsOverride } from '../texts.interfaces';

@Component({
  imports: [Pagination],
  template: `<sui-pagination [totalItems]="30" [nextLabel]="nextLabel()" />`,
})
class PaginationHost {
  public readonly nextLabel: WritableSignal<string | undefined> = signal<string | undefined>(undefined);
}

function hasButton(fixture: ComponentFixture<PaginationHost>, label: string): boolean {
  return (fixture.nativeElement as HTMLElement).querySelector(`button[aria-label="${label}"]`) !== null;
}

describe('Sushi texts', (): void => {
  it('replaces provided texts and keeps English for the rest', (): void => {
    TestBed.configureTestingModule({ providers: [provideSushiTexts({ pagination: { ariaLabel: 'Seiten' } })] });
    const fixture: ComponentFixture<PaginationHost> = render(PaginationHost);

    expect(query(fixture, 'sui-pagination').getAttribute('aria-label')).toBe('Seiten');
    expect(hasButton(fixture, 'Next page')).toBe(true);
  });

  it('follows a language signal and lets a set input win', (): void => {
    const texts: WritableSignal<SushiTextsOverride> = signal<SushiTextsOverride>({ pagination: { nextLabel: 'Nächste Seite' } });
    TestBed.configureTestingModule({ providers: [provideSushiTexts((): WritableSignal<SushiTextsOverride> => texts)] });
    const fixture: ComponentFixture<PaginationHost> = render(PaginationHost);
    expect(hasButton(fixture, 'Nächste Seite')).toBe(true);

    texts.set({ pagination: { nextLabel: 'Page suivante' } });
    fixture.detectChanges();
    expect(hasButton(fixture, 'Page suivante')).toBe(true);

    fixture.componentInstance.nextLabel.set('Weiter');
    fixture.detectChanges();
    expect(hasButton(fixture, 'Weiter')).toBe(true);
  });
});
