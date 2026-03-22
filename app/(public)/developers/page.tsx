import { developers } from "@/data/developers";
import DeveloperCard from "@/components/DeveloperCard";
export default function DevelopersPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold">Developers</h1>
      <p className="text-gray-600">Discover developers in the community.</p>

      <div className="mt-6 space-y-3">
        {developers.map((dev) => (
          <DeveloperCard key={dev.username} username={dev.username} />
        ))}
      </div>
    </div>
  );
}
