"use client";
import { useState } from "react";
import { motion } from "motion/react";
import { FaArrowRight } from "react-icons/fa6";
import Icon from "./Icon";
import SectionTitle from "./SectionTitle";
import content, { site, activeSocials } from "@/lib/content";

const ACCESS_KEY = process.env.NEXT_PUBLIC_W3FORMS_ACCESS_KEY;

const field =
  "w-full rounded-lg border border-line bg-surface p-3 text-ink outline-none transition-colors placeholder:text-muted focus:border-brand";

export default function Contact() {
  const { contact } = content;
  const f = contact.form;
  const [status, setStatus] = useState("idle"); // idle | sending | success | error

  // Direct contact rows, then any social profiles that have a URL (email is already listed).
  const links = [
    { name: site.email, icon: "email", url: `mailto:${site.email}` },
    site.phone && { name: site.phone, icon: "phone", url: `tel:${site.phone.replace(/\s/g, "")}` },
    { name: site.location, icon: "location" },
    ...activeSocials.filter((s) => s.icon !== "email"),
  ].filter(Boolean);

  const onSubmit = async (e) => {
    e.preventDefault();
    if (status === "sending") return;
    const form = e.currentTarget;
    const data = new FormData(form);
    if (data.get("botcheck")) return; // honeypot

    // No Web3Forms key yet: hand the message to the visitor's email app.
    if (!ACCESS_KEY) {
      const subject = encodeURIComponent(`Portfolio enquiry from ${data.get("name")}`);
      const body = encodeURIComponent(`${data.get("message")}\n\n${data.get("name")} <${data.get("email")}>`);
      window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`;
      return;
    }

    setStatus("sending");
    data.append("access_key", ACCESS_KEY);
    data.append("subject", `Portfolio enquiry from ${data.get("name")}`);
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { Accept: "application/json" },
        body: data,
      });
      if (!res.ok) throw new Error(String(res.status));
      form.reset();
      setStatus("success");
    } catch {
      setStatus("error");
    }
  };

  return (
    <section id="contact" aria-labelledby="contact-title" className="container-page scroll-mt-20 py-20">
      <SectionTitle id="contact-title" subtitle={contact.subtitle}>
        {contact.heading}
      </SectionTitle>

      <div className="mx-auto mt-12 grid max-w-4xl items-start gap-10 md:grid-cols-[auto_1fr]">
        <motion.ul
          initial={{ x: -40, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col gap-5"
        >
          {links.map(({ name, icon, url }) => {
            const inner = (
              <>
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full border border-line text-lg transition-colors duration-300 group-hover:border-brand group-hover:bg-brand group-hover:text-brand-ink">
                  <Icon name={icon} />
                </span>
                <span className="break-all transition-transform duration-300 group-hover:translate-x-1">{name}</span>
              </>
            );
            return (
              <li key={name}>
                {url ? (
                  <a
                    href={url}
                    {...(url.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="group flex items-center gap-4"
                  >
                    {inner}
                  </a>
                ) : (
                  <div className="group flex items-center gap-4">{inner}</div>
                )}
              </li>
            );
          })}
        </motion.ul>

        <motion.form
          initial={{ x: 40, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          onSubmit={onSubmit}
          className="w-full"
        >
          <input type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
          <div className="mb-6 flex flex-col gap-5">
            <label className="sr-only" htmlFor="c-name">{f.namePlaceholder}</label>
            <input id="c-name" name="name" type="text" required autoComplete="name" placeholder={f.namePlaceholder} className={field} />
            <label className="sr-only" htmlFor="c-email">{f.emailPlaceholder}</label>
            <input id="c-email" name="email" type="email" required autoComplete="email" placeholder={f.emailPlaceholder} className={field} />
            <label className="sr-only" htmlFor="c-message">{f.messagePlaceholder}</label>
            <textarea id="c-message" name="message" rows={6} required placeholder={f.messagePlaceholder} className={`${field} resize-y`} />
          </div>

          <button
            type="submit"
            disabled={status === "sending"}
            className="btn-primary rounded-full px-8 py-3.5 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {status === "sending" ? f.sendingLabel : f.submitLabel} <FaArrowRight aria-hidden="true" />
          </button>

          <p role="status" aria-live="polite" className="mt-4 text-sm">
            {status === "success" && <span className="text-brand">{f.successMessage}</span>}
            {status === "error" && <span className="text-accent">{f.errorMessage}</span>}
          </p>
        </motion.form>
      </div>
    </section>
  );
}
