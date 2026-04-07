import Link from "next/link";
import React, { Suspense } from "react";
import PostTitle from "@/components/PostTitle";

const page = () => {
  throw new Error("Failed to load the page. Please try again later.");
  return (
    <section className="space-y-8">
      <div className="space-y-3">
        <h1 className="text-4xl font-bold">
          Welcome to Our Developer Community
        </h1>

        <Suspense fallback={<p>⏳ Loading text...</p>}>
          <PostTitle />
        </Suspense>
      </div>

      <div className="flex gap-4">
        <Link
          href={"/communities"}
          className="rounded-lg bg-black text-white px-4 py-2"
        >
          Browse Communities
        </Link>
        <Link
          href={"/developers"}
          className="rounded-lg bg-gray-200 text-gray-800 px-4 py-2"
        >
          Explore Developers
        </Link>
      </div>
    </section>
  );
};

export default page;
