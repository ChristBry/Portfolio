import { HugeiconsIcon } from "@hugeicons/react";
import { Facebook02Icon, GithubIcon, InstagramIcon, Linkedin02Icon, NewTwitterIcon, ThreadsIcon } from "@hugeicons/core-free-icons";

const socialLinks = [
  { name: "X", href: "https://x.com/christtchajip", icon: NewTwitterIcon },
  { name: "GitHub", href: "https://github.com/ChristBry", icon: GithubIcon },
  { name: "LinkedIn", href: "https://www.linkedin.com/in/bryan-tchajip", icon: Linkedin02Icon },
  { name: "Threads", href: "https://www.threads.com/@mc_bry_2xl?igshid=NTc4MTIwNjQ2YQ==", icon: ThreadsIcon },
  { name: "Facebook", href: "https://www.facebook.com/profile.php?id=61575537592751&mibextid=wwXIfr", icon: Facebook02Icon },
  { name: "Instagram", href: "https://www.instagram.com/mc_bry_2xl?igsh=MWZmajA1bjNncWNweA%3D%3D&utm_source=qr", icon: InstagramIcon },
];

export function SocialLinks({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      {socialLinks.map((social) => (
        <a
          key={social.name}
          href={social.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={social.name}
          title={social.name}
          className="inline-flex size-10 items-center justify-center text-foreground/70 transition-colors hover:border-brand-500/50 hover:text-brand-600"
        >
          <HugeiconsIcon icon={social.icon} size={22} strokeWidth={1.75} />
        </a>
      ))}
    </div>
  );
}
