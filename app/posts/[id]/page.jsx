"use client";

import axios from "axios";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { use, useEffect, useState } from "react";

export default function PostPage({ params }) {
  const { id } = use(params); // ✅ unwrap params
  const searchQuery = useSearchParams();
  const mode = searchQuery.get("mode");
  const router = useRouter();

  const [post, setPost] = useState(null);
  const [edit, setEdit] = useState(mode === "edit");
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  useEffect(() => {
    if (id) {
      fetchPost();
    }
  }, [id]);

  useEffect(() => {
    setEdit(mode === "edit");
  }, [mode]);

  const fetchPost = async () => {
    const response = await axios.get(`http://localhost:5000/posts/${id}`);
    setPost(response.data);
    setTitle(response.data.title);
    setContent(response.data.content);
    console.log(response.data);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (title && content) {
      await axios.put(`http://localhost:5000/posts/${id}`, { title, content });
      setEdit(false);
      fetchPost();
    } else {
      alert("Please fill the all fields");
    }
  };

  const handleDelete = async () => {
    await axios.delete(`http://localhost:5000/posts/${id}`);
    router.push("/");
  };

  return (
    <>
      <div className="flex flex-col items-center py-20 space-y-4 text-center">
        <div className="text-lg font-semibold">
          {edit ? (
            <h1 className="text-green-500">Editing Mode</h1>
          ) : (
            <h1 className="text-blue-400">Reading Mode</h1>
          )}
        </div>

        {post && (
          <div className="">
            {edit ? (
              <div>
                <form
                  onSubmit={handleSubmit}
                  className="flex flex-col space-y-4 mt-6"
                >
                  <input
                    type="text"
                    placeholder="Title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="p-2 border border-slate-500"
                  />
                  <textarea
                    placeholder="Content"
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    className="border border-slate-500 p-2"
                  />
                  <button className="w-full bg-green-500 rounded py-1.5 cursor-pointer text-white">
                    Save
                  </button>
                </form>
              </div>
            ) : (
              <div className="">
                <h1 className="">{post.title}</h1>
                <h3 className="">{post.content}</h3>
              </div>
            )}
          </div>
        )}

        <div className="py-2 px-3 space-x-4">
          <button
            onClick={() => router.push("/")}
            className="cursor-pointer text-white font-semibold rounded bg-green-500 px-4 py-1"
          >
            Home
          </button>
          <button
            onClick={() => setEdit(!edit)}
            className="cursor-pointer text-white font-semibold rounded bg-blue-500 px-4 py-1"
          >
            {!edit ? "Edit" : "Read"}
          </button>
          <button
            onClick={handleDelete}
            className="cursor-pointer text-white font-semibold rounded bg-red-500 px-4 py-1"
          >
            Delete
          </button>
        </div>
      </div>
    </>
  );
}
