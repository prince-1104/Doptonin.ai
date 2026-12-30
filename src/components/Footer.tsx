import { LINKEDIN_URL } from "@/components/LinkedIn";
import { Logo } from "@/components/Logo";
import { brand, footer } from "@/lib/content";

export function Footer() {
  const links = [{ label: "LinkedIn", href: LINKEDIN_URL }, ...footer.socials];

  return (
    <footer className="relative z-10 border-t border-white/10 bg-night pb-[calc(2.5rem+env(safe-area-inset-bottom))] pt-10">
      <div className="shell flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
        <div>
          <Logo />
          <p className="mt-3 text-sm text-soft">
            {brand.tagline}. © {new Date().getFullYear()} {footer.copyrightName}
          </p>
        </div>
        <div className="flex flex-wrap gap-x-8 gap-y-1">
          {links.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="inline-flex min-h-11 items-center font-medium text-ink hover:text-teal"
              {...(item.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            >
              {item.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
