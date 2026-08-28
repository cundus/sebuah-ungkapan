import { Suspense } from "react";
import LoginForm from "./LoginForm";

export default function LoginPage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-sm flex-col justify-center px-5">
      <h1 className="text-2xl font-bold tracking-tight">Sebuah Ungkapan</h1>
      <p className="mt-1 text-sm text-neutral-500">Masuk untuk melihat linimasamu.</p>
      <Suspense fallback={<div className="mt-6 h-40" />}>
        <LoginForm />
      </Suspense>
    </main>
  );
}
