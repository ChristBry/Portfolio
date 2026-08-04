import Image from "next/image";
import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  Mail01Icon,
  Call02Icon,
  Location01Icon,
  ArrowRight02Icon,
} from "@hugeicons/core-free-icons";
import { SocialLinks } from "@/components/ui/SocialLinks";

const navItems = [
  { href: "/", label: "Accueil" },
  { href: "/about", label: "À propos" },
  { href: "/projects", label: "Projets" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
];

const contactItems = [
  { icon: Mail01Icon, label: "tchajipchrist23@gmail.com", href: "mailto:tchajipchrist23@gmail.com" },
  { icon: Call02Icon, label: "+237 691 958 735", href: "tel:+237691958735" },
  { icon: Location01Icon, label: "Douala, Cameroun", href: undefined },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative isolate overflow-hidden border-t border-foreground/10 bg-background">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_1px_1px,var(--color-brand-500)_1px,transparent_0)] bg-[size:32px_32px] opacity-[0.1] dark:opacity-[0.05]" />
      <div className="absolute -bottom-24 left-1/2 -z-10 h-72 w-72 -translate-x-1/2 rounded-full bg-brand-400/20 blur-3xl dark:bg-brand-500/10" />

      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr_1fr]">
          <div>
            <Link href="/" className="inline-flex items-center">
              <Image
                src="/images/Logo.png"
                alt="Bryan TCHAJIP"
                width={160}
                height={52}
                className="h-13 w-40"
              />
            </Link>
            <p className="mt-4 max-w-xs text-sm text-foreground/70">
              Développeur logiciel &amp; consultant IT, engagé pour faire entrer les
              nouvelles technologies dans le secteur aéronautique africain.
            </p>
            <div className="mt-6">
              <SocialLinks className="-ml-2" />
            </div>
          </div>

          <div>
            <h6 className="text-foreground/50">Navigation</h6>
            <ul className="mt-4 space-y-3">
              {navItems.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="group inline-flex items-center gap-1.5 text-sm text-foreground/70 transition-colors hover:text-brand-600"
                  >
                    <HugeiconsIcon
                      icon={ArrowRight02Icon}
                      size={14}
                      strokeWidth={2}
                      className="opacity-0 transition-opacity group-hover:opacity-100"
                    />
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h6 className="text-foreground/50">Contact</h6>
            <ul className="mt-4 space-y-3">
              {contactItems.map((contact) => (
                <li key={contact.label}>
                  {contact.href ? (
                    <a
                      href={contact.href}
                      className="flex items-center gap-2.5 text-sm text-foreground/70 transition-colors hover:text-brand-600"
                    >
                      <HugeiconsIcon icon={contact.icon} size={17} strokeWidth={1.75} />
                      {contact.label}
                    </a>
                  ) : (
                    <span className="flex items-center gap-2.5 text-sm text-foreground/70">
                      <HugeiconsIcon icon={contact.icon} size={17} strokeWidth={1.75} />
                      {contact.label}
                    </span>
                  )}
                </li>
              ))}
            </ul>
            <Link
              href="/contact"
              className="mt-6 inline-flex h-10 items-center justify-center rounded-full bg-brand-500 px-5 text-sm font-medium text-brand-950 transition-colors hover:bg-brand-600"
            >
              Me contacter
            </Link>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-3 border-t border-foreground/10 pt-6 text-xs text-foreground/50 sm:flex-row">
          <p>© {year} Bryan TCHAJIP. Tous droits réservés.</p>
          <p className="font-mono">Conçu &amp; développé avec React / Next.js</p>
        </div>
      </div>
    </footer>
  );
}
