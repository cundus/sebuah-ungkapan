"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { deletePost, updatePost } from "@/app/actions";

type Post = {
  id: string;
  content: string;
  createdAt: string;
  updatedAt: string;
};

function formatTime(iso: string): string {
  const d = new Date(iso);
  return d.toLocaleString("id-ID", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export default function PostItem({
  post,
  isOwner,
  htmlId,
}: {
  post: Post;
  isOwner: boolean;
  htmlId?: string;
}) {
  const router = useRouter();
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(post.content);
  const [busy, setBusy] = useState(false);

  const edited = post.updatedAt !== post.createdAt;

  async function save(formData: FormData) {
    setBusy(true);
    try {
      await updatePost(formData);
      setEditing(false);
      router.refresh();
    } finally {
      setBusy(false);
    }
  }

  async function remove(formData: FormData) {
    if (!confirm("Hapus ungkapan ini?")) return;
    setBusy(true);
    try {
      await deletePost(formData);
      router.refresh();
    } finally {
      setBusy(false);
    }
  }

  return (
    <article
      id={htmlId}
      className="rounded-2xl border border-neutral-200 bg-white p-4 dark:border-neutral-800 dark:bg-neutral-900"
    >
      {editing ? (
        <form action={save}>
          <input type="hidden" name="id" value={post.id} />
          <textarea
            name="content"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            rows={4}
            maxLength={1000}
            className="w-full resize-none rounded-lg border border-neutral-300 bg-transparent p-2 text-base outline-none focus:border-neutral-900 dark:border-neutral-700 dark:focus:border-neutral-200"
          />
          <div className="mt-2 flex gap-2">
            <button
              type="submit"
              disabled={busy || draft.trim().length === 0}
              className="rounded-full bg-neutral-900 px-4 py-1.5 text-sm font-medium text-white disabled:opacity-40 dark:bg-white dark:text-neutral-900"
            >
              Simpan
            </button>
            <button
              type="button"
              onClick={() => {
                setDraft(post.content);
                setEditing(false);
              }}
              className="rounded-full px-4 py-1.5 text-sm text-neutral-500"
            >
              Batal
            </button>
          </div>
        </form>
      ) : (
        <>
          <p className="whitespace-pre-wrap break-words text-base leading-relaxed">
            {post.content}
          </p>
          <div className="mt-3 flex items-center gap-3 text-xs text-neutral-400">
            <time dateTime={post.createdAt}>{formatTime(post.createdAt)}</time>
            {edited ? <span>· disunting</span> : null}
            {isOwner ? (
              <>
                <span className="flex-1" />
                <button
                  onClick={() => setEditing(true)}
                  className="hover:text-neutral-700 dark:hover:text-neutral-200"
                >
                  Sunting
                </button>
                <form action={remove}>
                  <input type="hidden" name="id" value={post.id} />
                  <button
                    type="submit"
                    disabled={busy}
                    className="text-red-500 hover:text-red-700 disabled:opacity-40"
                  >
                    Hapus
                  </button>
                </form>
              </>
            ) : null}
          </div>
        </>
      )}
    </article>
  );
}
