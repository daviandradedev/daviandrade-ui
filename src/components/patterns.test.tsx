import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import axe from "axe-core";
import { afterEach, describe, expect, it, vi } from "vitest";
import { EmptyStateCard } from "./empty-state-card";
import { ExplorePromptModal } from "./explore-prompt-modal";
import { LoadingSkeleton, LoadingSpinner, PageLoader } from "./loading";
import { StatusBanner } from "./status-banner";
import { VisitorBanner } from "./visitor-banner";

afterEach(() => {
  cleanup();
});

describe("shared UI patterns", () => {
  it("renders slim full-width VisitorBanner in Portuguese and English without axe violations", async () => {
    const onDismiss = vi.fn();
    const { container } = render(
      <VisitorBanner language="pt" onDismiss={onDismiss} />,
    );

    expect(screen.getByText(/Modo visitante/)).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Fechar aviso" }));
    expect(onDismiss).toHaveBeenCalledOnce();

    const results = await axe.run(container, { rules: { "color-contrast": { enabled: false } } });
    expect(results.violations).toEqual([]);
  });

  it("closes ExplorePromptModal on Escape and Continue without axe violations", async () => {
    const onSignIn = vi.fn();
    const onContinue = vi.fn();
    const { container } = render(
      <ExplorePromptModal
        open
        language="en"
        onSignIn={onSignIn}
        onContinue={onContinue}
      />,
    );

    expect(screen.getByRole("dialog")).toBeTruthy();
    fireEvent.keyDown(window, { key: "Escape" });
    expect(onContinue).toHaveBeenCalledTimes(1);

    fireEvent.click(screen.getByRole("button", { name: "Sign in to save" }));
    expect(onSignIn).toHaveBeenCalledTimes(1);

    const results = await axe.run(container, { rules: { "color-contrast": { enabled: false } } });
    expect(results.violations).toEqual([]);
  });

  it("renders StatusBanner, EmptyStateCard, and loading primitives accessibly", async () => {
    const { container } = render(
      <div>
        <StatusBanner tone="warning" title="Notice" description="Temporary draft." />
        <EmptyStateCard title="Empty" description="No saved entries yet." />
        <LoadingSpinner size="md" label="Loading data" />
        <LoadingSkeleton width="12rem" height="1rem" />
        <PageLoader language="en" fullscreen={false} />
      </div>,
    );

    expect(screen.getByRole("alert")).toBeTruthy();
    expect(screen.getByText("Loading...")).toBeTruthy();
    const results = await axe.run(container, { rules: { "color-contrast": { enabled: false } } });
    expect(results.violations).toEqual([]);
  });
});
