"use client";

import { useActionState } from "react";
import { Save } from "lucide-react";
import type { Book } from "@/lib/types";

type Action = (
  state: { message?: string },
  formData: FormData
) => Promise<{ message?: string }>;

type BookFormProps = {
  action: Action;
  book?: Book;
  submitLabel: string;
};

export function BookForm({ action, book, submitLabel }: BookFormProps) {
  const [state, formAction, pending] = useActionState(action, { message: "" });

  return (
    <form className="form" action={formAction}>
      <div className="field-grid">
        <div className="field field-full">
          <label htmlFor="title">Title</label>
          <input id="title" name="title" defaultValue={book?.title} required />
        </div>

        <div className="field">
          <label htmlFor="author">Author</label>
          <input id="author" name="author" defaultValue={book?.author} required />
        </div>

        <div className="field">
          <label htmlFor="status">Status</label>
          <select id="status" name="status" defaultValue={book?.status ?? "finished"}>
            <option value="finished">Finished</option>
            <option value="dnf">Did not finish</option>
          </select>
        </div>

        <div className="field">
          <label htmlFor="finish_date">Finish date</label>
          <input
            id="finish_date"
            name="finish_date"
            type="date"
            defaultValue={book?.finish_date ?? ""}
          />
        </div>

        <div className="field">
          <label htmlFor="rating">Rating</label>
          <select id="rating" name="rating" defaultValue={book?.rating ?? ""}>
            <option value="">No rating</option>
            <option value="1">1</option>
            <option value="2">2</option>
            <option value="3">3</option>
            <option value="4">4</option>
            <option value="5">5</option>
          </select>
        </div>
      </div>

      {state.message && <p className="error">{state.message}</p>}

      <div className="form-actions">
        <button className="button button-primary" type="submit" disabled={pending}>
          <Save size={16} aria-hidden="true" />
          {submitLabel}
        </button>
      </div>
    </form>
  );
}
