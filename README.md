# @daviandrade/ui

Shared accessible UI shell, feedback patterns, and system pages for the `daviandrade.dev` app ecosystem, created and maintained by **Davi Andrade**.

- npm package: [@daviandrade/ui](https://www.npmjs.com/package/@daviandrade/ui)
- Live Storybook: [ui.daviandrade.dev](https://ui.daviandrade.dev)
- Portfolio: [daviandrade.dev](https://daviandrade.dev)

---

## English

### What it includes

- **Brand**: `BrandWordmark`, `BrandIcon`, `BrandFavicon`, and `ProjectBrand` (circular favicon-style initial + uppercase title)
- **Header & Footer**: `SiteHeader` (desktop centered title + liquid-glass mobile menu), `SiteFooter`, `PreferencesBar`, and `AccountControls`
- **Controls**: `LanguageToggle`, `ThemeToggle`, `PreferenceSwitch`, `CommandTrigger`, and `HeaderButton`
- **Patterns**: `VisitorBanner`, `ExplorePromptModal`, `ModalDialog`, `InlineAlert`, `StatusBanner`, `EmptyStateCard`, and `Loading`
- **System pages**: `StatusPage` (404, 403, 500, offline, maintenance) and `RedirectPage`

### Ecosystem

This design system defines the shared visual tokens, accessibility contract (WCAG 2.2 AA), and shell architecture across all `daviandrade.dev` products:

| Product | Accent | Live URL |
| --- | --- | --- |
| Portfolio | `#243c1d` | [daviandrade.dev](https://daviandrade.dev) |
| Auth Hub | `#243c1d` | [auth.daviandrade.dev](https://auth.daviandrade.dev) |
| Riteflow | `#1d4ed8` | [riteflow.daviandrade.dev](https://riteflow.daviandrade.dev) |
| ClearSplit | `#eab308` | [clearsplit.daviandrade.dev](https://clearsplit.daviandrade.dev) |
| Seriesaholic | `#0f766e` | [seriesaholic.daviandrade.dev](https://seriesaholic.daviandrade.dev) |
| Work Schedule | `#b91c1c` | [work-schedule.daviandrade.dev](https://work-schedule.daviandrade.dev) |
| Asebili | `#6d5df6` | [asebili-instructor.daviandrade.dev](https://asebili-instructor.daviandrade.dev) |

### Install

```bash
pnpm add @daviandrade/ui lucide-react
```

### Quick start

Import the layered stylesheet once in your root layout (safe alongside Tailwind CSS v4 or custom CSS):

```tsx
import "@daviandrade/ui/styles.css";
import { SiteHeader, SiteFooter } from "@daviandrade/ui";
```

```tsx
<SiteHeader
  appName="SERIESAHOLIC"
  language={language}
  onLanguageChange={setLanguage}
  theme={theme}
  onThemeChange={setTheme}
  user={user}
  links={[
    { href: "#cv", label: "Resume" },
    { href: "#projects", label: "Projects" },
    { href: "#contact", label: "Contact" },
  ]}
/>
```

```tsx
<SiteFooter language={language} />
```

### Theming & accessibility

Styles live inside `@layer daviandrade-shell` and read `--da-*` tokens with fallback to `--bg`, `--surface`, `--ink`, `--muted`, `--brand-green`, and `--border`. Adding `.dark` to `<html>` enables dark mode. All components are tested with Vitest, Testing Library, strict `jsx-a11y`, and `axe-core` (WCAG 2.2 AA).

### Scripts

| Command | Description |
| --- | --- |
| `pnpm dev` | Watch mode build with `tsup` |
| `pnpm build` | Build ESM bundle, TypeScript types, and `dist/styles.css` |
| `pnpm lint` | Run ESLint with strict `jsx-a11y` |
| `pnpm check-types` | Run TypeScript typecheck |
| `pnpm test` | Run unit and `axe-core` accessibility tests |
| `pnpm storybook` | Start Storybook locally on port 6006 |
| `pnpm build-storybook` | Build static Storybook site |

### Author & license

Created by **Davi Andrade** ([daviandrade.dev](https://daviandrade.dev) · [@daviandradedev](https://github.com/daviandradedev)). Released under the [MIT License](./LICENSE).

---

## Português

### O que inclui

- **Marca**: `BrandWordmark`, `BrandIcon`, `BrandFavicon` e `ProjectBrand` (inicial circular no estilo do favicon + nome do projeto)
- **Header e Footer**: `SiteHeader` (título centralizado no desktop + menu flutuante liquid glass no mobile), `SiteFooter`, `PreferencesBar` e `AccountControls`
- **Controles**: `LanguageToggle`, `ThemeToggle`, `PreferenceSwitch`, `CommandTrigger` e `HeaderButton`
- **Padrões de interface**: `VisitorBanner`, `ExplorePromptModal`, `ModalDialog`, `InlineAlert`, `StatusBanner`, `EmptyStateCard` e `Loading`
- **Páginas de sistema**: `StatusPage` (404, 403, 500, offline, manutenção) e `RedirectPage`

### Ecossistema

Este design system padroniza tokens visuais, acessibilidade (WCAG 2.2 AA) e arquitetura de navegação nos 7 produtos do ecossistema `daviandrade.dev` (Portfólio, Auth Hub, Riteflow, ClearSplit, Seriesaholic, Work Schedule e Asebili).

### Instalação

```bash
pnpm add @daviandrade/ui lucide-react
```

### Como usar

Importe o CSS em camadas uma vez no layout raiz (funciona com Tailwind CSS v4 ou CSS puro):

```tsx
import "@daviandrade/ui/styles.css";
import { SiteHeader, SiteFooter } from "@daviandrade/ui";
```

### Temas e acessibilidade

Os estilos ficam em `@layer daviandrade-shell` e leem tokens `--da-*` com fallback automático para as variáveis do app. Adicionar `.dark` no `<html>` ativa o modo escuro. Todos os componentes são validados com Vitest, `jsx-a11y` estrito e `axe-core` (WCAG 2.2 AA).

### Scripts

| Comando | Descrição |
| --- | --- |
| `pnpm dev` | Build em modo watch com `tsup` |
| `pnpm build` | Gera bundle ESM, tipos `.d.ts` e `dist/styles.css` |
| `pnpm lint` | Roda ESLint com `jsx-a11y` estrito |
| `pnpm check-types` | Verifica tipos TypeScript |
| `pnpm test` | Roda testes unitários e de acessibilidade (`axe-core`) |
| `pnpm storybook` | Abre o Storybook local na porta 6006 |
| `pnpm build-storybook` | Gera o Storybook estático |

### Autor e licença

Criado por **Davi Andrade** ([daviandrade.dev](https://daviandrade.dev) · [@daviandradedev](https://github.com/daviandradedev)). Distribuído sob a licença [MIT](./LICENSE).
