import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "bootstrap/dist/css/bootstrap.min.css";
import "./globals.css";
import Link from "next/link";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Kuis Praktikum",
  description: "Project Kuis Next.js",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <nav className="navbar navbar-expand-lg navbar-dark bg-dark shadow-sm">
          <div className="container">
            <Link href="/" className="navbar-brand">
              <strong>Koleksi Resep Vince Corp</strong>
            </Link>
            <button
              className="navbar-toggler"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#navbarNav"
              aria-controls="navbarNav"
              aria-expanded="false"
              aria-label="Toggle navigation"
            >
              <span className="navbar-toggler-icon"></span>
            </button>
            <div className="collapse navbar-collapse" id="navbarNav">
              <ul className="navbar-nav me-auto mb-2 mb-lg-0">
                <li className="nav-item">
                  <Link href="/resep" className="nav-link" aria-current="page">
                    Daftar Resep
                  </Link>
                </li>
                <li className="nav-item">
                  <Link href="/explore" className="nav-link">
                    Explore Resep Internasional
                  </Link>
                </li>
              </ul>
              <Link href="/resep/new" className="btn btn-primary">
                Tambah Resep
              </Link>
            </div>
          </div>
        </nav>

        <main className="container mt-4">
          {children}
        </main>
      </body>
    </html>
  );
}