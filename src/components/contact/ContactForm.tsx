"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

type Status = "idle" | "sending" | "sent";

interface FieldProps {
  id: string;
  label: string;
  required?: boolean;
  children: (props: {
    id: string;
    onFocus: () => void;
    onBlur: () => void;
    onChange: (
      e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>,
    ) => void;
    className: string;
  }) => React.ReactNode;
}

/**
 * Invisible until focused: the label floats up and a 1px limestone
 * line draws in along the bottom edge. No box, no shadow, no radius.
 */
function Field({ id, label, required, children }: FieldProps) {
  const [focused, setFocused] = useState(false);
  const [filled, setFilled] = useState(false);
  const floated = focused || filled;

  return (
    <div className="field relative border-b border-rule pt-6">
      <motion.label
        htmlFor={id}
        className={cn(
          "pointer-events-none absolute left-0 origin-left font-body text-sm font-light",
          floated ? "text-limestone" : "text-stone-dim",
        )}
        animate={{
          y: floated ? -2 : 22,
          scale: floated ? 0.78 : 1,
        }}
        transition={{ duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
      >
        {label}
        {required && <span aria-hidden="true"> *</span>}
      </motion.label>
      {children({
        id,
        onFocus: () => setFocused(true),
        onBlur: () => setFocused(false),
        onChange: (e) => setFilled(e.target.value.trim().length > 0),
        className:
          "w-full bg-transparent py-3 font-body text-base font-light text-stone outline-none placeholder:text-transparent focus:outline-none",
      })}
      <span className="field-line" aria-hidden="true" />
    </div>
  );
}

const PROJECT_TYPES = [
  "Residential",
  "Commercial",
  "Cultural / Institutional",
  "Interiors",
  "Adaptive Reuse",
  "Hospitality",
  "Other",
];

const BUDGETS = [
  "Under ₹1 Cr",
  "₹1 – 3 Cr",
  "₹3 – 10 Cr",
  "₹10 – 50 Cr",
  "Above ₹50 Cr",
  "Prefer not to say",
];

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [dots, setDots] = useState(0);
  const timers = useRef<Array<ReturnType<typeof setTimeout>>>([]);

  useEffect(() => {
    if (status !== "sending") return;
    const id = setInterval(() => setDots((d) => (d + 1) % 4), 280);
    return () => clearInterval(id);
  }, [status]);

  useEffect(() => {
    const pending = timers.current;
    return () => pending.forEach(clearTimeout);
  }, []);

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status !== "idle") return;
    setStatus("sending");
    timers.current.push(setTimeout(() => setStatus("sent"), 1800));
  };

  const selectClass =
    "w-full appearance-none bg-transparent py-3 font-body text-base font-light text-stone outline-none [&>option]:bg-void-lifted [&>option]:text-stone";

  return (
    <form onSubmit={onSubmit} aria-label="Project enquiry" noValidate={false}>
      <div className="grid gap-10 sm:grid-cols-2">
        <Field id="name" label="Name" required>
          {(p) => <input {...p} name="name" type="text" required autoComplete="name" />}
        </Field>
        <Field id="organisation" label="Organisation">
          {(p) => <input {...p} name="organisation" type="text" autoComplete="organization" />}
        </Field>
        <Field id="project-type" label="Project type" required>
          {(p) => (
            <select {...p} name="projectType" required className={selectClass} defaultValue="">
              <option value="" disabled hidden />
              {PROJECT_TYPES.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          )}
        </Field>
        <Field id="location" label="Project location">
          {(p) => <input {...p} name="location" type="text" />}
        </Field>
        <Field id="budget" label="Budget range">
          {(p) => (
            <select {...p} name="budget" className={selectClass} defaultValue="">
              <option value="" disabled hidden />
              {BUDGETS.map((b) => (
                <option key={b} value={b}>
                  {b}
                </option>
              ))}
            </select>
          )}
        </Field>
        <div className="sm:col-span-2">
          <Field id="message" label="Tell us about the site, and about you" required>
            {(p) => <textarea {...p} name="message" rows={5} required className={cn(p.className, "resize-none")} />}
          </Field>
        </div>
      </div>

      <button
        type="submit"
        disabled={status !== "idle"}
        className={cn(
          "mt-14 w-full px-8 py-5 font-body text-sm font-normal uppercase tracking-[0.18em] transition-colors duration-300",
          status === "sent"
            ? "bg-brass text-stone"
            : "bg-limestone text-void hover:bg-brass hover:text-stone",
        )}
      >
        {status === "idle" && "Send the first question"}
        {status === "sending" && (
          <span className="font-mono tracking-[0.3em]">
            SENDING{"  ·".repeat(dots)}
          </span>
        )}
        {status === "sent" && <span className="font-mono tracking-[0.3em]">✓ MESSAGE SENT</span>}
      </button>

      <p aria-live="polite" className="sr-only">
        {status === "sent" ? "Your message has been sent." : ""}
      </p>
    </form>
  );
}
