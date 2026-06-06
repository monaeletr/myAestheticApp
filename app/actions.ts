"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/utils/supabase/server";
import type { BookStatus } from "@/lib/types";

type BookState = {
  message?: string;
};

function readBookForm(formData: FormData) {
  const title = String(formData.get("title") ?? "").trim();
  const author = String(formData.get("author") ?? "").trim();
  const status = String(formData.get("status") ?? "finished") as BookStatus;
  const finishDate = String(formData.get("finish_date") ?? "");
  const ratingValue = String(formData.get("rating") ?? "");

  return {
    title,
    author,
    status,
    finish_date: finishDate || null,
    rating: ratingValue ? Number(ratingValue) : null
  };
}

async function getUserId() {
  const supabase = await createClient();
  const {
    data: { user }
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  return { supabase, userId: user.id };
}

export async function createBook(_: BookState, formData: FormData): Promise<BookState> {
  const { supabase, userId } = await getUserId();
  const book = readBookForm(formData);

  if (!book.title || !book.author) {
    return { message: "Title and author are required." };
  }

  const { error } = await supabase.from("books").insert({ ...book, user_id: userId });

  if (error) {
    return { message: error.message };
  }

  revalidatePath("/");
  redirect("/");
}

export async function updateBook(
  id: string,
  _: BookState,
  formData: FormData
): Promise<BookState> {
  const { supabase } = await getUserId();
  const book = readBookForm(formData);

  if (!book.title || !book.author) {
    return { message: "Title and author are required." };
  }

  const { error } = await supabase.from("books").update(book).eq("id", id);

  if (error) {
    return { message: error.message };
  }

  revalidatePath("/");
  revalidatePath(`/books/${id}`);
  redirect(`/books/${id}`);
}

export async function deleteBook(id: string) {
  const { supabase } = await getUserId();
  await supabase.from("books").delete().eq("id", id);
  revalidatePath("/");
  redirect("/");
}
