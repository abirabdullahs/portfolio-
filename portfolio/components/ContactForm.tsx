"use client";
import { useState } from "react";
import { site } from "@/config/site";

export default function ContactForm() {
  const [name, setName] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const lines = [`Hi ${site.name.split(" ")[0]}!`];
    if (name) lines.push(`Name: ${name}`);
    if (subject) lines.push(`Subject: ${subject}`);
    lines.push("", message);
    const text = lines.join("\n");
    const url = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  }

  return (
    <form className="form" onSubmit={submit}>
      <label>Your name
        <input value={name} onChange={(e) => setName(e.target.value)} required placeholder="Jane Doe" />
      </label>
      <label>Subject
        <input value={subject} onChange={(e) => setSubject(e.target.value)} placeholder="What's this about?" />
      </label>
      <label>Message
        <textarea value={message} onChange={(e) => setMessage(e.target.value)} required rows={5} placeholder="Write your message…" />
      </label>
      <button className="btn btn-accent" type="submit">Continue in WhatsApp ↗</button>
      <p className="muted small">This opens WhatsApp with your message filled in. Just press Send there.</p>
    </form>
  );
}
