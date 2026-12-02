import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import axe from "axe-core";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import {
  AccountControls,
  BrandIcon,
  BrandWordmark,
  CommandTrigger,
  DEFAULT_AUTH_HUB_URL,
  HeaderButton,
  LanguageToggle,
  PreferencesBar,
  ProjectBrand,
  SiteFooter,
  SiteHeader,
  ThemeToggle,
} from "../index";

beforeAll(() => {
  Object.defineProperty(window, "matchMedia", {
    writable: true,
    value: vi.fn().mockImplementation((query: string) => ({
      matches: false,
      media: query,
      onchange: null,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      addListener: vi.fn(),
      removeListener: vi.fn(),
      dispatchEvent: vi.fn(),
    })),
  });
});

afterEach(() => {
  cleanup();
});

describe("@daviandrade/ui atomic controls and shell components", () => {
  it("renders BrandWordmark variants and BrandIcon accessibly", async () => {
    const { container } = render(
      <div>
        <BrandWordmark variant="dandrade" title="daviandrade.dev" />
        <BrandWordmark variant="daviandrade" title="daviandrade.dev" />
        <BrandWordmark variant="compact" title="d.dev" />
        <BrandIcon size={16} />
      </div>,
    );

    expect(screen.getAllByAltText("daviandrade.dev")).toHaveLength(2);
    expect(screen.getByAltText("d.dev")).toBeTruthy();

    const results = await axe.run(container);
    expect(results.violations).toEqual([]);
  });

  it("renders standalone LanguageToggle, ThemeToggle, CommandTrigger, and HeaderButton states", async () => {
    const onLanguageChange = vi.fn();
    const onThemeChange = vi.fn();
    const onCommand = vi.fn();
    const onSave = vi.fn();

    const { container } = render(
      <div>
        <LanguageToggle language="en" onLanguageChange={onLanguageChange} />
        <ThemeToggle theme="dark" language="pt" onThemeChange={onThemeChange} />
        <CommandTrigger language="pt" shortcut="⌘K" onClick={onCommand} />
        <HeaderButton variant="primary" onClick={onSave}>
          Salvar
        </HeaderButton>
        <HeaderButton disabled>Salvando</HeaderButton>
        <HeaderButton href={DEFAULT_AUTH_HUB_URL}>Entrar</HeaderButton>
      </div>,
    );

    const switches = screen.getAllByRole("switch");
    expect(switches[0]?.getAttribute("aria-checked")).toBe("false");
    expect(switches[1]?.getAttribute("aria-checked")).toBe("true");

    fireEvent.click(switches[0]!);
    fireEvent.click(switches[1]!);
    fireEvent.click(screen.getByRole("button", { name: /Acesso rápido/i }));
    fireEvent.click(screen.getByRole("button", { name: "Salvar" }));

    expect(onLanguageChange).toHaveBeenCalledWith("pt");
    expect(onThemeChange).toHaveBeenCalledWith("light");
    expect(onCommand).toHaveBeenCalledOnce();
    expect(onSave).toHaveBeenCalledOnce();
    expect(screen.getByRole("button", { name: "Salvando" }).hasAttribute("disabled")).toBe(true);
    expect(screen.getByRole("link", { name: "Entrar" }).getAttribute("href")).toBe(
      DEFAULT_AUTH_HUB_URL,
    );

    const results = await axe.run(container);
    expect(results.violations).toEqual([]);
  });

  it("toggles language and theme switches via PreferencesBar", async () => {
    const onLanguageChange = vi.fn();
    const onThemeChange = vi.fn();

    const { container } = render(
      <PreferencesBar
        language="en"
        onLanguageChange={onLanguageChange}
        theme="light"
        onThemeChange={onThemeChange}
      />,
    );

    const switches = screen.getAllByRole("switch");
    expect(switches).toHaveLength(2);
    fireEvent.click(switches[0]!);
    fireEvent.click(switches[1]!);

    expect(onLanguageChange).toHaveBeenCalledWith("pt");
    expect(onThemeChange).toHaveBeenCalledWith("dark");

    const results = await axe.run(container);
    expect(results.violations).toEqual([]);
  });

  it("links signed-out AccountControls to the auth hub and supports signed-in callbacks", async () => {
    const onAccountClick = vi.fn();
    const onSignOut = vi.fn();

    const { rerender, container } = render(
      <AccountControls user={null} language="pt" />,
    );

    const signInLink = screen.getByRole("link", { name: "Entrar" });
    expect(signInLink.getAttribute("href")).toBe(DEFAULT_AUTH_HUB_URL);

    rerender(
      <AccountControls
        user={{ id: "1", email: "davi@daviandrade.dev", name: "Davi Andrade" }}
        language="pt"
        onAccountClick={onAccountClick}
        onSignOut={onSignOut}
      />,
    );

    fireEvent.click(screen.getByRole("button", { name: /Davi Andrade/i }));
    fireEvent.click(screen.getByRole("button", { name: "Sair" }));

    expect(onAccountClick).toHaveBeenCalledOnce();
    expect(onSignOut).toHaveBeenCalledOnce();

    const results = await axe.run(container);
    expect(results.violations).toEqual([]);
  });

  it("renders SiteHeader and SiteFooter with zero axe accessibility violations", async () => {
    const onOpenCommand = vi.fn();

    const { container } = render(
      <div>
        <SiteHeader
          appName="RITEFLOW"
          language="pt"
          onLanguageChange={vi.fn()}
          theme="light"
          onThemeChange={vi.fn()}
          onOpenCommand={onOpenCommand}
          statusMessage="Salvo"
          extraActions={<HeaderButton variant="primary">Salvar</HeaderButton>}
          links={[
            { href: "#cv", label: "Currículo" },
            { href: "#projects", label: "Projetos" },
            { href: "#contact", label: "Contato" },
          ]}
        />
        <main>
          <h1>Portfolio shell</h1>
          <ProjectBrand name="WORK SCHEDULE" />
        </main>
        <SiteFooter language="pt" />
      </div>,
    );

    const headerBrand = container.querySelector("header .da-project-brand");
    expect(headerBrand?.textContent).toBe("RITEFLOW");
    expect(headerBrand?.querySelector(".da-project-brand-initial")?.textContent).toBe("R");
    expect(container.querySelectorAll("header .da-project-brand")).toHaveLength(1);

    fireEvent.click(screen.getByRole("button", { name: /Acesso rápido/i }));
    expect(onOpenCommand).toHaveBeenCalledOnce();

    const footerLinks = screen
      .getByRole("navigation", { name: "Links do rodapé" })
      .querySelectorAll("a");
    expect(footerLinks).toHaveLength(6);
    expect(footerLinks[0]?.getAttribute("href")).toBe("https://daviandrade.dev");
    expect(footerLinks[1]?.getAttribute("href")).toContain("linkedin.com");
    expect(footerLinks[3]?.getAttribute("href")).toContain("instagram.com");
    expect(footerLinks[4]?.getAttribute("href")).toContain("wa.me");

    const results = await axe.run(container, {
      rules: {
        "color-contrast": { enabled: false },
      },
    });
    expect(results.violations).toEqual([]);
  });
});
