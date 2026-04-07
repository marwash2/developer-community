import { developers } from "@/data/developers";
import { posts } from "@/data/posts";
import React from "react";

type Props = {
  params: Promise<{
    username: string;
    postId: string;
  }>;
};
const page = async (props: Props) => {
  const { username, postId } = await props.params;
  const developer = developers.find((dev) => dev.username === username);
  const post = posts.find(
    (p) => p.id === Number(postId) && p.username === username,
  );
  if (!developer || !post) {
    return (
      <section className="space-y-6">
        <h1 className="text-3xl font-bold">Post Not Found</h1>
        <p className="text-gray-600">
          The post you are looking for does not exist.{" "}
        </p>
      </section>
    );
  }
  return (
    <section className="space-y-4">
      <h1 className="text-3xl font-bold">{post.title}</h1>
      <p className="text-gray-600">{post.content}</p>
      <p className="text-sm">
        Author: {developer.name} (@{developer.username})
      </p>
    </section>
  );
};

export default page;
