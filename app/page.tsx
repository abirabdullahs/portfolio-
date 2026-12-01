import Link from "next/link";
import { site } from "@/config/site";
import { projects, getBlogs } from "@/lib/content";
import ProjectCard from "@/components/ProjectCard";

export default function Home() {
  const blogs = getBlogs().slice(0, 3);
  return (
    <>
      <section className="hero wrap">
        <div className="hero-topline"><span>PORTFOLIO / 2026</span><span>BASED IN BANGLADESH ↗</span></div>
        <div className="hero-grid">
          <div className="hero-copy">
            <p className="eyebrow"><span className="status-dot" /> Hello, I&apos;m {site.name}</p>
            <h1>Building with<br /><em>curiosity.</em></h1>
            <p className="lead">CSE student, passionate about web development and exploring AI/ML. I enjoy building modern, user-focused applications while continuously learning and experimenting with new technologies.</p>
            <div className="row">
              <Link href="/projects" className="btn btn-accent">Explore selected work <span>↗</span></Link>
              <Link href="/contact" className="text-link">Get in touch <span>↗</span></Link>
            </div>
          </div>
          <aside className="hero-aside">
            <div className="aside-mark">A<span>.</span></div>
            <div className="aside-bottom">
              <span className="eyebrow">CURRENTLY INTERESTED IN</span>
              <p>Computer architecture<br />AI / Machine learning<br />Thoughtful software</p>
              <span className="aside-index">01 — 03</span>
            </div>
          </aside>
        </div>
        <div className="hero-foot"><span>SCROLL TO EXPLORE</span><span>↓</span></div>
      </section>

      <div className="ticker" aria-hidden="true"><div className="ticker-track">{Array.from({ length: 2 }).map((_, i) => <span key={i}>SOFTWARE ENGINEERING <b>✳</b> COMPUTER SYSTEMS <b>✳</b> MACHINE LEARNING <b>✳</b> RESEARCH <b>✳</b> </span>)}</div></div>

      <section className="wrap section intro-section">
        <div className="section-label"><span>01 / ABOUT</span><span>THE PERSON BEHIND THE WORK</span></div>
        <div className="intro-grid">
          <h2>Curious about<br />how things <em>work.</em></h2>
          <div className="intro-copy">
            <p className="quote">“I enjoy turning complex ideas into simple, useful experiences.”</p>
            <p>I&apos;m studying Computer Science &amp; Engineering at Bangladesh University of Engineering and Technology (BUET). Alongside my studies, I build web applications and explore the ideas behind software, machine learning, and computer systems.</p>
            <Link href="/about" className="link">A little more about me <span>↗</span></Link>
          </div>
        </div>
      </section>

      <section className="work-section">
        <div className="wrap section">
          <div className="section-label"><span>02 / SELECTED WORK</span><span>A FEW THINGS I&apos;VE MADE</span></div>
          <div className="section-heading"><h2>Made with<br /><em>intention.</em></h2><Link href="/projects" className="text-link">View all projects <span>↗</span></Link></div>
          <div className="grid">{projects.slice(0, 3).map((p, i) => <ProjectCard key={p.slug} p={p} index={i} />)}</div>
        </div>
      </section>

      {blogs.length > 0 && <section className="wrap section writing-section">
        <div className="section-label"><span>03 / NOTES &amp; IDEAS</span><span>THINGS WORTH WRITING DOWN</span></div>
        <div className="section-heading"><h2>Recent <em>writing.</em></h2><Link href="/blogs" className="text-link">All posts <span>↗</span></Link></div>
        <ul className="list">{blogs.map((b) => <li key={b.slug}><Link href={`/blogs/${b.slug}`}><span className="muted small">{b.date}</span><strong>{b.title}</strong><span className="arrow">↗</span></Link></li>)}</ul>
      </section>}

      <section className="closing-section"><div className="wrap closing-inner"><p className="eyebrow">HAVE A PROJECT IN MIND?</p><h2>Let&apos;s make<br /><em>something matter.</em></h2><Link href="/contact" className="btn btn-light">Start a conversation <span>↗</span></Link><span className="closing-stamp">ABIR ABDULLAH<br />CSE / BUET</span></div></section>
    </>
  );
}
