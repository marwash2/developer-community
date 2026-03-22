import { notFound } from "next/navigation";
import { developers } from "@/data/developers";
import { posts } from "@/data/posts";

type PageProps = {
  params: Promise<{
    username: string;
    postId: string;
  }>;
};

export default async function PostDetailsPage({ params }: PageProps) {
  const { username, postId } = await params;

  const developer = developers.find((item) => item.username === username);
  const post = posts.find(
    (item) => item.username === username && item.id === Number(postId),
  );

  if (!developer || !post) {
    notFound();
  }

  return (
    <section className="space-y-4">
      <p className="text-l tech-muted border-b ">
        developer: {developer.username}
      </p>
      <h1 className="text-3xl font-bold">{post.title}</h1>
      <p className="tech-muted">{post.description}</p>
      <p className="text-sm">Post ID: {post.id}</p>
    </section>
  );
}
