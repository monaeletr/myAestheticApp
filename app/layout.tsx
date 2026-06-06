import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Reading Shelf",
  description: "A private timeline for books you have read."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
