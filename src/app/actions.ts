"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { isOwner } from "@/lib/auth";

const MAX_LEN = 1000;

function clean(input: FormDataEntryValue | null): string {
  return String(input ?? "").trim();
}

async function requireOwner(): Promise<void> {
  if (!(await isOwner())) {
    throw new Error("Perlu login untuk melakukan ini.");
  }
}

/** Menulis terbuka untuk siapa saja — tidak perlu login. */
export async function createPost(formData: FormData): Promise<void> {
  const content = clean(formData.get("content"));
  if (!content) return;
  await prisma.post.create({
    data: { content: content.slice(0, MAX_LEN) },
  });
  revalidatePath("/");
}

/** Menyunting hanya untuk pemilik. */
export async function updatePost(formData: FormData): Promise<void> {
  await requireOwner();
  const id = clean(formData.get("id"));
  const content = clean(formData.get("content"));
  if (!id || !content) return;
  await prisma.post.update({
    where: { id },
    data: { content: content.slice(0, MAX_LEN) },
  });
  revalidatePath("/");
}

/** Menghapus hanya untuk pemilik. */
export async function deletePost(formData: FormData): Promise<void> {
  await requireOwner();
  const id = clean(formData.get("id"));
  if (!id) return;
  await prisma.post.delete({ where: { id } });
  revalidatePath("/");
}
