import React from "react";
import { topics } from "@/data/topics";
const page = () => {
  return (
    <section className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Topics</h1>
        <p className="text-gray-600">
          Explore the latest topics and discussions in our developer community.
        </p>
      </div>

      <div className="flex flex-wrap gap-3">
        {topics.map((topic) => (
          <span key={topic} className="rounded-full border px-4 py-2 text-sm">
            {topic}
          </span>
        ))}
      </div>
    </section>
  );
};

export default page;
