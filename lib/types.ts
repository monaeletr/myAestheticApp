export type BookStatus = "finished" | "dnf";

export type Book = {
  id: string;
  user_id: string;
  title: string;
  author: string;
  status: BookStatus;
  finish_date: string | null;
  rating: number | null;
  created_at: string;
  updated_at: string;
};
