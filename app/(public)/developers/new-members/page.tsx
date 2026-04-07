import { developers } from "@/data/developers";
import React from "react";

const page = () => {
  const newMembers = developers.filter((developer) => developer.isNew);
  return (
    <section className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">New Members</h1>
        <p className="text-gray-600">
          Welcome our newest members to the developer community! Get to know the
          latest additions and their expertise.
        </p>
      </div>

      <div className="space-y-4">
        {newMembers.map((dev) => (
          <div key={dev.id} className="border p-4 rounded-lg">
            <h2 className="text-xl font-semibold">
              {dev.name} ({dev.username})
            </h2>
            <p className="text-gray-600">Joined: {dev.bio}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default page;
