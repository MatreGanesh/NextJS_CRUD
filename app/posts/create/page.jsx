"use client";

import axios from "axios";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function Create() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const router = useRouter();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (title && content) {
      await axios.post("http://localhost:5000/posts", { title, content });
      router.push("/");
    } else {
      alert("Please fill the all fields");
    }
  };

  return (
    <>
      <div className="flex flex-col items-center py-20">
        <h1 className="text-3xl">Create new post</h1>
        <form
          onSubmit={handleSubmit}
          className="flex flex-col space-y-4 mt-6 border rounded p-6"
        >
          <input
            type="text"
            placeholder="Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="p-2 border border-slate-500 w-80"
          />
          <textarea
            placeholder="Content"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            className="border border-slate-500 p-2  w-80"
          />
          <button className="w-full bg-green-600 text-white font-semibold py-1.5 cursor-pointer hover:bg-green-500">
            Create Post
          </button>
        </form>
      </div>
    </>
  );
}
