import JoinButton from "@/components/JoinButton";
import { communities } from "@/data/communities";
import React from "react";

type PageProps = {
  params: Promise<{
    slug: string;
  }>;
};

const page = async ({ params }: PageProps) => {
  const { slug } = await params;
  const community = communities.find((c) => c.slug === slug);

  if (!community) {
    return (
      <section className="space-y-6">
        <h1 className="text-3xl font-bold">Community Not Found</h1>
        <p className="text-gray-600">
          The community you are looking for does not exist.
        </p>
      </section>
    );
  }
  return (
    <section className="space-y-6">
      <h1 className="text-3xl font-bold">{community.name}</h1>
      <p className="text-gray-600">{community.description}</p>
      <p className="text-sm">Members: {community.members}</p>
      <p className="text-lg font-semibold">{community.category}</p>

      <JoinButton />
    </section>
  );
};

export default page;
