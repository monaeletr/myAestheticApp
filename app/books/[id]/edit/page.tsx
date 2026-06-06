import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { updateBook } from "@/app/actions";
import { AppHeader } from "@/app/components/app-header";
import { BookForm } from "@/app/components/book-form";
import type { Book } from "@/lib/types";
import { createClient } from "@/utils/supabase/server";

export default async function EditBookPage({
  params
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const supabase = await createClient();
  const {
    data: { user }
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  const { data: book } = await supabase
    .from("books")
    .select("*")
    .eq("id", id)
    .single<Book>();

  if (!book) {
    notFound();
  }

  const boundUpdate = updateBook.bind(null, book.id);

  return (
    <div className="app-shell">
      <AppHeader />
      <main className="page">
        <div className="page-header">
          <div>
            <p className="eyebrow">Edit entry</p>
            <h1>{book.title}</h1>
          </div>
          <Link className="button button-secondary" href={`/books/${book.id}`}>
            Cancel
          </Link>
        </div>
        <BookForm action={boundUpdate} book={book} submitLabel="Save changes" />
      </main>
    </div>
  );
}
