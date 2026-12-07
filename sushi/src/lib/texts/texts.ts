import {
  computed,
  inject,
  InjectionToken,
  isSignal,
  type EnvironmentProviders,
  makeEnvironmentProviders,
  type Signal,
  signal,
} from '@angular/core';
import { SUSHI_DEFAULT_TEXTS } from './texts.defaults';
import { type SushiTexts, type SushiTextsOverride, type SushiTextsSource } from './texts.interfaces';

/** Current texts of every Sushi component. Provide replacements with `provideSushiTexts`. */
export const SUSHI_TEXTS: InjectionToken<Signal<SushiTexts>> = new InjectionToken('SUSHI_TEXTS', {
  providedIn: 'root',
  factory: (): Signal<SushiTexts> => signal(SUSHI_DEFAULT_TEXTS).asReadonly(),
});

/**
 * Replaces Sushi's English texts for the whole application. Pass an object for one language, or a factory that runs
 * in an injection context and returns a signal, so every component follows a language change.
 */
export function provideSushiTexts(texts: SushiTextsSource | (() => SushiTextsSource)): EnvironmentProviders {
  return makeEnvironmentProviders([
    {
      provide: SUSHI_TEXTS,
      useFactory: (): Signal<SushiTexts> => {
        const source: SushiTextsSource = typeof texts === 'function' && !isSignal(texts) ? texts() : texts;
        return computed((): SushiTexts => mergeTexts(isSignal(source) ? source() : source));
      },
    },
  ]);
}

/** `null` is accepted for inputs that historically allowed it and means the same as unset. */
type TextInputs<T> = { readonly [K in keyof T]?: Signal<T[K] | null | undefined> };

/**
 * @internal Resolves the texts of one component: a set input wins over the provided texts, which win over the
 * English default. Call it in a field initializer.
 */
export function resolveTexts<G extends keyof SushiTexts>(group: G, inputs: TextInputs<SushiTexts[G]>): Signal<SushiTexts[G]> {
  const texts: Signal<SushiTexts> = inject(SUSHI_TEXTS);
  return computed((): SushiTexts[G] => {
    const resolved: SushiTexts[G] = { ...texts()[group] };
    for (const key in inputs) {
      const value: SushiTexts[G][typeof key] | null | undefined = inputs[key]?.();
      if (value !== undefined && value !== null) resolved[key] = value;
    }
    return resolved;
  });
}

type MutableTexts = { -readonly [G in keyof SushiTexts]: SushiTexts[G] };

function mergeTexts(override: SushiTextsOverride): SushiTexts {
  const merged: MutableTexts = { ...SUSHI_DEFAULT_TEXTS };
  for (const group in override) if (isTextGroup(group)) mergeGroup(merged, group, override[group]);
  return merged;
}

function mergeGroup<G extends keyof SushiTexts>(merged: MutableTexts, group: G, texts: Partial<SushiTexts[G]> | undefined): void {
  merged[group] = { ...SUSHI_DEFAULT_TEXTS[group], ...texts };
}

function isTextGroup(group: string): group is keyof SushiTexts {
  return group in SUSHI_DEFAULT_TEXTS;
}
