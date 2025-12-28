'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';

interface Post {
  id: number;
  title: string;
  category: string;
}

export default function HomePage() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);

  useEffect(() => {
    fetch(`/api/posts?page=${page}`)
      .then((r) => r.json())
      .then((res) => {
        setPosts(res.data);
        setTotal(res.total);
      });
  }, [page]);

  return (
    <div className="p-6 space-y-4">
      <h1 className="text-xl">Posts</h1>

      {posts.map((p) => (
        <div key={p.id} className="border p-3">
          <Link href={`/post/${p.id}`}>
            <b>{p.title}</b>
          </Link>
          <p>
            <Link href={`/category/${p.category}`}>
              #{p.category}
            </Link>
          </p>
        </div>
      ))}

      <div className="flex gap-2">
        <button
          disabled={page === 1}
          onClick={() => setPage(page - 1)}
        >
          Prev
        </button>
        <button
          disabled={page * 5 >= total}
          onClick={() => setPage(page + 1)}
        >
          Next
        </button>
      </div>
    </div>
  );
}
