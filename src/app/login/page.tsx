"use client";

/**
 * Member auth page — login, register, password reset, and email verification
 * against Wix Managed Auth. On success, stores `refreshToken` via js-cookie
 * (shared cookie name, `src/lib/authCookies.ts`) and redirects home. SECURITY:
 * handles passwords and session tokens — do not log credentials or tokens.
 */
import { useWixClient } from "@/hooks/useWixClient";
import { LoginState } from "@wix/sdk";
import { useEffect, useState } from "react";
import Cookies from "js-cookie";
import { useRouter } from "next/navigation";
import { REFRESH_TOKEN_COOKIE } from "@/lib/authCookies";

enum MODE {
  LOGIN = "LOGIN",
  REGISTER = "REGISTER",
  RESET_PASSWORD = "RESET_PASSWORD",
  EMAIL_VERIFICATION = "EMAIL_VERIFICATION",
}

/**
 * Multi-mode auth form driven by Wix `LoginState` responses.
 * SECURITY: submits passwords and stores refresh tokens — never log either.
 * Auth failures are shown via on-page `error` state (not rethrown).
 * @returns The login/register UI, or redirects when already logged in.
 * @example
 * // Route: /login — switch MODE via links between login/register/reset
 * <LoginPage />
 */
const LoginPage = () => {
  const wixClient = useWixClient();
  const router = useRouter();

  const isLoggedIn = wixClient.auth.loggedIn();

  useEffect(() => {
    if (isLoggedIn) {
      router.push("/");
    }
  }, [isLoggedIn, router]);

  const [mode, setMode] = useState(MODE.LOGIN);
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [emailCode, setEmailCode] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const formTitle =
    mode === MODE.LOGIN
      ? "Log in"
      : mode === MODE.REGISTER
      ? "Register"
      : mode === MODE.RESET_PASSWORD
      ? "Reset Your Password"
      : "Verify Your Email";
  const buttonTitle =
    mode === MODE.LOGIN
      ? "Log in"
      : mode === MODE.REGISTER
      ? "Register"
      : mode === MODE.RESET_PASSWORD
      ? "Reset"
      : "Verify";

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");

    try {
      let response;

      switch (mode) {
        case MODE.LOGIN:
          response = await wixClient.auth.login({
            email,
            password,
          });
          break;
        case MODE.REGISTER:
          response = await wixClient.auth.register({
            email,
            password,
            profile: { nickname: username },
          });
          break;
        case MODE.RESET_PASSWORD:
          response = await wixClient.auth.sendPasswordResetEmail(
            email,
            window.location.href
          );
          setMessage("Password reset email sent. Please check your email.");
          break;
        case MODE.EMAIL_VERIFICATION:
          response = await wixClient.auth.processVerification({
            verificationCode: emailCode,
          });
          break;
        default:
          break;
      }
      switch (response?.loginState) {
        case LoginState.SUCCESS: {
          setMessage("Successful! You are being redirected.");
          const tokens = await wixClient.auth.getMemberTokensForDirectLogin(
            response.data.sessionToken!
          );
          Cookies.set(REFRESH_TOKEN_COOKIE, JSON.stringify(tokens.refreshToken), {
            expires: 2,
          });
          wixClient.auth.setTokens(tokens);
          router.push("/");
          break;
        }
        case LoginState.FAILURE:
          if (
            response.errorCode === "invalidEmail" ||
            response.errorCode === "invalidPassword"
          ) {
            setError("Invalid email or password");
          } else if (response.errorCode === "emailAlreadyExists") {
            setError("Email already exists!");
          } else if (response.errorCode === "resetPassword") {
            setError("You need to reset your password!");
          } else {
            setError("Something went wrong...");
          }
          break;
        case LoginState.EMAIL_VERIFICATION_REQUIRED:
          setMode(MODE.EMAIL_VERIFICATION);
          break;
        case LoginState.OWNER_APPROVAL_REQUIRED:
          setMessage("Your account is pending approval...");
          break;

        default:
          break;
      }
    } catch {
      setError("Something went wrong");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100svh-64px)] bg-surface px-6 py-16 flex items-center justify-center">
      <form
        className="w-full max-w-md bg-canvas border border-border rounded-2xl p-8 md:p-10 flex flex-col gap-6"
        onSubmit={handleSubmit}
      >
        <div className="flex flex-col gap-1.5">
          <div className="flex items-center gap-2 text-xs font-mono text-ink-muted">
            <span className="w-1.5 h-1.5 rounded-full bg-accent" aria-hidden="true" />
            <span>Horizon account</span>
          </div>
          <h1 className="text-2xl font-medium tracking-tight text-ink">
            {formTitle}
          </h1>
        </div>

        {mode === MODE.REGISTER && (
          <div className="flex flex-col gap-1.5">
            <label htmlFor="auth-username" className="text-xs font-medium text-ink-secondary">
              Username
            </label>
            <input
              id="auth-username"
              type="text"
              name="username"
              placeholder="johndoe"
              className="h-11 px-3 rounded-lg bg-surface border border-border text-sm text-ink placeholder:text-ink-muted focus:border-accent focus:bg-canvas outline-none transition-colors duration-200"
              onChange={(e) => setUsername(e.target.value)}
            />
          </div>
        )}

        {mode !== MODE.EMAIL_VERIFICATION ? (
          <div className="flex flex-col gap-1.5">
            <label htmlFor="auth-email" className="text-xs font-medium text-ink-secondary">
              Email
            </label>
            <input
              id="auth-email"
              type="email"
              name="email"
              placeholder="you@example.com"
              className="h-11 px-3 rounded-lg bg-surface border border-border text-sm text-ink placeholder:text-ink-muted focus:border-accent focus:bg-canvas outline-none transition-colors duration-200"
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
        ) : (
          <div className="flex flex-col gap-1.5">
            <label htmlFor="auth-code" className="text-xs font-medium text-ink-secondary">
              Verification code
            </label>
            <input
              id="auth-code"
              type="text"
              name="emailCode"
              placeholder="Enter code"
              className="h-11 px-3 rounded-lg bg-surface border border-border text-sm text-ink placeholder:text-ink-muted focus:border-accent focus:bg-canvas outline-none font-mono transition-colors duration-200"
              onChange={(e) => setEmailCode(e.target.value)}
            />
          </div>
        )}

        {(mode === MODE.LOGIN || mode === MODE.REGISTER) && (
          <div className="flex flex-col gap-1.5">
            <label htmlFor="auth-password" className="text-xs font-medium text-ink-secondary">
              Password
            </label>
            <input
              id="auth-password"
              type="password"
              name="password"
              placeholder="Enter your password"
              className="h-11 px-3 rounded-lg bg-surface border border-border text-sm text-ink placeholder:text-ink-muted focus:border-accent focus:bg-canvas outline-none transition-colors duration-200"
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
        )}

        {mode === MODE.LOGIN && (
          <button
            type="button"
            className="text-xs text-ink-secondary hover:text-accent underline underline-offset-4 w-max cursor-pointer transition-colors duration-200"
            onClick={() => setMode(MODE.RESET_PASSWORD)}
          >
            Forgot password
          </button>
        )}

        <button
          type="submit"
          className="h-11 rounded-lg bg-accent text-white text-sm font-medium hover:bg-accent-hover transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
          disabled={isLoading}
        >
          {isLoading ? "Loading..." : buttonTitle}
        </button>

        {error && (
          <div role="alert" className="text-xs text-danger">
            {error}
          </div>
        )}
        {message && <div className="text-xs text-accent">{message}</div>}

        <div className="pt-2 border-t border-border text-xs text-ink-secondary">
          {mode === MODE.LOGIN && (
            <button
              type="button"
              className="hover:text-accent underline underline-offset-4 cursor-pointer transition-colors duration-200"
              onClick={() => setMode(MODE.REGISTER)}
            >
              {"Don't"} have an account? Register
            </button>
          )}
          {mode === MODE.REGISTER && (
            <button
              type="button"
              className="hover:text-accent underline underline-offset-4 cursor-pointer transition-colors duration-200"
              onClick={() => setMode(MODE.LOGIN)}
            >
              Already have an account? Log in
            </button>
          )}
          {mode === MODE.RESET_PASSWORD && (
            <button
              type="button"
              className="hover:text-accent underline underline-offset-4 cursor-pointer transition-colors duration-200"
              onClick={() => setMode(MODE.LOGIN)}
            >
              Back to log in
            </button>
          )}
        </div>
      </form>
    </div>
  );
};

export default LoginPage;
