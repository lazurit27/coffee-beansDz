import Loading from "@/app/loading";

import { Suspense } from "react";

export interface Post {
  id: number;
  title: string;
  body: string;
}

async function PostsList() {
  const response = await fetch("http://localhost:3000/api/posts");
  const posts = await response.json();

  return (
    <div className="grid grid-cols-1 gap-4 p-10 md:grid-cols-2 lg:grid-cols-3">
      {posts.map((post: Post) => (
        <article key={post.id} className="border-2 border-white p-4">
          <h2 className="font-playfair text-2xl text-white">{post.title}</h2>
          <p className="mt-2 line-clamp-4 text-sm text-white">{post.body}</p>
        </article>
      ))}
    </div>
  );
}

export default function PostsPage() {
  return (
    <div className="min-h-screen pt-36">
      <h1 className="text-center font-playfair text-4xl text-white">Posts</h1>
      <Suspense fallback={<Loading />}>
        <PostsList />
      </Suspense>
    </div>
  );
}

export const metadata = {
  title: 'Coffee Shop | Posts',
  description: 'Posts Page',
};
