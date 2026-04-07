import Link from "next/link";

type CommunityCardProps = {
  name: string;
  description: string;
  slug: string;
  members: number;
};

const CommunityCard = (props: CommunityCardProps) => {
  return (
    <div className="border rounded-xl p-4 space-y-2">
      <h3 className="text-xl font-semibold">{props.name}</h3>
      <p className="text-sm text-gray-600">{props.description}</p>
      <p className="text-sm">Members: {props.members}</p>
      <Link
        href={`/communities/${props.slug}`}
        className="text-blue-500 hover:underline"
      >
        View Community
      </Link>
    </div>
  );
};

export default CommunityCard;
