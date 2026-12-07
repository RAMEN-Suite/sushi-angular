import { ApplicationRef, createEnvironmentInjector, EnvironmentInjector } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import type PhotoSwipe from 'photoswipe';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { type GalleryImage } from '../../gallery';
import { LightboxLauncher } from '../internal/lightbox-launcher.service';
import { LIGHTBOX_LOADER, type LightboxLoader } from '../internal/lightbox-loader.token';

class PhotoSwipeStub {
  public readonly element: HTMLElement = document.createElement('div');
  public readonly ui: { readonly registerElement: ReturnType<typeof vi.fn> } = { registerElement: vi.fn() };
  public readonly currIndex: number = 0;
  public readonly currSlide: undefined;

  public readonly on: ReturnType<typeof vi.fn> = vi.fn();
  public readonly init: ReturnType<typeof vi.fn> = vi.fn();
  public readonly close: ReturnType<typeof vi.fn> = vi.fn();
  public readonly destroy: ReturnType<typeof vi.fn> = vi.fn();
}

const loadViewer: LightboxLoader = (): Promise<typeof PhotoSwipe> =>
  Promise.resolve(PhotoSwipeStub as unknown as typeof PhotoSwipe);
const texts: Readonly<Record<'closeLabel' | 'zoomLabel' | 'previousLabel' | 'nextLabel' | 'errorMessage', string>> = {
  closeLabel: 'Close',
  zoomLabel: 'Zoom',
  previousLabel: 'Previous image',
  nextLabel: 'Next image',
  errorMessage: 'The image cannot be loaded',
};
const image: GalleryImage = { value: 'menu', src: 'menu.jpg', width: 800, height: 600, alt: 'Seasonal menu' };

afterEach((): void => document.querySelectorAll('sui-lightbox').forEach((element: Element): void => element.remove()));

describe('Lightbox launcher', (): void => {
  it('replaces its dynamic Lightbox instead of stacking viewers', (): void => {
    TestBed.configureTestingModule({ providers: [{ provide: LIGHTBOX_LOADER, useValue: loadViewer }] });
    const launcher: LightboxLauncher = TestBed.inject(LightboxLauncher);
    const applicationRef: ApplicationRef = TestBed.inject(ApplicationRef);

    launcher.show(image, {
      zoom: true,
      wheelToZoom: false,
      ariaLabel: 'Menu image',
      ...texts,
      description: 'Today’s selection',
    });
    applicationRef.tick();

    const first: HTMLElement | null = document.querySelector('sui-lightbox');
    if (!first) throw new Error('Expected a dynamic Lightbox host.');
    launcher.show(
      { ...image, value: 'next', src: 'next.jpg' },
      {
        zoom: false,
        wheelToZoom: false,
        ariaLabel: 'Next image',
        ...texts,
        description: null,
      },
    );

    expect(document.querySelectorAll('sui-lightbox')).toHaveLength(1);
    expect(document.querySelector('sui-lightbox')).not.toBe(first);
  });
});

describe('Lightbox launcher lifecycle', (): void => {
  it('removes its dynamic host when the owning injector is destroyed', (): void => {
    TestBed.configureTestingModule({ providers: [{ provide: LIGHTBOX_LOADER, useValue: loadViewer }] });
    const injector: EnvironmentInjector = createEnvironmentInjector([LightboxLauncher], TestBed.inject(EnvironmentInjector));
    const launcher: LightboxLauncher = injector.get(LightboxLauncher);
    launcher.show(image, { zoom: true, wheelToZoom: false, ariaLabel: 'Menu image', ...texts, description: null });

    expect(document.querySelectorAll('sui-lightbox')).toHaveLength(1);

    injector.destroy();

    expect(document.querySelector('sui-lightbox')).toBeNull();
  });
});
