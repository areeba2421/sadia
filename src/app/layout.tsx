import "./globals.css";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "My Next.js Project",
  description: "Simple project with layout and Tailwind CSS",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <header className="bg-blue-600 text-white p-4 flex justify-between">
          <h1 className="font-bold">My Website</h1>
          <nav className="space-x-4">
            <Link href="/">Home</Link>
            <Link href="/about">About</Link>
            <Link href="/contact">Contact</Link>
          </nav>
        </header>

        <main className="p-6">{children}</main>

        <footer className="bg-gray-800 text-white text-center p-4">
          © 2025 My Website
        </footer>
      </body>
    </html>
  );
}