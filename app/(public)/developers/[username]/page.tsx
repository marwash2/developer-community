import { developers } from "@/data/developers";
import { notFound } from "next/navigation";
import Link from "next/link";
import { posts } from "@/data/posts";

type PageProps = {
  params: Promise<{
    username: string;
  }>;
};

export default async function DeveloperProfile({ params }: PageProps) {
  const { username } = await params;
  const dev = developers.find((d) => d.username === username);

  if (!dev) {
    notFound();
  }
  const userPosts = posts.filter((p) => p.username === username);

  return (
    <div>
      <h1 className=" border-b text-2xl font-bold p-4">{dev.username}</h1>

      <p className="text-black-600 p-3">{dev.role}</p>
      <p className="mt-2 text-gray-600 font-bold text-small">{dev.bio}</p>

      <h2 className="mt-6 font-semibold border-t p-3">Posts</h2>
      {userPosts.length > 0 ? (
        <div className="mt-2 space-y-2">
          {userPosts.map((post) => (
            <div key={post.id} className="tech-card rounded-x1 p-4">
              <h3 className="font-semibold">{post.title}</h3>
              <Link
                href={`/developers/${username}/posts/${post.id}`}
                className="block underline"
              >
                view post details
              </Link>
            </div>
          ))}
        </div>
      ) : (
        <p>No posts for this developers</p>
      )}
    </div>
  );
}
