import { developers } from "@/data/developers";
import React from "react";

const page = () => {
  const topRated = developers.filter((dev) => dev.rating >= 4.5);
  return (
    <section className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Top Rated Developers</h1>
        <p className="text-gray-600">
          Meet the top-rated developers in our community who are making a
          significant impact with their contributions and expertise.
        </p>
      </div>

      <div className="space-y-4">
        {topRated.map((dev) => (
          <div key={dev.id} className="border p-4 rounded-lg">
            <h2 className="text-xl font-semibold">
              {dev.name} ({dev.username})
            </h2>
            <p className="text-gray-600">Rating: {dev.rating}/5.0</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default page;
