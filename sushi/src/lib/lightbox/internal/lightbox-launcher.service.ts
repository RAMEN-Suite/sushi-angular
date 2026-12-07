import {
  ApplicationRef,
  type ComponentRef,
  createComponent,
  DOCUMENT,
  DestroyRef,
  EnvironmentInjector,
  inject,
  Injectable,
} from '@angular/core';
import { type GalleryImage } from '../../gallery';
import { Lightbox } from '../lightbox.component';

/** Texts left `undefined` fall back to the Sushi texts. */
interface LightboxLaunchOptions {
  readonly zoom: boolean;
  readonly wheelToZoom: boolean;
  readonly ariaLabel: string | undefined;
  readonly closeLabel: string | undefined;
  readonly zoomLabel: string | undefined;
  readonly previousLabel: string | undefined;
  readonly nextLabel: string | undefined;
  readonly errorMessage: string | undefined;
  readonly description: string | null;
}

const TEXT_INPUTS: readonly (keyof LightboxLaunchOptions)[] = [
  'ariaLabel',
  'closeLabel',
  'zoomLabel',
  'previousLabel',
  'nextLabel',
  'errorMessage',
  'description',
];

/** @internal */
@Injectable({ providedIn: 'root' })
export class LightboxLauncher {
  private readonly applicationRef: ApplicationRef = inject(ApplicationRef);
  private readonly environmentInjector: EnvironmentInjector = inject(EnvironmentInjector);
  private readonly document: Document = inject(DOCUMENT);
  private readonly destroyRef: DestroyRef = inject(DestroyRef);
  private activeRef: ComponentRef<Lightbox> | null = null;

  public constructor() {
    this.destroyRef.onDestroy((): void => this.destroyActive());
  }

  public show(image: GalleryImage, options: LightboxLaunchOptions): void {
    this.destroyActive();
    const componentRef: ComponentRef<Lightbox> = createComponent(Lightbox, {
      environmentInjector: this.environmentInjector,
    });
    this.activeRef = componentRef;
    componentRef.setInput('image', image);
    componentRef.setInput('zoom', options.zoom);
    componentRef.setInput('wheelToZoom', options.wheelToZoom);
    for (const name of TEXT_INPUTS) componentRef.setInput(name, options[name]);
    this.applicationRef.attachView(componentRef.hostView);
    this.document.body.append(componentRef.location.nativeElement as HTMLElement);
    componentRef.changeDetectorRef.detectChanges();
    componentRef.instance.open.subscribe((open: boolean): void => {
      if (!open) queueMicrotask((): void => this.destroy(componentRef));
    });
    componentRef.instance.show();
    componentRef.changeDetectorRef.detectChanges();
  }

  private destroy(componentRef: ComponentRef<Lightbox>): void {
    if (this.activeRef !== componentRef) return;
    this.applicationRef.detachView(componentRef.hostView);
    (componentRef.location.nativeElement as HTMLElement).remove();
    componentRef.destroy();
    this.activeRef = null;
  }

  private destroyActive(): void {
    if (this.activeRef) this.destroy(this.activeRef);
  }
}
