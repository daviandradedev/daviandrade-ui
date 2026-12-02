import type { ShellLanguage } from "./i18n";

export type SystemPagesCopy = {
  backHome: string;
  tryAgain: string;
  contact: string;
  signIn: string;
  notFound: {
    code: string;
    title: string;
    description: string;
  };
  error: {
    code: string;
    title: string;
    description: string;
    digestLabel: string;
  };
  forbidden: {
    code: string;
    title: string;
    description: string;
  };
  offline: {
    code: string;
    title: string;
    description: string;
  };
  maintenance: {
    code: string;
    title: string;
    description: string;
  };
  redirect: {
    title: string;
    subtitle: string;
    fallbackLink: string;
  };
};

export const DEFAULT_SYSTEM_PAGES_COPY: Record<ShellLanguage, SystemPagesCopy> = {
  pt: {
    backHome: "Voltar ao início",
    tryAgain: "Tentar novamente",
    contact: "Falar com o suporte",
    signIn: "Entrar na conta",
    notFound: {
      code: "404",
      title: "Página não encontrada",
      description:
        "O endereço que você abriu não existe ou foi movido. Volte para a página inicial para continuar navegando.",
    },
    error: {
      code: "500",
      title: "Algo deu errado",
      description:
        "Ocorreu um erro inesperado ao carregar esta página. Tente novamente ou volte para o início.",
      digestLabel: "Referência",
    },
    forbidden: {
      code: "403",
      title: "Acesso restrito",
      description:
        "Sua conta atual não tem permissão para abrir este recurso. Entre com outra conta ou volte ao início.",
    },
    offline: {
      code: "OFFLINE",
      title: "Sem conexão com a internet",
      description:
        "Verifique sua rede e tente novamente. Assim que a conexão voltar, você poderá continuar de onde parou.",
    },
    maintenance: {
      code: "503",
      title: "Serviço temporariamente indisponível",
      description:
        "Estamos fazendo ajustes rápidos neste ambiente. Tente novamente em alguns minutos.",
    },
    redirect: {
      title: "Redirecionando...",
      subtitle: "Estamos preparando seu acesso com segurança.",
      fallbackLink: "Continuar manualmente",
    },
  },
  en: {
    backHome: "Back to home",
    tryAgain: "Try again",
    contact: "Contact support",
    signIn: "Sign in",
    notFound: {
      code: "404",
      title: "Page not found",
      description:
        "The address you opened does not exist or has moved. Return to the home page to continue browsing.",
    },
    error: {
      code: "500",
      title: "Something went wrong",
      description:
        "An unexpected error occurred while loading this page. Try again or return to the home page.",
      digestLabel: "Reference",
    },
    forbidden: {
      code: "403",
      title: "Access restricted",
      description:
        "Your current account does not have permission to open this resource. Sign in with another account or return home.",
    },
    offline: {
      code: "OFFLINE",
      title: "You are offline",
      description:
        "Check your network connection and try again. Once you are back online, you can continue right away.",
    },
    maintenance: {
      code: "503",
      title: "Temporarily unavailable",
      description:
        "We are running quick maintenance on this service. Please try again in a few minutes.",
    },
    redirect: {
      title: "Redirecting...",
      subtitle: "Securely preparing your session.",
      fallbackLink: "Continue manually",
    },
  },
};
