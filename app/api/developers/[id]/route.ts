import { NextResponse } from "next/server";
import { developers } from "@/data/developers";

export async function GET(
  req: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id: idParam } = await params;
  const id = Number(idParam);
  const developer = developers.find((u) => u.id === id);

  if (!developer) {
    return NextResponse.json(
      { message: "Developer not found" },
      { status: 404 },
    );
  }

  return NextResponse.json({ developer });
}

// UPDATE
export async function PUT(
  req: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const body: {
    name: string;
    username: string;
    bio: string;
    title: string;
    rating: number;
    isNew: boolean;
  } = await req.json();
  const { id: idParam } = await params;
  const id = Number(idParam);

  const developer = developers.find((u) => u.id === id);

  if (!developer) {
    return NextResponse.json(
      { message: "Developer not found" },
      { status: 404 },
    );
  }

  developer.name = String(body.name).trim();
  developer.username = String(body.username).trim();
  developer.bio = String(body.bio).trim();
  developer.title = String(body.title).trim();
  developer.rating = Number(body.rating);
  developer.isNew = Boolean(body.isNew);

  return NextResponse.json({ message: "Updated", developer });
}

// DELETE
export async function DELETE(
  req: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id: idParam } = await params;
  const id = Number(idParam);

  const index = developers.findIndex((u) => u.id === id);

  if (index === -1) {
    return NextResponse.json(
      { message: "Developer not found" },
      { status: 404 },
    );
  }

  const deletedDeveloper = developers.splice(index, 1)[0];

  return NextResponse.json({ message: "Deleted", developer: deletedDeveloper });
}
