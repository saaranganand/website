import { ArrowUpRightIcon } from "@/components/icons";
import { socialLinks } from "@/lib/site";

export const Footer = () => {
  return (
    <footer className="relative overflow-x-clip">
      <div className="container">
        <div className="border-t border-white/15 py-6 text-sm flex flex-col md:flex-row md:justify-between items-center gap-8">
          <div className="text-white/40">&copy; 2026. All rights reserved.</div>
          <nav className="flex flex-col md:flex-row items-center gap-8">
            {socialLinks.map((link) => (
              <a
                href={link.href}
                key={link.title}
                className="inline-flex items-center gap-1.5 hover:text-emerald-300"
              >
                <span className="font-semibold">{link.title}</span>
                <ArrowUpRightIcon className="size-4" />
              </a>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
};
