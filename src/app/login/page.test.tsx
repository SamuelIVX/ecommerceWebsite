/**
 * Regression tests for LoginPage LoginState handling (no switch fall-through).
 */
import { beforeEach, describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { LoginState } from "@wix/sdk";
import LoginPage from "./page";
import { useWixClient } from "@/hooks/useWixClient";

const push = vi.fn();

vi.mock("next/navigation", () => ({
  useRouter: () => ({ push }),
}));

vi.mock("@/hooks/useWixClient", () => ({
  useWixClient: vi.fn(),
}));

const login = vi.fn();

describe("LoginPage loginState handling", () => {
  beforeEach(() => {
    push.mockClear();
    login.mockReset();
    vi.mocked(useWixClient).mockReturnValue({
      auth: {
        loggedIn: () => false,
        login,
        register: vi.fn(),
        sendPasswordResetEmail: vi.fn(),
        processVerification: vi.fn(),
        getMemberTokensForDirectLogin: vi.fn(),
        setTokens: vi.fn(),
      },
    } as never);
  });

  it("stays in Login mode and does not show pending approval on FAILURE", async () => {
    login.mockResolvedValue({
      loginState: LoginState.FAILURE,
      errorCode: "invalidPassword",
    });

    render(<LoginPage />);
    fireEvent.click(screen.getByRole("button", { name: "Log in" }));

    await waitFor(() => {
      expect(screen.getByText("Invalid email or password")).toBeInTheDocument();
    });
    expect(screen.getByRole("heading", { name: "Log in" })).toBeInTheDocument();
    expect(
      screen.queryByRole("heading", { name: "Verify Your Email" })
    ).not.toBeInTheDocument();
    expect(
      screen.queryByText("Your account is pending approval...")
    ).not.toBeInTheDocument();
  });

  it("switches to email verification without pending approval on EMAIL_VERIFICATION_REQUIRED", async () => {
    login.mockResolvedValue({
      loginState: LoginState.EMAIL_VERIFICATION_REQUIRED,
    });

    render(<LoginPage />);
    fireEvent.click(screen.getByRole("button", { name: "Log in" }));

    await waitFor(() => {
      expect(
        screen.getByRole("heading", { name: "Verify Your Email" })
      ).toBeInTheDocument();
    });
    expect(
      screen.queryByText("Your account is pending approval...")
    ).not.toBeInTheDocument();
  });

  it("shows pending approval message on OWNER_APPROVAL_REQUIRED", async () => {
    login.mockResolvedValue({
      loginState: LoginState.OWNER_APPROVAL_REQUIRED,
    });

    render(<LoginPage />);
    fireEvent.click(screen.getByRole("button", { name: "Log in" }));

    await waitFor(() => {
      expect(
        screen.getByText("Your account is pending approval...")
      ).toBeInTheDocument();
    });
    expect(screen.getByRole("heading", { name: "Log in" })).toBeInTheDocument();
  });
});
