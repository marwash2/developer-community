import { NextResponse } from "next/server";
import { developers } from "@/data/developers";

export async function GET() {
  return NextResponse.json(developers);
}

export async function POST(request: Request) {
  const body: { name: string; username: string; bio: string; title: string } =
    await request.json();
  const newDeveloper = {
    id: developers.length ? developers[developers.length - 1].id + 1 : 1,
    name: String(body.name),
    username: String(body.username).trim(),
    bio: String(body.bio).trim(),
    title: String(body.title).trim(),
    rating: 0,
    isNew: true,
  };
  developers.push(newDeveloper);
  return NextResponse.json(newDeveloper, { status: 201 });
}
