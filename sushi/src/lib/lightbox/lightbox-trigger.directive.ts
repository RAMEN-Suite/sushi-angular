import {
  booleanAttribute,
  Directive,
  ElementRef,
  inject,
  input,
  type InputSignal,
  type InputSignalWithTransform,
} from '@angular/core';
import { type GalleryImage } from '../gallery';
import { LightboxLauncher } from './internal/lightbox-launcher.service';

/** Opens one native image in a Lightbox. Texts left unset use the Lightbox texts. */
@Directive({
  selector: 'img[suiLightbox]',
  host: {
    class: 'sui-lightbox-trigger',
    role: 'button',
    tabindex: '0',
    '(click)': 'show()',
    '(keydown.enter)': 'show()',
    '(keydown.space)': 'handleSpace($event)',
  },
})
export class LightboxTrigger<I extends GalleryImage = GalleryImage> {
  /** Optional image metadata. Omit the value to open the native image source directly. */
  public readonly suiLightbox: InputSignal<I | ''> = input<I | ''>('');
  /** Shows the zoom control and allows zoom interactions. */
  public readonly zoom: InputSignalWithTransform<boolean, unknown> = input(true, { transform: booleanAttribute });
  /** Lets a mouse wheel zoom the active image without requiring a modifier key. */
  public readonly wheelToZoom: InputSignalWithTransform<boolean, unknown> = input(false, { transform: booleanAttribute });
  /** Accessible name for the modal viewer. */
  public readonly ariaLabel: InputSignal<string | undefined> = input<string>();
  /** Accessible label for the close action. */
  public readonly closeLabel: InputSignal<string | undefined> = input<string>();
  /** Accessible label for the zoom action. */
  public readonly zoomLabel: InputSignal<string | undefined> = input<string>();
  /** Accessible label for the previous-image action. */
  public readonly previousLabel: InputSignal<string | undefined> = input<string>();
  /** Accessible label for the next-image action. */
  public readonly nextLabel: InputSignal<string | undefined> = input<string>();
  /** Message shown when an image cannot be loaded. */
  public readonly errorMessage: InputSignal<string | undefined> = input<string>();
  /** Optional visible description. Defaults to the metadata caption. */
  public readonly description: InputSignal<string | null> = input<string | null>(null);

  private readonly launcher: LightboxLauncher = inject(LightboxLauncher);
  private readonly element: ElementRef<HTMLImageElement> = inject<ElementRef<HTMLImageElement>>(ElementRef);

  /** Opens the configured image. */
  public show(): void {
    const source: I | '' = this.suiLightbox();
    this.launcher.show(source === '' ? this.nativeImage() : source, {
      zoom: this.zoom(),
      wheelToZoom: this.wheelToZoom(),
      ariaLabel: this.ariaLabel(),
      closeLabel: this.closeLabel(),
      zoomLabel: this.zoomLabel(),
      previousLabel: this.previousLabel(),
      nextLabel: this.nextLabel(),
      errorMessage: this.errorMessage(),
      description: this.description(),
    });
  }

  protected handleSpace(event: Event): void {
    event.preventDefault();
    this.show();
  }

  private nativeImage(): GalleryImage {
    const image: HTMLImageElement = this.element.nativeElement;
    return {
      value: image.currentSrc || image.src,
      src: image.currentSrc || image.src,
      width: image.naturalWidth || image.width || 1,
      height: image.naturalHeight || image.height || 1,
      alt: image.alt,
    };
  }
}
