"use client";

import { useEffect, useState } from "react";
import { TOPICS } from "@/lib/validate";
import { CONTACT } from "@/data/profile";
import { asset } from "@/lib/media";
import { T, useT } from "./ModeProvider";

type Status = "idle" | "sending" | "ok" | "limit" | "fail";
type Entry = { id?: number | string; created_at: string; display_name: string; message: string };

const IS_STATIC_HOST = process.env.NEXT_PUBLIC_STATIC_HOST === "1" && !process.env.NEXT_PUBLIC_SUPABASE_URL;

export function Contact() {
  const t = useT();
  const [status, setStatus] = useState<Status>("idle");
  const [gStatus, setGStatus] = useState<Status>("idle");
  const [entries, setEntries] = useState<Entry[]>([]);
  const [topic, setTopic] = useState<string>(TOPICS[0]);

  useEffect(() => {
    if (IS_STATIC_HOST) return;
    fetch("/api/guestbook").then((r) => r.json()).then((d) => setEntries(d.entries ?? [])).catch(() => {});
  }, []);

  // The "request access" buttons elsewhere can prefill this form.
  useEffect(() => {
    const on = (e: Event) => setTopic((e as CustomEvent<string>).detail);
    window.addEventListener("prefill-topic", on);
    return () => window.removeEventListener("prefill-topic", on);
  }, []);

  const [fallbackMailto, setFallbackMailto] = useState<string>(`mailto:${CONTACT.email}`);

  async function submitContact(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const f = new FormData(form);
    const payload = {
      name: String(f.get("name") ?? ""),
      email: String(f.get("email") ?? ""),
      topic: String(f.get("topic") ?? ""),
      message: String(f.get("message") ?? ""),
      website: String(f.get("website") ?? "")
    };
    const subject = encodeURIComponent(`[Portfolio] ${payload.topic} — ${payload.name}`);
    const body = encodeURIComponent(`From: ${payload.name} (${payload.email})\nTopic: ${payload.topic}\n\n${payload.message}`);
    const mailtoUrl = `mailto:${CONTACT.email}?subject=${subject}&body=${body}`;
    setFallbackMailto(mailtoUrl);
    if (IS_STATIC_HOST) {
      if (payload.website) { setStatus("ok"); form.reset(); return; }
      window.location.href = mailtoUrl;
      setStatus("ok");
      form.reset();
      return;
    }
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      if (res.ok) { setStatus("ok"); form.reset(); return; }
      setStatus(res.status === 429 ? "limit" : "fail");
    } catch {
      setStatus("fail");
    }
  }

  async function submitGuest(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const f = new FormData(form);
    setGStatus("sending");
    try {
      const res = await fetch("/api/guestbook", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ display_name: f.get("display_name"), message: f.get("message"), website: f.get("website") ?? "" })
      });
      if (res.ok) {
        const data = await res.json();
        setGStatus("ok");
        form.reset();
        if (data.dev) fetch("/api/guestbook").then((r) => r.json()).then((d) => setEntries(d.entries ?? []));
        return;
      }
      setGStatus(res.status === 429 ? "limit" : "fail");
    } catch {
      setGStatus("fail");
    }
  }

  return (
    <section className="section" id="contact" aria-labelledby="contact-h">
      <header className="sec-head">
        <h2 id="contact-h"><T k="contact.title" /></h2>
        <p><T k="contact.sub" /></p>
      </header>

      <div className="contact-grid">
        <form className="form" onSubmit={submitContact} aria-describedby="contact-status">
          <div className="two">
            <label><span><T k="contact.name" /></span><input name="name" required minLength={2} maxLength={80} autoComplete="name" /></label>
            <label><span><T k="contact.email" /></span><input name="email" type="email" required maxLength={160} autoComplete="email" /></label>
          </div>
          <label><span><T k="contact.topic" /></span>
            <select name="topic" value={topic} onChange={(e) => setTopic(e.target.value)}>
              {TOPICS.map((x) => <option key={x}>{x}</option>)}
            </select>
          </label>
          <label><span><T k="contact.message" /></span><textarea name="message" rows={5} required minLength={10} maxLength={2000} /></label>
          <input className="hp" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
          <button className="btn primary" type="submit" disabled={status === "sending"}>
            {status === "sending" ? t("contact.sending") : t("contact.send")}
          </button>
          <p id="contact-status" className={`status-line ${status}`} role="status" aria-live="polite">
            {status === "ok" && <T k="contact.ok" />}
            {status === "limit" && <T k="contact.limit" />}
            {status === "fail" && (<><T k="contact.fail" /> <a href={fallbackMailto}>{CONTACT.email}</a></>)}
          </p>
        </form>

        <div className="direct">
          <h3>Direct</h3>
          <ul>
            <li><a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a></li>
            <li><a href={CONTACT.whatsapp} target="_blank" rel="noopener noreferrer">WhatsApp {CONTACT.phone}</a></li>
            <li><a href={CONTACT.linkedin} target="_blank" rel="noopener noreferrer">linkedin.com/in/mahmoudakhalaf</a></li>
          </ul>
          <a className="btn" href={asset("/Mahmoud_Ahmed_Khalaf_CV.pdf")} download>Download CV (PDF)</a>
        </div>
      </div>

      {!IS_STATIC_HOST && (
      <div className="guest" id="guestbook">
        <header className="sec-head small">
          <h3><T k="guest.title" /></h3>
          <p><T k="guest.sub" /></p>
        </header>
        <form className="guest-form" onSubmit={submitGuest}>
          <label><span><T k="guest.name" /></span><input name="display_name" required minLength={2} maxLength={40} /></label>
          <label className="grow"><span><T k="guest.message" /></span><input name="message" required minLength={3} maxLength={280} /></label>
          <input className="hp" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
          <button className="btn" type="submit" disabled={gStatus === "sending"}><T k="guest.send" /></button>
        </form>
        <p className={`status-line ${gStatus}`} role="status" aria-live="polite">
          {gStatus === "ok" && <T k="guest.ok" />}
          {gStatus === "limit" && <T k="contact.limit" />}
          {gStatus === "fail" && <T k="contact.fail" />}
        </p>
        {entries.length === 0 ? (
          <p className="muted"><T k="guest.empty" /></p>
        ) : (
          <ul className="notes">
            {entries.map((en) => (
              <li key={`${en.id ?? en.created_at}-${en.display_name}`}><q>{en.message}</q><span>{en.display_name}</span></li>
            ))}
          </ul>
        )}
      </div>
      )}
    </section>
  );
}

