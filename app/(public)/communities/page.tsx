import { communities } from "@/data/communities";
import Link from "next/link";

export default function CommunitiesPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold">Communities</h1>
      <p className="text-gray-600">Explore different developer communities.</p>

      <div className="mt-6 space-y-4">
        {communities.map((community) => (
          <Link
            key={community.slug}
            href={`/communities/${community.slug}`}
            className="block p-4 border rounded-lg bg-white shadow hover:bg-gray-50"
          >
            <h2 className="font-semibold">{community.name}</h2>
          </Link>
        ))}
      </div>
    </div>
  );
}
