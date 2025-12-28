'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';

export default function CategoryPage() {
    const { slug } = useParams();
    const [posts, setPosts] = useState<any[]>([]);

    useEffect(() => {
        fetch(`/api/posts?category=${slug}`)
            .then((r) => r.json())
            .then((res) => setPosts(res.data));
    }, [slug]);

    return (
        <div className="p-6">
            <h1>Category: {slug}</h1>

            {posts.map((p) => (
                <Link key={p.id} href={`/post/${p.id}`}>
                    <div className="border p-2 my-2">{p.title}</div>
                </Link>
            ))}
        </div>
    );
}
