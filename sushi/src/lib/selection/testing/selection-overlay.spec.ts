import { afterEach, describe, expect, it, vi } from 'vitest';
import { selectionListHeight, selectionOverlayPositions, SELECTION_ABOVE, SELECTION_BELOW } from '../selection-overlay';

function originAt(top: number, bottom: number): HTMLElement {
  const origin: HTMLElement = document.createElement('button');
  vi.spyOn(origin, 'getBoundingClientRect').mockReturnValue(DOMRect.fromRect({ y: top, height: bottom - top }));
  return origin;
}

afterEach((): void => {
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

describe('selection overlay positions', (): void => {
  it('prefers the space below when the panel fits', (): void => {
    vi.spyOn(document.documentElement, 'clientHeight', 'get').mockReturnValue(800);

    expect(selectionOverlayPositions(originAt(100, 140), 240)).toEqual([SELECTION_BELOW, SELECTION_ABOVE]);
  });

  it('prefers the space above when the panel does not fit below', (): void => {
    vi.spyOn(document.documentElement, 'clientHeight', 'get').mockReturnValue(600);

    expect(selectionOverlayPositions(originAt(500, 540), 240)).toEqual([SELECTION_ABOVE, SELECTION_BELOW]);
  });

  it('measures available space relative to a shifted visual viewport', (): void => {
    vi.stubGlobal('visualViewport', { offsetTop: 300, height: 400 });

    expect(selectionOverlayPositions(originAt(400, 440), 240)).toEqual([SELECTION_BELOW, SELECTION_ABOVE]);
    expect(selectionOverlayPositions(originAt(600, 640), 240)).toEqual([SELECTION_ABOVE, SELECTION_BELOW]);
  });
});

describe('selection list height', (): void => {
  it('grows with the options up to the scroll height and keeps room for the empty message', (): void => {
    expect(selectionListHeight(2, 44, 240)).toBe(96);
    expect(selectionListHeight(20, 44, 240)).toBe(240);
    expect(selectionListHeight(0, 44, 240)).toBe(56);
  });
});
