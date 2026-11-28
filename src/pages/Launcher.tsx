import { ArrowRight, CalendarDays, Radio, LayoutGrid } from "lucide-react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "../styles/launcher.css";

export default function Launcher() {
  const { user, loading } = useAuth();
  return <main className="nh-launcher">
    <header className="nh-launcher-nav">
      <Link to="/" className="nh-brand"><span className="nh-mark">N</span><strong>nuphub<span>.com</span></strong></Link>
      <nav aria-label="Main navigation"><Link to="/" aria-current="page">Home</Link><a href="#projects">Projects</a></nav>
      {!loading && <Link className="nh-account" to={user ? "/dashboard/account" : "/login"}>{user ? "Account" : "Sign in"}</Link>}
    </header>
    <section className="nh-launcher-main" id="projects">
      <div className="nh-hero-brand">
        <div className="nh-mark nh-mark-large">N</div>
        <h1>nuphub<span>.com</span></h1>
        <p>Everything starts with an untitled page.</p>
      </div>
      <div className="nh-projects" aria-label="Applications">
        <article className="nh-project">
          <div className="nh-project-icon"><CalendarDays size={40} strokeWidth={1.5}/></div>
          <h2>My Hub</h2><p>Calendar · Clock · Tasks</p>
          <a className="nh-launch-button" href="https://myhub.nuphub.com/">Open My Hub <ArrowRight size={18}/></a>
        </article>
        <article className="nh-project">
          <div className="nh-project-icon"><Radio size={40} strokeWidth={1.5}/></div>
          <h2>Stream URL</h2><p>Overlays · Links · OBS</p>
          <Link className="nh-launch-button" to="/stream">Open Stream <ArrowRight size={18}/></Link>
        </article>
      </div>
      <footer className="nh-footer"><LayoutGrid size={14}/> Apps, tools & projects</footer>
    </section>
  </main>;
}
