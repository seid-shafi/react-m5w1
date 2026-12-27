import { useEffect } from "react";

export default function AboutPage() {
  useEffect(() => {
    document.title = "About | My Blog";
  }, []);

  return (
    <>
      <h1>About</h1>
      <p>This is a blog where I share what I learn about web development.</p>
      <p>It is built with React, React Router and Vite.</p>
    </>
  );
}