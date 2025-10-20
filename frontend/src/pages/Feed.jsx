import React from "react";
import { Sidebar, Stories, Post, Suggestions } from "../components/ui";

export default function Feed() {
  const posts = [
    {
      id: 1,
      user: "Gabriel Venas",
      time: "há 1 dia",
      text: "teste",
      image: null,
    },
    {
      id: 2,
      user: "João Silva",
      time: "há 1 dia",
      image:
        "https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=1000",
    },
  ];

  return (
    <div className="min-h-screen flex text-gray-800">
      <Sidebar />

      <section className="flex flex-1 justify-center mt-6">
        <main className="grid w-full max-w-2xl space-y-6">
          <Stories />
          {posts.map((p) => (
            <Post key={p.id} post={p} />
          ))}
        </main>
        <aside className="hidden xl:block w-80 ml-10">
          <Suggestions />
        </aside>
      </section>
    </div>
  );
}
