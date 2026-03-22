import Link from "next/link";

type DeveloperCardProps = {
  username: string;
};

export default function DeveloperCard({ username }: DeveloperCardProps) {
  return (
    <div className="block p-4 border rounded-lg bg-white shadow hover:bg-gray-50">
      <h2 className="text-xl font-semibold">{username}</h2>

      <Link
        href={`/developers/${username}`}
        className="border rounded-lg text-sm tech-link"
      >
        View profile
      </Link>
    </div>
  );
}
