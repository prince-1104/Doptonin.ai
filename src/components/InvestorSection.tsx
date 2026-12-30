"use client";

import { FormEvent, useState } from "react";
import { Glass } from "@/components/Glass";
import { Stage } from "@/components/Stage";
import { brand, investors } from "@/lib/content";

const mailtoHref = `mailto:${brand.email}?subject=${encodeURIComponent(investors.mailtoSubject)}`;

export function InvestorSection() {
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [error, setError] = useState("");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("submitting");
    setError("");

    const data = new FormData(event.currentTarget);
    const payload = {
      name: String(data.get("name") ?? "").trim(),
      email: String(data.get("email") ?? "").trim(),
      message: String(data.get("message") ?? "").trim(),
    };

    try {
      const response = await fetch("/api/investors", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        const body = (await response.json().catch(() => null)) as { error?: string } | null;
        throw new Error(body?.error ?? "Could not send the request.");
      }

      setStatus("success");
      window.dispatchEvent(new Event("device:confirm"));
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Could not send the request.");
    }
  }

  return (
    <section id="investors" aria-label={investors.label} data-pose="investors" className="shell py-16 md:py-24">
      {/* The device stands behind this pane, sharp above its edge and frosted below it. */}
      <Stage className="-mb-[150px] h-[300px] md:-mb-[270px] md:ml-[4%] md:h-[470px] md:w-[46%]" />
      <Glass className="grid gap-10 px-6 py-10 sm:px-10 md:gap-16 md:p-14 lg:grid-cols-2">
        <div>
          <h2 className="display text-[clamp(2rem,3.6vw,3.3rem)] leading-[1.07]">
            {investors.headline}
          </h2>
          <p className="mt-6 max-w-[34rem] text-lg leading-relaxed text-ink/85">{investors.body}</p>
          <p className="mt-6">
            Prefer email?{" "}
            <a href={mailtoHref} className="font-semibold underline underline-offset-4 hover:no-underline">
              {brand.email}
            </a>
          </p>
        </div>

        <div>
          {status === "success" ? (
            <p role="status" className="display text-3xl leading-tight">
              {investors.success}
            </p>
          ) : (
            <form onSubmit={onSubmit} className="space-y-5">
              <label className="block">
                <span className="mb-2 block font-medium">Name</span>
                <input name="name" type="text" required autoComplete="name" className="field" />
              </label>
              <label className="block">
                <span className="mb-2 block font-medium">Email</span>
                <input
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  className="field"
                />
              </label>
              <label className="block">
                <span className="mb-2 block font-medium">
                  Message
                </span>
                <textarea name="message" required rows={4} className="field resize-y" />
              </label>
              {status === "error" ? (
                <p className="font-semibold text-[#ff9bab]" role="alert">
                  {error}
                </p>
              ) : null}
              <button type="submit" className="btn btn-solid w-full sm:w-auto" disabled={status === "submitting"}>
                {status === "submitting" ? "Sending…" : investors.cta}
              </button>
            </form>
          )}
        </div>
      </Glass>
    </section>
  );
}
