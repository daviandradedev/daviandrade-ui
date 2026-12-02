export type ShellLanguage = "en" | "pt";

export type ShellTheme = "light" | "dark";

export type ShellLabels = {
  preferencesGroup: string;
  language: string;
  theme: string;
  english: string;
  portuguese: string;
  light: string;
  dark: string;
  signIn: string;
  signOut: string;
  account: string;
  primaryNavigation: string;
  footerLinks: string;
  opensInNewTab: string;
  openMenu: string;
  closeMenu: string;
  commandButton: string;
  footerCopy: string;
};

export const DEFAULT_SHELL_LABELS: Record<ShellLanguage, ShellLabels> = {
  en: {
    preferencesGroup: "Display preferences",
    language: "Language",
    theme: "Theme",
    english: "English",
    portuguese: "Portuguese",
    light: "Light",
    dark: "Dark",
    signIn: "Sign in",
    signOut: "Sign out",
    account: "Account",
    primaryNavigation: "Primary navigation",
    footerLinks: "Footer links",
    opensInNewTab: "Opens in a new tab",
    openMenu: "Open navigation menu",
    closeMenu: "Close navigation menu",
    commandButton: "Quick jump",
    footerCopy: "© 2026 Davi Andrade.",
  },
  pt: {
    preferencesGroup: "Preferências de exibição",
    language: "Idioma",
    theme: "Tema",
    english: "Inglês",
    portuguese: "Português",
    light: "Claro",
    dark: "Escuro",
    signIn: "Entrar",
    signOut: "Sair",
    account: "Conta",
    primaryNavigation: "Navegação principal",
    footerLinks: "Links do rodapé",
    opensInNewTab: "Abre em uma nova aba",
    openMenu: "Abrir menu de navegação",
    closeMenu: "Fechar menu de navegação",
    commandButton: "Acesso rápido",
    footerCopy: "© 2026 Davi Andrade.",
  },
};

export function resolveShellLabels(
  language: ShellLanguage,
  overrides?: Partial<ShellLabels>,
): ShellLabels {
  return {
    ...DEFAULT_SHELL_LABELS[language],
    ...overrides,
  };
}
