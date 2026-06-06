import { CalendarDays, Edit3, Star, Trash2 } from "lucide-react";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { deleteBook } from "@/app/actions";
import { AppHeader } from "@/app/components/app-header";
import type { Book } from "@/lib/types";
import { createClient } from "@/utils/supabase/server";

function formatDate(value: string | null) {
  if (!value) return "No date";
  return new Intl.DateTimeFormat("en", {
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC"
  }).format(new Date(value));
}

export default async function BookDetailPage({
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

  const boundDelete = deleteBook.bind(null, book.id);

  return (
    <div className="app-shell">
      <AppHeader />
      <main className="page">
        <div className="page-header">
          <div>
            <p className="eyebrow">Book detail</p>
            <h1>{book.title}</h1>
          </div>
          <div className="topbar-actions">
            <Link className="button button-secondary" href={`/books/${book.id}/edit`}>
              <Edit3 size={16} aria-hidden="true" />
              Edit
            </Link>
            <form action={boundDelete}>
              <button className="button button-danger" type="submit">
                <Trash2 size={16} aria-hidden="true" />
                Delete
              </button>
            </form>
          </div>
        </div>

        <section className="detail">
          <dl className="detail-list">
            <div>
              <dt>Author</dt>
              <dd>{book.author}</dd>
            </div>
            <div>
              <dt>Status</dt>
              <dd className="status">{book.status === "dnf" ? "DNF" : "Finished"}</dd>
            </div>
            <div>
              <dt>Finish date</dt>
              <dd>
                <CalendarDays size={15} aria-hidden="true" /> {formatDate(book.finish_date)}
              </dd>
            </div>
            <div>
              <dt>Rating</dt>
              <dd>
                {book.rating ? (
                  <>
                    <Star size={15} aria-hidden="true" /> {book.rating}/5
                  </>
                ) : (
                  "No rating"
                )}
              </dd>
            </div>
          </dl>
        </section>
      </main>
    </div>
  );
}
