"use client"

import { useState } from "react"

import { Field, inputClass } from "@/components/form-field"
import { SITE, whatsappLink } from "@/lib/site"

const TIMES = [
  "Morning (8:00 – 12:00)",
  "Afternoon (12:00 – 16:00)",
  "Evening (16:00 – 19:00)",
]

/** "Request a call": sends the request to the business on WhatsApp. */
export function CallbackForm() {
  const [link, setLink] = useState<string | null>(null)

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    const get = (k: string) => String(data.get(k) ?? "").trim()
    const topic = get("topic")
    const text = [
      `Hello ${SITE.name}, please call me back.`,
      "",
      `Name: ${get("name")}`,
      `Phone: ${get("phone")}`,
      `Best time: ${get("time")}`,
      topic ? `About: ${topic}` : null,
    ]
      .filter((line): line is string => line !== null)
      .join("\n")
    const url = whatsappLink(text)
    setLink(url)
    window.open(url, "_blank", "noopener,noreferrer")
  }

  if (link) {
    return (
      <div className="rounded-3xl border border-cocoa-900/8 bg-cream-50 p-8 text-center">
        <h3 className="font-display text-2xl font-semibold text-cocoa-900">
          Press send in WhatsApp
        </h3>
        <p className="mt-3 text-sm text-cocoa-700">
          Your request is written out in WhatsApp. Once you send it, we will
          call you at the time you chose.
        </p>
        <a
          href={link}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-flex rounded-full bg-copper-500 px-6 py-3 text-sm font-semibold text-white hover:bg-copper-600"
        >
          Open WhatsApp again
        </a>
      </div>
    )
  }

  return (
    <form
      onSubmit={onSubmit}
      className="grid gap-5 rounded-3xl border border-cocoa-900/8 bg-cream-50 p-7 md:p-9"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Your name" htmlFor="cb-name">
          <input
            id="cb-name"
            name="name"
            required
            autoComplete="name"
            className={inputClass}
          />
        </Field>
        <Field label="Phone number" htmlFor="cb-phone">
          <input
            id="cb-phone"
            name="phone"
            type="tel"
            required
            autoComplete="tel"
            placeholder="0803 000 0000"
            pattern="[+0-9 ()\-]{10,}"
            title="Enter a Nigerian phone number, e.g. 0803 000 0000"
            className={inputClass}
          />
        </Field>
      </div>
      <Field label="Best time to call" htmlFor="cb-time">
        <select id="cb-time" name="time" className={inputClass}>
          {TIMES.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
      </Field>
      <Field label="What is it about?" htmlFor="cb-topic" optional>
        <textarea
          id="cb-topic"
          name="topic"
          rows={3}
          placeholder="A wedding cake for 80 guests in March…"
          className={inputClass}
        />
      </Field>
      <button
        type="submit"
        className="mt-2 rounded-full bg-copper-500 px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-copper-600 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-copper-500"
      >
        Request a call
      </button>
    </form>
  )
}
