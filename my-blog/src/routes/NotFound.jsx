import { useEffect } from "react";
import { Link } from "react-router";

export default function NotFound() {
  useEffect(() => {
    document.title = "Page Not Found | My Blog";
  }, []);

  return (
    <>
      <h1>Page Not Found</h1>
      <Link to="/">Back to Home</Link>
    </>
  );
}