"use client";

import { useState, type FormEvent } from "react";

export default function ContactForm() {
  const [sent, setSent] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSent(true);
    event.currentTarget.reset();
  }

  const inputClass =
    "w-full rounded-lg border border-gray-300 p-3 outline-none focus:border-orange-500";

  return (
    <form onSubmit={handleSubmit} className="space-y-4 rounded-2xl border border-gray-200 bg-white p-6">
      <div className="grid gap-4 sm:grid-cols-2">
        <input name="name" required placeholder="Your name" className={inputClass} />
        <input name="email" type="email" required placeholder="you@example.com" className={inputClass} />
      </div>
      <textarea name="message" required rows={5} placeholder="Your message..." className={inputClass} />

      <button
        type="submit"
        className="w-full rounded-lg bg-orange-500 py-3 font-semibold text-white transition hover:bg-orange-600"
      >
        Send Message
      </button>

      {sent && <p className="text-center text-green-600">Thank you! Your message has been sent.</p>}
    </form>
  );
}
