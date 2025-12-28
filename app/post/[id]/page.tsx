import { POSTS } from '@/data/posts';

export default function PostPage({
    params,
}: {
    params: { id: string };
}) {
    const post = POSTS.find((p) => p.id === Number(params.id));

    if (!post) return <div>Not found</div>;

    return (
        <div className="p-6">
            <h1 className="text-xl">{post.title}</h1>
            <p>{post.content}</p>
        </div>
    );
}
