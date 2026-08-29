"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { createPost } from "@/app/actions";

const MAX_LEN = 1000;

type Feedback = { kind: "success" | "error"; message: string } | null;

export default function Composer() {
  const formRef = useRef<HTMLFormElement>(null);
  const submittingRef = useRef(false);
  const [value, setValue] = useState("");
  const [pending, setPending] = useState(false);
  const [feedback, setFeedback] = useState<Feedback>(null);
  const router = useRouter();

  const left = MAX_LEN - value.length;
  const canSubmit = !pending && value.trim().length > 0 && left >= 0;

  useEffect(() => {
    if (feedback?.kind !== "success") return;
    const t = setTimeout(() => setFeedback(null), 3000);
    return () => clearTimeout(t);
  }, [feedback]);

  async function action(formData: FormData) {
    // Guard sinkron: cegah submit ganda dari klik/Enter beruntun
    // sebelum state `pending` sempat ter-render.
    if (submittingRef.current) return;
    const content = String(formData.get("content") ?? "").trim();
    if (!content || content.length > MAX_LEN) return;

    submittingRef.current = true;
    setPending(true);
    setFeedback(null);
    try {
      await createPost(formData);
      setValue("");
      formRef.current?.reset();
      setFeedback({ kind: "success", message: "Ungkapanmu terkirim." });
      router.refresh();
    } catch {
      setFeedback({
        kind: "error",
        message: "Gagal mengirim. Coba lagi sebentar.",
      });
    } finally {
      submittingRef.current = false;
      setPending(false);
    }
  }

  return (
    <form
      ref={formRef}
      action={action}
      className="rounded-2xl border border-neutral-200 bg-white p-4 shadow-sm dark:border-neutral-800 dark:bg-neutral-900"
    >
      <textarea
        name="content"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        rows={3}
        maxLength={MAX_LEN}
        disabled={pending}
        placeholder="Apa yang ingin kamu ungkapkan?"
        onKeyDown={(e) => {
          if ((e.metaKey || e.ctrlKey) && e.key === "Enter" && canSubmit) {
            formRef.current?.requestSubmit();
          }
        }}
        className="w-full resize-none bg-transparent text-base outline-none placeholder:text-neutral-400 disabled:opacity-60"
      />
      <div className="mt-2 flex items-center justify-between">
        <span
          className={`text-xs ${left < 0 ? "text-red-600" : "text-neutral-400"}`}
        >
          {left}
        </span>
        <button
          type="submit"
          disabled={!canSubmit}
          className="rounded-full bg-neutral-900 px-5 py-2 text-sm font-medium text-white disabled:opacity-40 dark:bg-white dark:text-neutral-900"
        >
          {pending ? "Mengirim…" : "Kirim"}
        </button>
      </div>
      {feedback ? (
        <p
          role="status"
          aria-live="polite"
          className={`mt-2 text-xs ${
            feedback.kind === "error" ? "text-red-600" : "text-green-600"
          }`}
        >
          {feedback.message}
        </p>
      ) : null}
    </form>
  );
}
