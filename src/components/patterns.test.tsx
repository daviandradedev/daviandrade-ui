import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import axe from "axe-core";
import { afterEach, describe, expect, it, vi } from "vitest";
import { EmptyStateCard } from "./empty-state-card";
import { ExplorePromptModal } from "./explore-prompt-modal";
import { InlineAlert } from "./inline-alert";
import { LoadingSkeleton, LoadingSpinner, PageLoader } from "./loading";
import { ModalDialog } from "./modal-dialog";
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

  it("renders ModalDialog and InlineAlert with accessible roles and Escape handling", async () => {
    const onClose = vi.fn();
    const { container } = render(
      <ModalDialog open title="Edit bill" closeLabel="Close dialog" onClose={onClose}>
        <InlineAlert tone="error" message="Enter a valid amount." />
        <InlineAlert tone="success" message="Saved cleanly." />
      </ModalDialog>,
    );

    expect(screen.getByRole("dialog", { name: "Edit bill" })).toBeTruthy();
    expect(screen.getByRole("alert")).toBeTruthy();
    expect(screen.getByRole("status")).toBeTruthy();

    fireEvent.keyDown(window, { key: "Escape" });
    expect(onClose).toHaveBeenCalledOnce();

    const results = await axe.run(container, { rules: { "color-contrast": { enabled: false } } });
    expect(results.violations).toEqual([]);
  });
});
