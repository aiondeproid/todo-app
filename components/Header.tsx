"use client";

import { Button } from "@/components/ui/Button";

type HeaderProps = {
  email: string;
  onSignOut: () => Promise<void>;
};

export function Header({ email, onSignOut }: HeaderProps) {
  return (
    <header className="flex items-center justify-between border-b border-slate-200 bg-white px-6 py-4">
      <div>
        <h1 className="text-xl font-bold text-slate-900">TODOアプリ</h1>
        <p className="text-sm text-slate-500">{email}</p>
      </div>
      <Button variant="secondary" onClick={onSignOut}>
        ログアウト
      </Button>
    </header>
  );
}
