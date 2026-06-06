import Link from "next/link";
import { redirect } from "next/navigation";
import { createBook } from "@/app/actions";
import { AppHeader } from "@/app/components/app-header";
import { BookForm } from "@/app/components/book-form";
import { createClient } from "@/utils/supabase/server";

export default async function NewBookPage() {
  const supabase = await createClient();
  const {
    data: { user }
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  return (
    <div className="app-shell">
      <AppHeader />
      <main className="page">
        <div className="page-header">
          <div>
            <p className="eyebrow">New entry</p>
            <h1>Add a book</h1>
          </div>
          <Link className="button button-secondary" href="/">
            Cancel
          </Link>
        </div>
        <BookForm action={createBook} submitLabel="Save book" />
      </main>
    </div>
  );
}
