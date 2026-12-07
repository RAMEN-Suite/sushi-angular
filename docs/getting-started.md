## Compatibility

| Sushi Kit | Angular |
| --------- | ------- |
| `0.1.x`   | `22.x`  |
| `0.2.x`   | `22.x`  |

The package peer dependencies are the source of truth for the supported Angular range.

## Getting started

### 1. Install

```bash
npm install @sushi-kit/angular
```

npm also installs the required peer dependencies, including [Lucide Angular](https://lucide.dev) and [PhotoSwipe](https://photoswipe.com/). Lucide uses the ISC license; PhotoSwipe uses MIT.

### 2. Load the styles

Import the compiled stylesheet once in `src/styles.css`:

```css
@import '@sushi-kit/angular/styles.css';
```

Alternatively, add it before the application stylesheet in `angular.json`:

```json
{
  "projects": {
    "your-app": {
      "architect": {
        "build": {
          "options": {
            "styles": ["node_modules/@sushi-kit/angular/styles.css", "src/styles.css"]
          }
        }
      }
    }
  }
}
```

Choose one method. The consumer does not need a Sushi-specific PostCSS configuration.

### 3. Use a component

Import each standalone declaration used by a component:

```ts
import { Component } from '@angular/core';
import { Button } from '@sushi-kit/angular';

@Component({
  selector: 'app-checkout',
  imports: [Button],
  template: `<button suiButton severity="primary">Place order</button>`,
})
export class Checkout {}
```

## Choose a theme

The light `sushi` theme is active by default. `sushi-dark` follows the operating-system dark preference. Set `data-theme` to select one explicitly:

```html
<html data-theme="sushi-dark">
  <!-- application -->
</html>
```

## Translate texts

Components ship with English texts. Replace them for the whole application with `provideSushiTexts`; texts you leave out stay English:

```ts
import { provideSushiTexts } from '@sushi-kit/angular';

export const appConfig: ApplicationConfig = {
  providers: [
    provideSushiTexts({
      pagination: { nextLabel: 'Nächste Seite', pageLabel: (page: number): string => `Seite ${page}` },
      select: { placeholder: 'Option wählen' },
    }),
  ],
};
```

When the language changes at runtime, pass a factory that returns a signal. It runs in an injection context, so it can read your translation service:

```ts
provideSushiTexts((): Signal<SushiTextsOverride> => {
  const language: Signal<'de' | 'en'> = inject(LanguageService).language;
  return computed((): SushiTextsOverride => SUSHI_TEXTS_BY_LANGUAGE[language()]);
});
```

An input on one component, such as `nextLabel`, wins over the provided text. `SUSHI_DEFAULT_TEXTS` lists every text and its English default.

## Next steps

Continue with [styling and themes](styling-and-themes.md) for custom themes and recommended Tailwind usage. Component pages contain examples, interfaces, and tokens. Contributors should continue with the [contribution guide](../CONTRIBUTING.md).
