import { prisma } from "@/lib/prisma";
import Composer from "@/components/Composer";
import PostItem from "@/components/PostItem";
import { logout } from "./login/actions";

export const dynamic = "force-dynamic";

export default async function TimelinePage() {
  const posts = await prisma.post.findMany({
    orderBy: { createdAt: "desc" },
    take: 200,
  });

  return (
    <main className="mx-auto max-w-xl px-4 pb-24 pt-6">
      <header className="mb-5 flex items-baseline justify-between">
        <h1 className="text-xl font-bold tracking-tight">Sebuah Ungkapan</h1>
        <form action={logout}>
          <button className="text-xs text-neutral-400 hover:text-neutral-600">
            Keluar
          </button>
        </form>
      </header>

      <Composer />

      <section className="mt-6 space-y-3">
        {posts.length === 0 ? (
          <p className="py-16 text-center text-sm text-neutral-400">
            Belum ada apa-apa. Tulis sesuatu di atas.
          </p>
        ) : (
          posts.map((post) => (
            <PostItem
              key={post.id}
              post={{
                id: post.id,
                content: post.content,
                createdAt: post.createdAt.toISOString(),
                updatedAt: post.updatedAt.toISOString(),
              }}
            />
          ))
        )}
      </section>
    </main>
  );
}
