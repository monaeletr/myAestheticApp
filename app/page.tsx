import { CalendarDays, Plus, Star } from "lucide-react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { AppHeader } from "@/app/components/app-header";
import type { Book } from "@/lib/types";
import { createClient } from "@/utils/supabase/server";

function formatDate(value: string | null) {
  if (!value) return "No date";
  return new Intl.DateTimeFormat("en", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC"
  }).format(new Date(value));
}

function ratingLabel(rating: number | null) {
  if (!rating) return null;
  return `${rating}/5`;
}

export default async function TimelinePage() {
  const supabase = await createClient();
  const {
    data: { user }
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  const { data: books } = await supabase
    .from("books")
    .select("*")
    .order("finish_date", { ascending: false, nullsFirst: false })
    .order("created_at", { ascending: false })
    .returns<Book[]>();

  return (
    <div className="app-shell">
      <AppHeader />

      <main className="page">
        <div className="page-header">
          <div>
            <p className="eyebrow">Timeline</p>
            <h1>Your reminiscient timeline</h1>
          </div>
          <Link className="button button-primary" href="/books/new">
            <Plus size={16} aria-hidden="true" />
            Add book
          </Link>
        </div>

        {!books?.length ? (
          <section className="empty-state">
            <div>
              <p className="eyebrow">Nothing shelved yet</p>
              <h2>Start with the last book you finished.</h2>
            </div>
            <p>
              Build the timeline one book at a time. Add the title, author, status, finish date,
              and optional rating; the deeper taste capture comes later.
            </p>
            <Link className="button button-primary" href="/books/new">
              <Plus size={16} aria-hidden="true" />
              Add your first book
            </Link>
          </section>
        ) : (
          <section className="timeline" aria-label="Books sorted by finish date">
            {books.map((book) => (
              <Link className="book-row" href={`/books/${book.id}`} key={book.id}>
                <div>
                  <h2 className="book-title">{book.title}</h2>
                  <div className="book-meta">
                    <span>{book.author}</span>
                    <span aria-hidden="true">/</span>
                    <span className="status">{book.status === "dnf" ? "DNF" : "Finished"}</span>
                    <span aria-hidden="true">/</span>
                    <span>
                      <CalendarDays size={14} aria-hidden="true" /> {formatDate(book.finish_date)}
                    </span>
                  </div>
                </div>
                {ratingLabel(book.rating) && (
                  <span className="book-meta">
                    <Star size={15} aria-hidden="true" />
                    {ratingLabel(book.rating)}
                  </span>
                )}
              </Link>
            ))}
          </section>
        )}
      </main>
    </div>
  );
}
