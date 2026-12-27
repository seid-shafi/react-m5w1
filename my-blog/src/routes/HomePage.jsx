import { useEffect } from "react";
import { Link } from "react-router";
import posts from "../data/posts.json";

export default function HomePage() {
  useEffect(() => {
    document.title = "Home | My Blog";
  }, []);

  const recentPosts = [...posts]
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt))
    .slice(0, 3);

  return (
    <>
      <h1>Recent Posts</h1>
      {recentPosts.map((post) => (
        <article key={post.slug}>
          <h2><Link to={`/posts/${post.slug}`}>{post.title}</Link></h2>
          <p>{post.publishedAt}</p>
          <p>{post.excerpt}</p>
        </article>
      ))}
      <Link to="/posts">View all posts</Link>
    </>
  );
}