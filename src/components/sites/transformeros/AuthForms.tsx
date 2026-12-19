"use client";

import Link from "next/link";
import { useState, type FormEvent, type ReactNode } from "react";

// Matches the source's enable rule: "abc@x" stays disabled, "abc@x.co" enables.
const isEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim());

// This clone has no TransformerOS backend: submitting never sends credentials anywhere.
const NOT_CONNECTED = "This is a local clone of the interface. It is not connected to a TransformerOS account service, so nothing was sent.";

function Card({ eyebrow, title, lede, onSubmit, children }: { eyebrow: string; title: string; lede: string; onSubmit: () => void; children: ReactNode }) {
  const submit = (e: FormEvent) => {
    e.preventDefault();
    onSubmit();
  };
  return (
    <form className="bp-card" noValidate onSubmit={submit}>
      <div className="bp-card-head">
        <span className="bp-eyebrow">{eyebrow}</span>
        <h2>{title}</h2>
        <p>{lede}</p>
      </div>
      {children}
    </form>
  );
}

export function LoginForm() {
  const [user, setUser] = useState("");
  const [password, setPassword] = useState("");
  const [sent, setSent] = useState(false);
  return (
    <Card eyebrow="Sign in" title="Welcome back." lede="Your designs, revisions and reports are where you left them." onSubmit={() => setSent(true)}>
      {sent && <div className="bp-notice" role="status">{NOT_CONNECTED}</div>}
      <label className="bp-field">
        <span>Username or work email</span>
        <input type="text" autoComplete="username" placeholder="name@company.com" autoFocus value={user} onChange={(e) => setUser(e.target.value)} />
      </label>
      <label className="bp-field">
        <span>Password</span>
        <input type="password" autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} />
      </label>
      <div className="bp-row">
        <label className="bp-remember" title="This browser stays signed in for 30 days">
          <input type="checkbox" defaultChecked /> <span>Stay signed in</span>
        </label>
        <Link href="/forgot-password">Forgot password</Link>
      </div>
      <button type="submit" className="bp-primary" disabled={!user.trim() || !password}>
        Sign in
      </button>
      <p className="bp-switch">
        New to TransformerOS? <Link href="/register">Create an account</Link>
      </p>
    </Card>
  );
}

function EmailForm({ eyebrow, title, lede, label, action, switchText, switchLink, switchHref }: { eyebrow: string; title: string; lede: string; label: string; action: string; switchText: string; switchLink: string; switchHref: string }) {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  return (
    <Card eyebrow={eyebrow} title={title} lede={lede} onSubmit={() => setSent(true)}>
      {sent && <div className="bp-notice" role="status">{NOT_CONNECTED}</div>}
      <label className="bp-field">
        <span>{label}</span>
        <input type="email" autoComplete="email" placeholder="name@company.com" autoFocus value={email} onChange={(e) => setEmail(e.target.value)} />
      </label>
      <button type="submit" className="bp-primary" disabled={!isEmail(email)}>
        {action}
      </button>
      <p className="bp-switch">
        {switchText} <Link href={switchHref}>{switchLink}</Link>
      </p>
    </Card>
  );
}

export function ResetForm() {
  return (
    <EmailForm
      eyebrow="Forgot password"
      title="Reset your password."
      lede="Enter the email you sign in with. We will email you a link to choose a new password."
      label="Work email"
      action="Email me a reset link"
      switchText="Remembered it?"
      switchLink="Back to sign in"
      switchHref="/login"
    />
  );
}

export function RegisterForm() {
  return (
    <EmailForm
      eyebrow="Step 1 of 3 · Work email"
      title="Start with your email."
      lede="It becomes your sign-in id. We will send a 6-digit code to confirm it is yours before you set anything else up."
      label="Work email"
      action="Send verification code"
      switchText="Already have an account?"
      switchLink="Sign in"
      switchHref="/login"
    />
  );
}
