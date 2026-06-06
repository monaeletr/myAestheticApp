import { BookOpen, LogOut, Plus } from "lucide-react";
import Link from "next/link";
import { signOut } from "@/app/auth/actions";

export function AppHeader() {
  return (
    <header className="topbar">
      <Link href="/" className="brand" aria-label="Reading Shelf timeline">
        <span className="brand-title">
          <BookOpen size={18} aria-hidden="true" /> Reading Shelf
        </span>
        <span className="brand-subtitle">Private archive</span>
      </Link>

      <div className="topbar-actions">
        <Link className="button button-primary" href="/books/new">
          <Plus size={16} aria-hidden="true" />
          Add book
        </Link>
        <form action={signOut}>
          <button className="icon-button" type="submit" title="Sign out" aria-label="Sign out">
            <LogOut size={17} aria-hidden="true" />
          </button>
        </form>
      </div>
    </header>
  );
}
