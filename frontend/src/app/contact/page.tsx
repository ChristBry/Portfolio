"use client";

import { useState, type SubmitEvent } from "react";
import { AnimatePresence, motion, MotionConfig } from "motion/react";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  AlertCircleIcon,
  CheckmarkCircle02Icon,
  Loading03Icon,
  Mail01Icon,
  Sent02Icon,
} from "@hugeicons/core-free-icons";
import { SocialLinks } from "@/components/ui/SocialLinks";

const orbs = [
  {
    className: "-left-32 top-0 h-96 w-96 bg-brand-400/25 dark:bg-brand-500/10",
    animate: { x: [0, 30, -10, 0], y: [0, 25, -15, 0], scale: [1, 1.08, 0.96, 1] },
    duration: 20,
  },
  {
    className: "-right-24 bottom-0 h-80 w-80 bg-brand-600/20 dark:bg-brand-400/10",
    animate: { x: [0, -25, 15, 0], y: [0, 30, -10, 0], scale: [1, 0.92, 1.05, 1] },
    duration: 24,
  },
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};

const item = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } },
};

const services = [
  "Développement web (frontend / backend)",
  "Applications mobiles",
  "Systèmes d'information & réseaux",
  "Conseil & gestion de projet",
  "Autre demande",
];

const fieldClass =
  "w-full rounded-xl border border-foreground/15 bg-background px-4 py-2.5 text-sm text-foreground placeholder:text-foreground/40 transition-colors focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20";

type Status = "idle" | "submitting" | "success" | "error";

export default function ContactPage() {
  const [status, setStatus] = useState<Status>("idle");

  async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("submitting");

    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());

    if (data.hp) {
      setStatus("success");
      return;
    }

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!response.ok) throw new Error("request-failed");

      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  return (
    <MotionConfig reducedMotion="user">
      <section className="relative isolate overflow-hidden bg-background">
        <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,var(--color-brand-500)_1px,transparent_0)] bg-[size:32px_32px] opacity-[0.15] dark:opacity-[0.07]" />

          {orbs.map((orb, index) => (
            <motion.div
              key={index}
              className={`absolute rounded-full blur-3xl ${orb.className}`}
              animate={orb.animate}
              transition={{ duration: orb.duration, repeat: Infinity, ease: "easeInOut" }}
            />
          ))}

          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background" />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-2xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <motion.div
            variants={container}
            initial="hidden"
            animate="show"
            className="text-center"
          >
            <motion.p variants={item} className="text-accent">
              Contact
            </motion.p>
            <motion.h1 variants={item} className="mt-4">
              Discutons de votre projet
            </motion.h1>
            <motion.p variants={item} className="mx-auto mt-4 max-w-md text-base text-foreground/70">
              Une question, une opportunité, un projet en tête ? Écrivez-moi, je réponds rapidement.
            </motion.p>

            <motion.div variants={item} className="mt-6 flex flex-col items-center gap-3">
              <a
                href="mailto:tchajipchrist23@gmail.com"
                className="inline-flex items-center gap-1.5 text-sm text-foreground/70 transition-colors hover:text-brand-600"
              >
                <HugeiconsIcon icon={Mail01Icon} size={16} strokeWidth={1.75} />
                tchajipchrist23@gmail.com
              </a>
              <SocialLinks />
            </motion.div>
          </motion.div>

          <motion.div
            variants={item}
            initial="hidden"
            animate="show"
            className="relative mt-10 overflow-hidden rounded-2xl border border-foreground/10 bg-foreground/[0.02] p-6 shadow-xl sm:p-8"
          >
            <AnimatePresence mode="wait">
              {status === "success" ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.4 }}
                  className="flex flex-col items-center gap-3 py-10 text-center"
                >
                  <span className="inline-flex size-14 items-center justify-center rounded-full bg-brand-50 text-brand-600 dark:bg-white/10 dark:text-brand-400">
                    <HugeiconsIcon icon={CheckmarkCircle02Icon} size={30} strokeWidth={1.75} />
                  </span>
                  <h4>Message envoyé</h4>
                  <p className="max-w-xs text-sm text-foreground/70">
                    Merci pour votre message, je vous recontacterai très bientôt.
                  </p>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.4 }}
                  onSubmit={handleSubmit}
                  className="space-y-5"
                >
                  <input
                    type="text"
                    name="hp"
                    tabIndex={-1}
                    autoComplete="off"
                    className="hidden"
                    aria-hidden="true"
                  />

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="prenom" className="mb-1.5 block text-sm font-medium text-foreground/80">
                        Prénom
                      </label>
                      <input id="prenom" name="prenom" type="text" required className={fieldClass} />
                    </div>
                    <div>
                      <label htmlFor="nom" className="mb-1.5 block text-sm font-medium text-foreground/80">
                        Nom
                      </label>
                      <input id="nom" name="nom" type="text" required className={fieldClass} />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-foreground/80">
                      Email
                    </label>
                    <input id="email" name="email" type="email" required className={fieldClass} />
                  </div>

                  <div>
                    <label htmlFor="service" className="mb-1.5 block text-sm font-medium text-foreground/80">
                      Service
                    </label>
                    <select id="service" name="service" required defaultValue="" className={fieldClass}>
                      <option value="" disabled>
                        Sélectionnez un service
                      </option>
                      {services.map((service) => (
                        <option key={service} value={service}>
                          {service}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="message" className="mb-1.5 block text-sm font-medium text-foreground/80">
                      Message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={5}
                      required
                      className={`${fieldClass} resize-none`}
                    />
                  </div>

                  {status === "error" && (
                    <p className="flex items-center gap-1.5 text-sm text-red-600 dark:text-red-400">
                      <HugeiconsIcon icon={AlertCircleIcon} size={16} strokeWidth={1.75} />
                      Une erreur est survenue. Réessayez ou écrivez-moi directement par email.
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={status === "submitting"}
                    className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-brand-500 px-6 text-sm font-medium text-brand-950 transition-colors hover:bg-brand-600 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {status === "submitting" ? (
                      <>
                        <motion.span
                          animate={{ rotate: 360 }}
                          transition={{ duration: 0.8, repeat: Infinity, ease: "linear" }}
                          className="inline-flex"
                        >
                          <HugeiconsIcon icon={Loading03Icon} size={18} strokeWidth={2} />
                        </motion.span>
                        Envoi en cours…
                      </>
                    ) : (
                      <>
                        Envoyer le message
                        <HugeiconsIcon icon={Sent02Icon} size={18} strokeWidth={1.75} />
                      </>
                    )}
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>
    </MotionConfig>
  );
}
