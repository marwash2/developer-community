import Link from "next/link";

export default function Navbar() {
  return (
    <header className="border-b border-cyan-200 bg-white/80 backdrop-blur">
      <nav className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link href="/" className="font-bold text-xl text-cyan-700">
          Developer Community
        </Link>

        <div className="flex gap-4 text-sm">
          <Link href="/" className="hover:text-cyan-700 transition-colors">
            Home
          </Link>
          <Link href="/about" className="hover:text-cyan-700 transition-colors">
            About
          </Link>
          <Link
            href="/communities"
            className="hover:text-cyan-700 transition-colors"
          >
            Communities
          </Link>
          <Link
            href="/topics"
            className="hover:text-cyan-700 transition-colors"
          >
            topics
          </Link>
          <Link
            href="/developers"
            className="hover:text-cyan-700 transition-colors"
          >
            Developers
          </Link>
        </div>
      </nav>
    </header>
  );
}
