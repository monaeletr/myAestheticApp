"use client";

import { useActionState } from "react";
import { BookOpen } from "lucide-react";
import { signIn, signUp } from "./actions";

const initialState = { message: "" };

export function AuthForm() {
  const [signInState, signInAction, signInPending] = useActionState(signIn, initialState);
  const [signUpState, signUpAction, signUpPending] = useActionState(signUp, initialState);

  return (
    <main className="page auth-card">
      <div className="brand" style={{ marginBottom: 24 }}>
        <BookOpen size={30} aria-hidden="true" />
        <h1>Reading Shelf</h1>
        <p className="muted">Sign in to your private timeline.</p>
      </div>

      <form className="form">
        <div className="field">
          <label htmlFor="email">Email</label>
          <input id="email" name="email" type="email" autoComplete="email" required />
        </div>

        <div className="field">
          <label htmlFor="password">Password</label>
          <input
            id="password"
            name="password"
            type="password"
            autoComplete="current-password"
            minLength={6}
            required
          />
        </div>

        {(signInState.message || signUpState.message) && (
          <p className="error">{signInState.message || signUpState.message}</p>
        )}

        <div className="form-actions">
          <button
            className="button button-primary"
            formAction={signInAction}
            disabled={signInPending || signUpPending}
          >
            Sign in
          </button>
          <button
            className="button button-secondary"
            formAction={signUpAction}
            disabled={signInPending || signUpPending}
          >
            Create account
          </button>
        </div>
      </form>
    </main>
  );
}
