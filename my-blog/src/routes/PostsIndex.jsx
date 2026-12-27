import { useEffect } from "react";
import { Link, useSearchParams } from "react-router";
import posts from "../data/posts.json";

const allTags = Array.from(new Set(posts.flatMap((p) => p.tags)));

export default function PostsIndex() {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeTag = searchParams.get("tag");

  useEffect(() => {
    document.title = activeTag ? `Posts (#${activeTag}) | My Blog` : "Posts | My Blog";
  }, [activeTag]);

  const visiblePosts = activeTag
    ? posts.filter((post) => post.tags.includes(activeTag))
    : posts;

  const buttonStyle = (isActive) => ({
    fontWeight: isActive ? "bold" : "normal",
    textDecoration: isActive ? "underline" : "none",
    marginRight: "0.5rem",
  });

  return (
    <>
      <h1>All Posts</h1>
      <div>
        <button style={buttonStyle(!activeTag)} onClick={() => setSearchParams({})}>
          All
        </button>
        {allTags.map((tag) => (
          <button key={tag} style={buttonStyle(activeTag === tag)} onClick={() => setSearchParams({ tag })}>
            {tag}
          </button>
        ))}
      </div>
      {visiblePosts.map((post) => (
        <article key={post.slug}>
          <h2><Link to={`/posts/${post.slug}`}>{post.title}</Link></h2>
          <p>{post.publishedAt}</p>
          <p>{post.excerpt}</p>
        </article>
      ))}
    </>
  );
}