"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { whatsappUrl } from "@/lib/whatsapp";

const topics = ["Order or product question", "Bundle quote", "Delivery", "Returns", "Something else"];

export function ContactForm() {
  const [form, setForm] = useState({ name: "", contact: "", topic: topics[0], message: "" });
  const [error, setError] = useState("");

  const set = (key: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [key]: e.target.value }));

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.name.trim() || !form.message.trim()) {
      setError("Please add your name and a message.");
      return;
    }
    setError("");
    const text = `Hi Merit, my name is ${form.name}.\nTopic: ${form.topic}\n${form.message}${
      form.contact.trim() ? `\nReach me on: ${form.contact}` : ""
    }`;
    window.open(whatsappUrl(text), "_blank", "noopener,noreferrer");
  }

  return (
    <form className="card min-w-0 flex-[1_1_560px] px-[34px] py-10 max-sm:px-5" onSubmit={submit} noValidate>
      <h3 className="disp mb-[26px] text-[34px] font-black uppercase">Send us a message</h3>
      <div className="flex flex-wrap gap-5">
        <div className="flex-[1_1_240px]">
          <label className="lb" htmlFor="f-name">Your name</label>
          <input className="fi" id="f-name" type="text" autoComplete="name" placeholder="Your name" value={form.name} onChange={set("name")} aria-invalid={Boolean(error) && !form.name.trim()} />
        </div>
        <div className="flex-[1_1_240px]">
          <label className="lb" htmlFor="f-email">WhatsApp or email</label>
          <input className="fi" id="f-email" type="text" placeholder="How can we reach you?" value={form.contact} onChange={set("contact")} />
        </div>
        <div className="flex-[1_1_100%]">
          <label className="lb" htmlFor="f-topic">What&apos;s it about?</label>
          <select className="fi" id="f-topic" value={form.topic} onChange={set("topic")}>
            {topics.map((t) => <option key={t}>{t}</option>)}
          </select>
        </div>
        <div className="flex-[1_1_100%]">
          <label className="lb" htmlFor="f-msg">Message</label>
          <textarea className="fi" id="f-msg" placeholder="Tell us what you're looking for…" value={form.message} onChange={set("message")} aria-invalid={Boolean(error) && !form.message.trim()} />
        </div>
      </div>
      {error && <p className="mt-3 text-sm font-semibold text-red-400" role="alert">{error}</p>}
      <Button variant="orange" block className="mt-[26px]" type="submit">Send message</Button>
      <p className="mt-3 text-center text-[13px] text-muted">Opens WhatsApp with your message ready to send.</p>
    </form>
  );
}
