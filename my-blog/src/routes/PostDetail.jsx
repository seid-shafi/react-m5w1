import { useEffect } from "react";
import { Link, useParams } from "react-router";
import posts from "../data/posts.json";
import NotFound from "./NotFound.jsx";

export default function PostDetail() {
  const { slug } = useParams();
  const post = posts.find((p) => p.slug === slug);

  useEffect(() => {
    document.title = post ? `${post.title} | My Blog` : "Post Not Found | My Blog";
  }, [post]);

  if (!post) return <NotFound />;

  return (
    <article>
      <h1>{post.title}</h1>
      <p>{post.publishedAt}</p>
      <p>
        {post.tags.map((tag) => (
          <Link key={tag} to={`/posts?tag=${tag}`} style={{ marginRight: "0.5rem" }}>
            #{tag}
          </Link>
        ))}
      </p>
      <p>{post.body}</p>
      <Link to="/posts">Back to posts</Link>
    </article>
  );
}