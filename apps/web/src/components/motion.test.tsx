import { render, screen, waitFor } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { MotionProvider, Reveal } from "./motion";

describe("Reveal", () => {
  it("renders its children, before and after the animation engine loads", async () => {
    render(
      <MotionProvider>
        <Reveal>
          <p>Hello</p>
        </Reveal>
      </MotionProvider>,
    );

    // Content is in the page right away, so it works before the engine loads
    // and for search engines and no-JS visitors.
    expect(screen.getByText("Hello")).toBeInTheDocument();

    // Let the lazy engine finish loading so it cannot resolve after the test.
    await waitFor(() => expect(screen.getByText("Hello")).toBeInTheDocument());
    await new Promise((resolve) => setTimeout(resolve, 50));
  });
});
