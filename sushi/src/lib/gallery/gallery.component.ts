import {
  afterRenderEffect,
  booleanAttribute,
  ChangeDetectionStrategy,
  Component,
  computed,
  type ElementRef,
  input,
  type InputSignal,
  type InputSignalWithTransform,
  model,
  type ModelSignal,
  output,
  type OutputEmitterRef,
  type Signal,
  viewChildren,
} from '@angular/core';
import { LucideChevronLeft, LucideChevronRight } from '@lucide/angular';
import { Button } from '../button';
import { resolveTexts } from '../texts/texts';
import { type SushiTexts } from '../texts/texts.interfaces';
import { type GalleryFit, type GalleryImage } from './gallery.interfaces';

/** Browses an image collection with a large stage and accessible thumbnail navigation. */
@Component({
  selector: 'sui-gallery',
  imports: [Button, LucideChevronLeft, LucideChevronRight],
  template: `
    <figure
      class="sui-gallery"
      role="region"
      [attr.aria-label]="text().ariaLabel"
      [attr.data-fit]="fit()"
      (keydown.arrowLeft)="previous()"
      (keydown.arrowRight)="next()"
    >
      <div class="sui-gallery__stage">
        @if (selected(); as image) {
          <button type="button" class="sui-gallery__image" (click)="activateImage($event, image)">
            <img
              [src]="image.src"
              [attr.srcset]="image.srcset ?? null"
              [width]="image.width"
              [height]="image.height"
              [alt]="image.alt"
            />
          </button>
          @if (showNavigation() && images().length > 1) {
            <button
              suiButton
              type="button"
              class="sui-gallery__previous"
              severity="neutral"
              variant="outlined"
              shape="circle"
              [attr.aria-label]="text().previousLabel"
              (click)="previous()"
            >
              <svg lucideChevronLeft aria-hidden="true"></svg>
            </button>
            <button
              suiButton
              type="button"
              class="sui-gallery__next"
              severity="neutral"
              variant="outlined"
              shape="circle"
              [attr.aria-label]="text().nextLabel"
              (click)="next()"
            >
              <svg lucideChevronRight aria-hidden="true"></svg>
            </button>
          }
          <div class="sui-gallery__meta">
            <figcaption>{{ image.caption ?? image.alt }}</figcaption>
            @if (showCounter()) {
              <span>{{ selectedIndex() + 1 }} / {{ images().length }}</span>
            }
          </div>
        } @else {
          <div class="sui-gallery__empty">{{ text().emptyLabel }}</div>
        }
      </div>

      @if (showThumbnails() && images().length > 1) {
        <div class="sui-gallery__thumbnails" role="group" [attr.aria-label]="text().thumbnailLabel">
          @for (image of images(); track image.value; let index = $index) {
            <button
              #thumbnail
              type="button"
              [tabIndex]="index === selectedIndex() ? 0 : -1"
              [class.sui-gallery__thumbnail--active]="index === selectedIndex()"
              [attr.aria-current]="index === selectedIndex() ? 'true' : null"
              [attr.aria-label]="image.alt"
              (click)="select(index)"
            >
              <img [src]="image.thumbnailSrc ?? image.src" [width]="image.width" [height]="image.height" alt="" />
            </button>
          }
        </div>
      }
    </figure>
  `,
  styleUrl: './gallery.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Gallery<I extends GalleryImage = GalleryImage> {
  /** Images available in the Gallery. */
  public readonly images: InputSignal<readonly I[]> = input.required<readonly I[]>();
  /**
   * Controls and reports the selected image index.
   * Out-of-range values are clamped for display without rewriting the model; navigation starts from the displayed image.
   */
  public readonly activeIndex: ModelSignal<number> = model<number>(0);
  /** Shows previous and next actions over the stage. */
  public readonly showNavigation: InputSignalWithTransform<boolean, unknown> = input(true, { transform: booleanAttribute });
  /** Shows the thumbnail strip below the stage. */
  public readonly showThumbnails: InputSignalWithTransform<boolean, unknown> = input(true, { transform: booleanAttribute });
  /** Shows the current and total image count. */
  public readonly showCounter: InputSignalWithTransform<boolean, unknown> = input(true, { transform: booleanAttribute });
  /** Wraps navigation from the last image to the first and vice versa. */
  public readonly wrap: InputSignalWithTransform<boolean, unknown> = input(true, { transform: booleanAttribute });
  /** Controls whether images fill the stage or remain completely visible. */
  public readonly fit: InputSignal<GalleryFit> = input<GalleryFit>('cover');
  /** Emits the current image when its large preview is activated. */
  public readonly imageActivated: OutputEmitterRef<I> = output<I>();
  /** Accessible name for the Gallery region. */
  public readonly ariaLabel: InputSignal<string | undefined> = input<string>();
  /** Accessible label for the thumbnail list. */
  public readonly thumbnailLabel: InputSignal<string | undefined> = input<string>();
  /** Accessible label for the previous action. */
  public readonly previousLabel: InputSignal<string | undefined> = input<string>();
  /** Accessible label for the next action. */
  public readonly nextLabel: InputSignal<string | undefined> = input<string>();
  /** Text displayed when no images are available. */
  public readonly emptyLabel: InputSignal<string | undefined> = input<string>();

  protected readonly text: Signal<SushiTexts['gallery']> = resolveTexts('gallery', {
    ariaLabel: this.ariaLabel,
    thumbnailLabel: this.thumbnailLabel,
    previousLabel: this.previousLabel,
    nextLabel: this.nextLabel,
    emptyLabel: this.emptyLabel,
  });
  protected readonly selectedIndex: Signal<number> = computed((): number => this.clamp(this.activeIndex()));
  protected readonly selected: Signal<I | undefined> = computed((): I | undefined => this.images()[this.selectedIndex()]);

  private readonly thumbnails: Signal<readonly ElementRef<HTMLButtonElement>[]> =
    viewChildren<ElementRef<HTMLButtonElement>>('thumbnail');

  public constructor() {
    afterRenderEffect({
      write: (): void => {
        const thumbnails: readonly ElementRef<HTMLButtonElement>[] = this.thumbnails();
        const activeThumbnail: HTMLButtonElement | undefined = thumbnails.at(this.selectedIndex())?.nativeElement;
        const thumbnailHadFocus: boolean = thumbnails.some(
          (thumbnail: ElementRef<HTMLButtonElement>): boolean => thumbnail.nativeElement === document.activeElement,
        );

        if (thumbnailHadFocus) activeThumbnail?.focus({ preventScroll: true });
        activeThumbnail?.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'nearest' });
      },
    });
  }

  /** Selects an image by index. */
  public select(index: number): void {
    this.activeIndex.set(this.clamp(index));
  }

  /** Selects the next image. */
  public next(): void {
    this.move(1);
  }

  /** Selects the previous image. */
  public previous(): void {
    this.move(-1);
  }

  protected activateImage(event: MouseEvent, image: I): void {
    const target: EventTarget | null = event.currentTarget;
    if (target instanceof HTMLButtonElement) target.focus({ preventScroll: true });
    this.imageActivated.emit(image);
  }

  private move(step: number): void {
    const length: number = this.images().length;
    if (length < 2) return;
    const next: number = this.selectedIndex() + step;
    this.select(this.wrap() ? (next + length) % length : next);
  }

  private clamp(index: number): number {
    return Math.max(0, Math.min(index, Math.max(0, this.images().length - 1)));
  }
}
