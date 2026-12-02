import type { ShellLanguage } from "./i18n";

export type VisitorCopy = {
  eyebrow: string;
  modalTitle: string;
  modalBody: string;
  bannerText: string;
  signInAction: string;
  continueAction: string;
  dismissLabel: string;
  loadingLabel: string;
};

export const DEFAULT_VISITOR_COPY: Record<ShellLanguage, VisitorCopy> = {
  pt: {
    eyebrow: "Modo visitante",
    modalTitle: "Explore livremente, entre para salvar",
    modalBody:
      "Você pode usar e testar tudo sem fazer login, mas seus dados não são salvos e somem ao atualizar ou fechar a aba. Entre com sua conta daviandrade.dev para manter suas informações.",
    bannerText:
      "Modo visitante: você pode testar tudo agora, mas os dados somem ao atualizar ou fechar a aba.",
    signInAction: "Entrar para salvar",
    continueAction: "Continuar sem salvar",
    dismissLabel: "Fechar aviso",
    loadingLabel: "Carregando...",
  },
  en: {
    eyebrow: "Visitor mode",
    modalTitle: "Explore freely, sign in to save",
    modalBody:
      "You can use and test everything without signing in, but your data is not saved and is cleared if you refresh or close the tab. Sign in with your daviandrade.dev account to keep your information.",
    bannerText:
      "Visitor mode: you can try everything now, but changes are cleared if you refresh or close the tab.",
    signInAction: "Sign in to save",
    continueAction: "Continue without saving",
    dismissLabel: "Dismiss notice",
    loadingLabel: "Loading...",
  },
};
