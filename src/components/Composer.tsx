"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { createPost } from "@/app/actions";

const MAX_LEN = 1000;

export default function Composer() {
  const formRef = useRef<HTMLFormElement>(null);
  const [value, setValue] = useState("");
  const [pending, setPending] = useState(false);
  const router = useRouter();

  const left = MAX_LEN - value.length;

  async function action(formData: FormData) {
    setPending(true);
    try {
      await createPost(formData);
      setValue("");
      formRef.current?.reset();
      router.refresh();
    } finally {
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
        placeholder="Apa yang ingin kamu ungkapkan?"
        onKeyDown={(e) => {
          if ((e.metaKey || e.ctrlKey) && e.key === "Enter") {
            formRef.current?.requestSubmit();
          }
        }}
        className="w-full resize-none bg-transparent text-base outline-none placeholder:text-neutral-400"
      />
      <div className="mt-2 flex items-center justify-between">
        <span
          className={`text-xs ${left < 0 ? "text-red-600" : "text-neutral-400"}`}
        >
          {left}
        </span>
        <button
          type="submit"
          disabled={pending || value.trim().length === 0 || left < 0}
          className="rounded-full bg-neutral-900 px-5 py-2 text-sm font-medium text-white disabled:opacity-40 dark:bg-white dark:text-neutral-900"
        >
          {pending ? "Mengirim…" : "Kirim"}
        </button>
      </div>
    </form>
  );
}
