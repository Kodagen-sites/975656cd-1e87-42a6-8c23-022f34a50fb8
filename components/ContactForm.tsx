"use client";

import { useState } from "react";
import { MagneticButton } from "@/components/motion";

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="hairline-t pt-10">
        <p className="type-eyebrow text-fg/55 mb-4">Received</p>
        <p className="font-display text-2xl md:text-3xl tracking-tight max-w-md leading-snug">
          A note has reached the atelier. We reply within two working days.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      <FloatingField id="name" label="Name" type="text" required />
      <FloatingField id="email" label="Email" type="email" required />
      <FloatingField id="subject" label="Reason for writing" type="text" />
      <FloatingTextarea id="message" label="Message" required />
      <div className="pt-2">
        <MagneticButton variant="primary">Send the note</MagneticButton>
      </div>
      <p className="text-xs text-fg/55 max-w-md">
        We hold inquiries privately. The atelier does not share or sell contact details.
      </p>
    </form>
  );
}

function FloatingField({
  id,
  label,
  type = "text",
  required,
}: {
  id: string;
  label: string;
  type?: string;
  required?: boolean;
}) {
  const [val, setVal] = useState("");
  const filled = val.length > 0;
  return (
    <div className="relative">
      <input
        id={id}
        name={id}
        type={type}
        required={required}
        value={val}
        onChange={(e) => setVal(e.target.value)}
        className="peer w-full bg-transparent border-b border-fg/30 px-0 py-4 text-base focus:border-fg focus:outline-none transition-colors"
      />
      <label
        htmlFor={id}
        className={`absolute left-0 top-4 type-eyebrow text-fg/55 pointer-events-none transition-all duration-300 ${
          filled ? "-translate-y-6 scale-90 text-fg/80" : "peer-focus:-translate-y-6 peer-focus:scale-90 peer-focus:text-fg/80"
        }`}
      >
        {label}
      </label>
    </div>
  );
}

function FloatingTextarea({ id, label, required }: { id: string; label: string; required?: boolean }) {
  const [val, setVal] = useState("");
  const filled = val.length > 0;
  return (
    <div className="relative">
      <textarea
        id={id}
        name={id}
        required={required}
        rows={5}
        value={val}
        onChange={(e) => setVal(e.target.value)}
        className="peer w-full bg-transparent border-b border-fg/30 px-0 py-4 text-base focus:border-fg focus:outline-none resize-none transition-colors"
      />
      <label
        htmlFor={id}
        className={`absolute left-0 top-4 type-eyebrow text-fg/55 pointer-events-none transition-all duration-300 ${
          filled ? "-translate-y-6 scale-90 text-fg/80" : "peer-focus:-translate-y-6 peer-focus:scale-90 peer-focus:text-fg/80"
        }`}
      >
        {label}
      </label>
    </div>
  );
}
