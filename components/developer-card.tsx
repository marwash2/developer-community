import Link from "next/link";
import React from "react";

type DeveloperCardProps = {
  username: string;
  name: string;
  title: string;
  bio: string;
};
const DeveloperCard = (props: DeveloperCardProps) => {
  return (
    <div className="border rounded-xl p-4 space-y-2">
      <h2 className="text-xl font-semibold">{props.name}</h2>
      <p className="text-sm font-medium">
        <strong>Username:</strong> {props.username}
      </p>
      <p className="text-sm">
        <strong>Title:</strong> {props.title}
      </p>
      <p className="text-sm text-gray-600">
        <strong>Bio:</strong> {props.bio}
      </p>
      <Link
        href={`/developers/${props.username}`}
        className="text-blue-500 hover:underline"
      >
        View Profile
      </Link>
    </div>
  );
};

export default DeveloperCard;
