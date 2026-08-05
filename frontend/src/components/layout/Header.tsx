"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { HugeiconsIcon } from "@hugeicons/react";
import { Cancel01Icon, Menu01Icon } from "@hugeicons/core-free-icons";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { LanguageSwitcher } from "@/components/ui/LanguageSwitcher";

const navItems = [
    { href: "/", key: "home" },
    { href: "/about", key: "about" },
    { href: "/projects", key: "projects" },
    { href: "/blog", key: "blog" },
    { href: "/contact", key: "contact" },
] as const;

function isNavItemActive(pathname: string, href: string) {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
}

export function Header() {
    const { t } = useTranslation();
    const pathname = usePathname();
    const [mobileOpen, setMobileOpen] = useState(false);

    const logoSrc = "/images/Logo.png";

    return (
        <header className="sticky top-5 z-50 backdrop-blur">
            <div className="mx-auto grid h-16 max-w-6xl grid-cols-2 items-center gap-4 px-4 sm:px-6 md:grid-cols-[1fr_auto_1fr] lg:px-8">
                <Link
                    href="/"
                    className="flex shrink-0 items-center justify-self-start"
                    onClick={() => setMobileOpen(false)}
                >
                    <Image
                        src={logoSrc}
                        alt="Bryan TCHAJIP"
                        width={160}
                        height={52}
                        priority
                        className="h-13 w-40"
                    />
                </Link>

                <nav className="hidden items-center dark:bg-white/10 shadow-sm shadow-black/10 rounded-full p-4 gap-8 justify-self-center bg-white border border-black/10 dark:border-white/10 md:flex">
                    {navItems.map((item) => {
                        const isActive = isNavItemActive(pathname, item.href);
                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                className={`relative text-sm font-semibold transition-colors ${isActive ? "text-brand-600 border-b" : "text-foreground/70 hover:text-foreground"
                                    }`}
                            >
                                {t(`nav.${item.key}`)}
                                
                            </Link>
                        );
                    })}
                </nav>

                <div className="flex items-center justify-self-end gap-1">
                    <div className="hidden items-center gap-5 md:flex">
                        <LanguageSwitcher />
                        <ThemeToggle />
                    </div>

                    <button
                        type="button"
                        onClick={() => setMobileOpen((open) => !open)}
                        aria-label={mobileOpen ? t("actions.closeMenu") : t("actions.openMenu")}
                        aria-expanded={mobileOpen}
                        className="inline-flex size-9 items-center justify-center rounded-full text-foreground/70 transition-colors hover:bg-brand-50 hover:text-brand-700 dark:hover:bg-white/10 md:hidden"
                    >
                        <HugeiconsIcon
                            icon={mobileOpen ? Cancel01Icon : Menu01Icon}
                            size={22}
                            strokeWidth={1.75}
                        />
                    </button>
                </div>
            </div>

            {mobileOpen && (
                <nav className="border-t border-black/5 px-4 py-3 dark:border-white/10 md:hidden">
                    <ul className="flex flex-col gap-1">
                        {navItems.map((item) => {
                            const isActive = isNavItemActive(pathname, item.href);
                            return (
                                <li key={item.href}>
                                    <Link
                                        href={item.href}
                                        onClick={() => setMobileOpen(false)}
                                        className={`block rounded-lg px-3 py-2 text-sm font-medium transition-colors ${isActive
                                                ? "bg-brand-50 text-brand-700"
                                                : "text-foreground/70 hover:bg-brand-50 hover:text-brand-700"
                                            }`}
                                    >
                                        {t(`nav.${item.key}`)}
                                    </Link>
                                </li>
                            );
                        })}
                    </ul>
                    <div className="mt-3 flex items-center gap-1 border-t border-black/5 pt-3 dark:border-white/10">
                        <LanguageSwitcher />
                        <ThemeToggle />
                    </div>
                </nav>
            )}
        </header>
    );
}
