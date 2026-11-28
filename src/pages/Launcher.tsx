import { CalendarClock, Cast } from "lucide-react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "../styles/launcher.css";

export default function Launcher() {
  const { user, loading } = useAuth();
  return <main className="nh-launcher">
    <header className="nh-launcher-nav">
      <Link to="/" className="nh-brand">nuphub.com</Link>
      <nav aria-label="Main navigation"><a href="#projects">Projects</a>{!loading && <Link to={user ? "/dashboard/account" : "/login"}>{user ? "Account" : "Sign In"}</Link>}</nav>
    </header>
    <section className="nh-launcher-main">
      <div className="nh-hero-brand">
        <h1>New Untitled Page</h1>
        <p>A home for focused web apps — planning, displays, and creator tools.</p>
      </div>
      <div className="nh-projects" id="projects" aria-label="Applications">
        <article className="nh-project">
          <CalendarClock className="nh-project-icon" size={64} strokeWidth={1.45} aria-hidden="true"/>
          <h2>My Hub</h2><p>Calendars, clocks, tasks, and<br className="nh-break"/> smart displays in one place.</p>
          <a className="nh-launch-button" href="https://myhub.nuphub.com/">Open My Hub</a>
        </article>
        <article className="nh-project">
          <Cast className="nh-project-icon" size={64} strokeWidth={1.45} aria-hidden="true"/>
          <h2>NUPLink</h2><p>Browser-source overlays,<br className="nh-break"/> smart links, and live stream tools.</p>
          <Link className="nh-launch-button" to="/stream">Open NUPLink</Link>
        </article>
      </div>
      <footer className="nh-footer">Apps, tools &amp; projects</footer>
    </section>
  </main>;
}
