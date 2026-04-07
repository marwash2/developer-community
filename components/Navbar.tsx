import { headers } from "next/headers";
import Link from "next/link";
import React from "react";

const Navbar = () => {
  return (
    <header className="border-b">
      <nav className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link href="/" className="text-xl font-bold">
          DevCommunity
        </Link>

        <div className="flex gap-4 text-sm">
          <Link href="/">Home</Link>
          <Link href="/about">About</Link>
          <Link href="/communities">Communities</Link>
          <Link href="/topics">Topics</Link>
          <Link href="/developers">Developers</Link>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
