import { developers } from "@/data/developers";
import { posts } from "@/data/posts";
import Link from "next/link";
import React from "react";

type PageProps = {
  params: Promise<{
    username: string;
  }>;
};
const page = async (props: PageProps) => {
  const { username } = await props.params;

  const developer = developers.find((dev) => dev.username === username);
  const developerPosts = posts.filter((post) => post.username === username);
  if (!developer) {
    return (
      <section className="space-y-6">
        <h1 className="text-3xl font-bold">Developer Not Found</h1>
        <p className="text-gray-600">
          The developer you are looking for does not exist.{" "}
        </p>
      </section>
    );
  }
  return (
    <section className="space-y-6">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold">{developer.name}</h1>
        <p className="text-gray-600">{developer.bio}</p>
        <p className="text-sm">Title: {developer.title}</p>
        <p className="text-sm">Username: {developer.username}</p>
      </div>

      <div className="space-y-3">
        <h2 className="text-2xl font-semibold">Posts</h2>
        {developerPosts.length > 0 ? (
          <ul className="space-y-2">
            {developerPosts.map((post) => (
              <li key={post.id} className="border-b pb-2">
                <h3 className="text-lg font-medium">{post.title}</h3>
                <p className="text-gray-600">{post.content}</p>
                <Link href={`/developers/${username}/posts/${post.id}`}>
                  View post details
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-gray-600">No posts available.</p>
        )}
      </div>
    </section>
  );
};

export default page;
