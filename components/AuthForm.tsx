"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";

type AuthFormProps = {
  onSignIn: (email: string, password: string) => Promise<string | null>;
  onSignUp: (email: string, password: string) => Promise<string | null>;
};

export function AuthForm({ onSignIn, onSignUp }: AuthFormProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSignIn() {
    setLoading(true);
    setMessage(null);
    const error = await onSignIn(email, password);
    setMessage(error);
    setLoading(false);
  }

  async function handleSignUp() {
    setLoading(true);
    setMessage(null);
    const error = await onSignUp(email, password);
    setMessage(error ?? "登録しました。メールを確認してログインしてください。");
    setLoading(false);
  }

  return (
    <div className="mx-auto w-full max-w-md rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
      <h1 className="text-2xl font-bold text-slate-900">TODOアプリ</h1>
      <p className="mt-2 text-sm text-slate-600">
        ログインして TODO を管理しましょう。
      </p>

      <div className="mt-6 space-y-4">
        <Input
          label="メールアドレス"
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          autoComplete="email"
        />
        <Input
          label="パスワード"
          type="password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          autoComplete="current-password"
        />
      </div>

      {message ? <p className="mt-4 text-sm text-rose-600">{message}</p> : null}

      <div className="mt-6 flex gap-3">
        <Button onClick={handleSignIn} disabled={loading || !email || !password}>
          ログイン
        </Button>
        <Button
          variant="secondary"
          onClick={handleSignUp}
          disabled={loading || !email || !password}
        >
          新規登録
        </Button>
      </div>
    </div>
  );
}
