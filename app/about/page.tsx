import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "About" };

const interests = ["Web development", "Machine learning", "Computer architecture", "Research", "Software design"];

export default function About() {
  return (
    <>
      <section className="wrap section page-head">
        <p className="eyebrow">About</p>
        <h1>Curious by nature.<br /><em>Builder by choice.</em></h1>
      </section>

      <section className="band-cream">
        <div className="wrap split">
          <p className="quote">“I enjoy turning complex ideas into simple, useful experiences.”</p>
          <div>
            <p>
              I&apos;m studying Computer Science &amp; Engineering at Bangladesh University of Engineering and
              Technology (BUET). Alongside my studies, I build web applications and explore the ideas behind
              software, machine learning, and computer systems.
            </p>
            <p>
              I value clear thinking, thoughtful design, and steady improvement. I&apos;m especially interested in
              the intersection of AI/ML, research, and computer architecture.
            </p>
          </div>
        </div>
      </section>

      <section className="wrap section">
        <p className="eyebrow">Interests</p>
        <div className="chips">{interests.map((i) => <span key={i}>{i}</span>)}</div>
        <p className="eyebrow" style={{ marginTop: 48 }}>Education</p>
        <div className="edu">
          <strong>B.Sc. in Computer Science &amp; Engineering</strong>
          <span className="muted">Bangladesh University of Engineering and Technology (BUET)</span>
        </div>
        <Link href="/contact" className="link" style={{ marginTop: 40 }}>Let&apos;s talk ↗</Link>
      </section>
    </>
  );
}
