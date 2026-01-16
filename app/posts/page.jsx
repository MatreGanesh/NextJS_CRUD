"use client";

import axios from "axios";
import Link from "next/link";
import React, { useEffect, useState } from "react";

export default function Posts() {
  const [posts, setPosts] = useState([]);

  const fetchRecords = async () => {
    const response = await axios.get("http://localhost:5000/posts");
    setPosts(response.data);
    console.log(response.data);
  };

  useEffect(() => {
    fetchRecords();
  }, []);

  const handleDelete = async (id) => {
    await axios.delete(`http://localhost:5000/posts/${id}`);
    const filterData = posts.filter((post) => post.id !== id);
    setPosts(filterData);
  };

  return (
    <>
      <div className=" flex flex-col item-center py-20 space-y-5">
        <div className="flex justify-between">
          <h1 className="text-3xl font-bold">Blog Posts</h1>
          <Link
            href="/posts/create"
            className="px-4 py-1.5 bg-green-500 rounded text-white"
          >
            Create new post
          </Link>
        </div>

        <div className="w-full overflow-auto">
          <table className="w-full text-left divide-y divide-gray-500">
            <thead className="bg-gray-100">
              <tr className="uppercase text-left text-gray-600">
                <th scope="col" className="py-1 px-3">
                  ID
                </th>
                <th scope="col" className="py-1 px-3">
                  Title
                </th>
                <th scope="col" className="py-1 px-3">
                  Content
                </th>
                <th scope="col" className="py-1 px-3 text-end">
                  Action
                </th>
              </tr>
            </thead>
            <tbody className="">
              {posts.length > 0 ? (
                posts.map((val, index) => (
                  <tr
                    key={val.id}
                    className={`font-semibold border-b-2 ${
                      index % 2 == 0 ? "bg-amber-100 " : ""
                    } `}
                  >
                    <td className="py-2 px-3">{index + 1}</td>
                    <td className="py-2 px-3">{val.title}</td>
                    <td className="py-2 px-3">{val.content}</td>
                    <td className="py-2 px-3 space-x-4 text-end">
                      <Link href={`/posts/${val.id}?mode=read`}>
                        <button className="cursor-pointer text-blue-500 underline underline-offset-2">
                          Read
                        </button>
                      </Link>
                      <Link href={`/posts/${val.id}?mode=edit`}>
                        <button className="cursor-pointer text-green-500 underline underline-offset-2">
                          Edit
                        </button>
                      </Link>
                      <button
                        className="cursor-pointer text-red-500 underline underline-offset-2"
                        onClick={() => handleDelete(val.id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan={4}
                    className="py-4 text-center text-gray-500 underline underline-offset-2"
                  >
                    Post not available
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
