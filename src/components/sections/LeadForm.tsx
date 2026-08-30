"use client";

import { useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { leadSchema } from "@/lib/lead";
import { track } from "@/lib/analytics";
import { buttonClass } from "@/components/ui/Button";
import { Icon } from "@/components/icons/Icon";

type Status = "idle" | "submitting" | "success" | "error";

const fieldClass =
  "w-full rounded-field border border-ink-200 bg-white px-4 py-3 text-sm text-ink-900 outline-none transition-colors placeholder:text-ink-500 focus:border-brand-500 focus:ring-2 focus:ring-brand-100";

function Required() {
  return (
    <span className="text-brand-700" aria-hidden>
      *
    </span>
  );
}

export function LeadForm() {
  const t = useTranslations("home.cta.form");
  const locale = useLocale();
  const [status, setStatus] = useState<Status>("idle");

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    const parsed = leadSchema.safeParse({ ...data, locale });
    if (!parsed.success) {
      setStatus("error");
      return;
    }

    setStatus("submitting");
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(parsed.data),
      });
      if (!res.ok) throw new Error(String(res.status));
      setStatus("success");
      form.reset();
      track("generate_lead");
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <p
        role="status"
        className="flex items-start gap-2 rounded-card border border-accent-600/30 bg-accent-50 px-5 py-4 text-sm text-accent-600"
      >
        <Icon name="check" size={18} className="mt-0.5 shrink-0" />
        {t("success")}
      </p>
    );
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-4" noValidate>
      {/* Honeypot */}
      <input
        type="text"
        name="company"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden
        className="hidden"
      />

      <label className="grid gap-1.5 text-sm font-medium text-ink-800">
        <span>
          {t("name")} <Required />
        </span>
        <input name="name" required autoComplete="name" className={fieldClass} />
      </label>

      <label className="grid gap-1.5 text-sm font-medium text-ink-800">
        <span>
          {t("phone")} <Required />
        </span>
        <input
          name="phone"
          type="tel"
          required
          inputMode="tel"
          autoComplete="tel"
          className={fieldClass}
        />
      </label>

      <label className="grid gap-1.5 text-sm font-medium text-ink-800">
        {t("businessType")}
        <input name="businessType" className={fieldClass} />
      </label>

      <label className="grid gap-1.5 text-sm font-medium text-ink-800">
        {t("message")}
        <textarea name="message" rows={3} className={fieldClass} />
      </label>

      {status === "error" ? (
        <p role="alert" className="text-sm font-medium text-brand-800">
          {t("error")}
        </p>
      ) : null}

      <button
        type="submit"
        disabled={status === "submitting"}
        className={buttonClass("primary", "lg", "w-full")}
      >
        {status === "submitting" ? t("submitting") : t("submit")}
      </button>
      <p className="text-center text-xs text-ink-500">{t("reassurance")}</p>
    </form>
  );
}
