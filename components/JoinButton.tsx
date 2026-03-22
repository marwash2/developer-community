"use client";

import { useState } from "react";

export default function JoinButton() {
  const [joined, setJoined] = useState(false);

  return (
    <button
      onClick={() => setJoined(!joined)}
      className="mt-6 px-5 py-2 bg-blue-600 text-white rounded-lg"
    >
      {joined ? "Joined " : "Join Community"}
    </button>
  );
}
