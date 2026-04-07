import CommunityCard from "@/components/community-card";
import { communities } from "@/data/communities";
const page = () => {
  return (
    <section className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Communities</h1>
        <p className="text-gray-600">
          Discover and join developer communities that match your interests.
        </p>
      </div>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {communities.map((community) => (
          <CommunityCard
            key={community.id}
            name={community.name}
            description={community.description}
            slug={community.slug}
            members={community.members}
          />
        ))}
      </div>
    </section>
  );
};

export default page;
