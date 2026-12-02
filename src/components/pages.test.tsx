import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import axe from "axe-core";
import { afterEach, describe, expect, it, vi } from "vitest";
import { RouteSkeleton } from "./loading";
import { RedirectPage } from "./redirect-page";
import {
  ErrorPage,
  ForbiddenPage,
  MaintenancePage,
  NotFoundPage,
  OfflinePage,
} from "./status-page";

afterEach(() => {
  cleanup();
});

describe("standard system pages", () => {
  it("renders NotFoundPage and ErrorPage accessibly with retry callback", async () => {
    const onRetry = vi.fn();
    const { container } = render(
      <div>
        <NotFoundPage language="pt" homeHref="/" secondaryHref="/contact" secondaryLabel="Contato" />
        <ErrorPage language="en" digest="ERR-123" onRetry={onRetry} homeHref="/" />
      </div>,
    );

    expect(screen.getByText("404")).toBeTruthy();
    expect(screen.getByText("ERR-123")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Try again" }));
    expect(onRetry).toHaveBeenCalledOnce();

    const results = await axe.run(container, { rules: { "color-contrast": { enabled: false } } });
    expect(results.violations).toEqual([]);
  });

  it("renders ForbiddenPage, OfflinePage, and MaintenancePage without axe violations", async () => {
    const { container } = render(
      <div>
        <ForbiddenPage language="en" onSignIn={() => {}} />
        <OfflinePage language="pt" onRetry={() => {}} />
        <MaintenancePage language="en" onRetry={() => {}} contactHref="https://daviandrade.dev/contact" />
      </div>,
    );

    expect(screen.getByText("403")).toBeTruthy();
    expect(screen.getByText("OFFLINE")).toBeTruthy();
    expect(screen.getByText("503")).toBeTruthy();

    const results = await axe.run(container, { rules: { "color-contrast": { enabled: false } } });
    expect(results.violations).toEqual([]);
  });

  it("renders RedirectPage and RouteSkeleton with status landmarks", async () => {
    const { container } = render(
      <div>
        <RedirectPage
          language="pt"
          destinationName="Riteflow"
          fallbackHref="https://riteflow.daviandrade.dev"
          fullscreen={false}
        />
        <RouteSkeleton language="en" cards={2} />
      </div>,
    );

    expect(screen.getByText("Abrindo Riteflow...")).toBeTruthy();
    expect(screen.getAllByRole("status")).toHaveLength(2);

    const results = await axe.run(container, { rules: { "color-contrast": { enabled: false } } });
    expect(results.violations).toEqual([]);
  });
});
