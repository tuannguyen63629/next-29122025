export interface Post {
  id: number;
  title: string;
  category: "tech" | "life";
  content: string;
}

export const POSTS: Post[] = Array.from({ length: 23 }).map((_, i) => ({
  id: i + 1,
  title: `Post ${i + 1}`,
  category: i % 2 === 0 ? "tech" : "life",
  content: `Content of post ${i + 1}`,
}));
