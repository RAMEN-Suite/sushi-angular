import { Clipboard } from '@angular/cdk/clipboard';
import { NgTemplateOutlet } from '@angular/common';
import {
  booleanAttribute,
  ChangeDetectionStrategy,
  Component,
  contentChild,
  contentChildren,
  DestroyRef,
  inject,
  input,
  type InputSignal,
  type InputSignalWithTransform,
  type Signal,
  signal,
  TemplateRef,
  type WritableSignal,
} from '@angular/core';
import { LucideCheck, LucideCopy } from '@lucide/angular';
import { Button, type ButtonShape } from '../button';
import { nonNegativeInteger } from '../number.transforms';
import { resolveTexts } from '../texts/texts';
import { type SushiTexts } from '../texts/texts.interfaces';
import { type CodeButtonContext } from './code.interfaces';
import { CodeLine } from './code-line.directive';
import { CodeButtonOffTemplate, CodeButtonOnTemplate, CodeButtonTemplate } from './code.templates';

/** Presents terminal-like code and copies all projected code lines. */
@Component({
  selector: 'sui-code',
  imports: [NgTemplateOutlet, LucideCheck, LucideCopy, Button],
  templateUrl: './code.component.html',
  styleUrl: './code.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'mockup-code sui-code relative block',
  },
})
export class Code {
  /** Shows or hides the copy control. */
  public readonly copyable: InputSignalWithTransform<boolean, unknown> = input(true, { transform: booleanAttribute });
  /** Sets how long copied feedback remains visible in milliseconds. */
  public readonly cooldown: InputSignalWithTransform<number, unknown> = input(1200, { transform: nonNegativeInteger });

  /** Controls the default copy button geometry. */
  public readonly buttonShape: InputSignal<ButtonShape | null> = input<ButtonShape | null>('square');
  /** Provides the accessible name of the default copy button. */
  public readonly buttonAriaLabel: InputSignal<string | undefined> = input<string>();
  /** Provides the accessible name of the default copy button after a successful copy. */
  public readonly copiedAriaLabel: InputSignal<string | undefined> = input<string>();

  protected readonly codeLines: Signal<readonly CodeLine[]> = contentChildren(CodeLine, { descendants: true });
  protected readonly buttonOnRef: Signal<TemplateRef<void> | undefined> = contentChild(CodeButtonOnTemplate, {
    read: TemplateRef,
  });
  protected readonly buttonOffRef: Signal<TemplateRef<void> | undefined> = contentChild(CodeButtonOffTemplate, {
    read: TemplateRef,
  });
  protected readonly buttonRef: Signal<TemplateRef<CodeButtonContext> | undefined> = contentChild(CodeButtonTemplate, {
    read: TemplateRef,
  });

  protected readonly text: Signal<SushiTexts['code']> = resolveTexts('code', {
    buttonAriaLabel: this.buttonAriaLabel,
    copiedAriaLabel: this.copiedAriaLabel,
  });

  protected readonly isCopied: WritableSignal<boolean> = signal<boolean>(false);
  protected readonly buttonContext: CodeButtonContext = {
    $implicit: (): void => this.copyCodeLines(),
    copy: (): void => this.copyCodeLines(),
    copied: this.isCopied,
  };

  private readonly clipboard: Clipboard = inject(Clipboard);
  private readonly destroyRef: DestroyRef = inject(DestroyRef);
  private resetTimer: ReturnType<typeof setTimeout> | null = null;

  public constructor() {
    this.destroyRef.onDestroy((): void => {
      if (this.resetTimer) clearTimeout(this.resetTimer);
    });
  }

  protected copyCodeLines(): void {
    const text: string = this.getCodeLines();
    if (!text) {
      this.isCopied.set(false);
      return;
    }

    const isSuccessful: boolean = this.clipboard.copy(text);
    if (!isSuccessful) {
      this.isCopied.set(false);
      return;
    }

    this.isCopied.set(true);
    if (this.resetTimer) clearTimeout(this.resetTimer);
    this.resetTimer = setTimeout((): void => this.isCopied.set(false), this.cooldown());
  }

  private getCodeLines(): string {
    const lines: string[] = this.codeLines().map((line: CodeLine): string => line.text());
    return lines.join('\n').trimEnd();
  }
}
