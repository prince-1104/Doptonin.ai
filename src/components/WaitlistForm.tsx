"use client";

import { FormEvent, useState } from "react";
import { Stage } from "@/components/Stage";
import { waitlist } from "@/lib/content";

export function WaitlistForm() {
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [error, setError] = useState("");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("submitting");
    setError("");

    const data = new FormData(event.currentTarget);
    const email = String(data.get("email") ?? "").trim();

    try {
      const response = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      if (!response.ok) {
        const body = (await response.json().catch(() => null)) as { error?: string } | null;
        throw new Error(body?.error ?? "Could not join the waitlist.");
      }

      setStatus("success");
      window.dispatchEvent(new Event("device:confirm"));
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Could not join the waitlist.");
    }
  }

  return (
    <section id="waitlist" aria-label={waitlist.label} data-pose="assembled" className="shell pb-28 pt-16 md:pb-40 md:pt-24">
      <Stage className="mx-auto h-[300px] max-w-[560px] md:h-[400px]" />
      <div className="mx-auto mt-6 flex max-w-[60rem] flex-col items-center text-center">
        <h2 className="display-xl">
          {waitlist.headline}
        </h2>
        <p className="prose-lg mt-6">{waitlist.body}</p>

        {status === "success" ? (
          <p role="status" className="display mt-10 max-w-[28rem] text-2xl leading-tight">
            {waitlist.success}
          </p>
        ) : (
          <form onSubmit={onSubmit} className="mt-10 flex w-full max-w-[36rem] flex-col gap-3 sm:flex-row">
            <label className="sr-only" htmlFor="waitlist-email">
              Email
            </label>
            <input
              id="waitlist-email"
              name="email"
              type="email"
              required
              autoComplete="email"
              placeholder={waitlist.placeholder}
              className="field"
            />
            <button
              type="submit"
              className="btn btn-solid shrink-0"
              disabled={status === "submitting"}
            >
              {status === "submitting" ? "Joining…" : waitlist.cta}
            </button>
          </form>
        )}

        {status === "error" ? (
          <p className="mt-4 font-semibold text-[#ff9bab]" role="alert">
            {error}
          </p>
        ) : null}
      </div>
    </section>
  );
}
