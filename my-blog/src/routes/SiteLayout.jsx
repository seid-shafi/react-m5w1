import { Outlet } from "react-router";
import MainNav from "../components/MainNav.jsx";

export default function SiteLayout() {
  return (
    <>
      <header style={{ position: "sticky", top: 0, background: "Canvas", padding: "1rem" }}>
        <p><strong>My Blog</strong></p>
        <MainNav />
      </header>
      <main>
        <Outlet />
      </main>
      <footer>
        <p>&copy; {new Date().getFullYear()} My Blog</p>
      </footer>
    </>
  );
}