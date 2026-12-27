import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Muhammad Ariel Dien — Portofolio",
  description:
    "Portofolio Muhammad Ariel Dien — Mahasiswa Teknik Informatika Universitas Paramadina, Web, Mobile & UI/UX Developer.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body className="bg-paper font-sans text-navy antialiased">
        {children}
      </body>
    </html>
  );
}
