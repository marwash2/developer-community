import { communities } from "@/data/communities";
import { notFound } from "next/navigation";
import JoinButton from "@/components/JoinButton";

type PageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export default async function CategoryDetailsPage({ params }: PageProps) {
  const { slug } = await params;

  const community = communities.find((item) => item.slug === slug);

  if (!community) {
    notFound();
  }

  return (
    <section className="space-y-4">
      <h1 className="text-3xl font-bold">{community.name}</h1>
      <p className="tech-muted">{community.description}</p>

      <JoinButton />
    </section>
  );
}
