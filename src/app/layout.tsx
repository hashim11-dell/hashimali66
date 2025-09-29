import './globals.css';
import { ReactNode } from 'react';

export const metadata = {
  title: "Book Shop",
  description: "Online Book Shop using Next.js 15 + Tailwind CSS",
};

type RootLayoutProps = {
  children: ReactNode;
};

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en">
      <body className="bg-gray-50 text-gray-900">
        {/* Header */}
        <header className="bg-blue-700 text-white p-4 flex justify-between items-center">
          <h1 className="text-xl font-bold">📚 Book Shop</h1>
          <nav className="space-x-4">
            <a href="/" className="hover:underline">Home</a>
            <a href="/about" className="hover:underline">About</a>
            <a href="/contact" className="hover:underline">Contact</a>
          </nav>
        </header>

        {/* Main Content */}
        <main className="p-6">{children}</main>

        {/* Footer */}
        <footer className="bg-blue-700 text-white text-center p-4 mt-10">
          &copy; 2025 Book Shop. All rights reserved.
        </footer>
      </body>
    </html>
  );
}
