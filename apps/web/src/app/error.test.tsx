import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import ErrorPage from "./error";

describe("ErrorPage", () => {
  it("lets you try again and logs the error", () => {
    const reset = vi.fn();
    const error = new Error("boom");
    const log = vi.spyOn(console, "error").mockImplementation(() => {});
    render(<ErrorPage error={error} reset={reset} />);

    expect(screen.getByRole("heading", { name: /something went wrong/i })).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /try again/i }));

    expect(reset).toHaveBeenCalledTimes(1);
    expect(log).toHaveBeenCalledWith(error);
    log.mockRestore();
  });
});
