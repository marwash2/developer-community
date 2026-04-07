import DeveloperCard from "@/components/developer-card";
import { developers } from "@/data/developers";
import React from "react";

const page = () => {
  return (
    <section className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Developers</h1>
        <p className="text-gray-600">
          Join our community of developers and stay up-to-date with the latest
          news and events.
        </p>
      </div>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {developers.map((developer) => (
          <DeveloperCard
            key={developer.id}
            username={developer.username}
            name={developer.name}
            title={developer.title}
            bio={developer.bio}
          />
        ))}
      </div>
    </section>
  );
};

export default page;
