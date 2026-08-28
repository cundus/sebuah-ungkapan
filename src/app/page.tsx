import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { isOwner } from "@/lib/auth";
import { siteConfig, siteUrl } from "@/lib/site";
import Composer from "@/components/Composer";
import PostItem from "@/components/PostItem";
import { logout } from "./login/actions";

export const dynamic = "force-dynamic";

export default async function TimelinePage() {
  const [posts, owner] = await Promise.all([
    prisma.post.findMany({ orderBy: { createdAt: "desc" }, take: 200 }),
    isOwner(),
  ]);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Blog",
    "@id": `${siteUrl}/#blog`,
    name: siteConfig.name,
    description: siteConfig.description,
    url: siteUrl,
    inLanguage: siteConfig.language,
    author: {
      "@type": "Person",
      name: siteConfig.author,
      url: siteUrl,
    },
    blogPost: posts.slice(0, 20).map((post) => ({
      "@type": "BlogPosting",
      "@id": `${siteUrl}/#p-${post.id}`,
      url: `${siteUrl}/#p-${post.id}`,
      headline:
        post.content.replace(/\s+/g, " ").trim().slice(0, 110) || "Ungkapan",
      articleBody: post.content,
      datePublished: post.createdAt.toISOString(),
      dateModified: post.updatedAt.toISOString(),
      author: { "@type": "Person", name: siteConfig.author },
    })),
  };

  return (
    <main className="mx-auto max-w-xl px-4 pb-24 pt-6">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <header className="mb-5 flex items-baseline justify-between">
        <h1 className="text-xl font-bold tracking-tight">Sebuah Ungkapan</h1>
        {owner ? (
          <form action={logout}>
            <button className="text-xs text-neutral-400 hover:text-neutral-600">
              Keluar
            </button>
          </form>
        ) : (
          <Link
            href="/login"
            className="text-xs text-neutral-400 hover:text-neutral-600"
          >
            Masuk
          </Link>
        )}
      </header>

      <p className="sr-only">{siteConfig.description}</p>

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
              htmlId={`p-${post.id}`}
              isOwner={owner}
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
