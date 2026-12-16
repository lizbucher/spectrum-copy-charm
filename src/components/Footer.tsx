import { Facebook, Instagram, Youtube } from "lucide-react";
import logo from "@/assets/logo.jpg";

const footerLinks = [
  { label: "Home", href: "/" },
  { label: "Videos", href: "/watch" },
  { label: "Audio", href: "/listen" },
  { label: "Blog", href: "/blog" },
  { label: "Autism Quiz", href: "/autism-quiz" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/#contact" },
];

// TikTok has no lucide brand icon, so this is a small inline SVG in the same 24x24 style.
const TikTokIcon = ({ size = 16 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" />
  </svg>
);

const socialLinks = [
  { icon: Youtube, href: "https://www.youtube.com/@femmeonthespectrum", label: "YouTube" },
  { icon: TikTokIcon, href: "https://www.tiktok.com/@femmeonthespectrum", label: "TikTok" },
  { icon: Instagram, href: "https://www.instagram.com/femme_onthe_spectrum/", label: "Instagram" },
  { icon: Facebook, href: "https://www.facebook.com/215984134929037", label: "Facebook" },
];

const Footer = () => {
  return (
    <footer className="bg-foreground text-primary-foreground">
      <div className="max-w-6xl mx-auto px-6 md:px-12 lg:px-20 py-12 md:py-16">
        <div className="grid md:grid-cols-3 gap-10 items-start">
          {/* Logo & tagline */}
          <div>
            <img src={logo} alt="Femme on the Spectrum" className="h-20 md:h-24 w-auto mb-4 rounded-lg" />
            <p className="text-sm text-primary-foreground/60 font-body leading-relaxed">
              A podcast for women who were told they're "too much" — and are finally realizing they were always just right.
            </p>
          </div>

          {/* Site links */}
          <div>
            <h4 className="text-sm font-display font-bold uppercase tracking-wider mb-4">Quick Links</h4>
            <nav className="flex flex-col gap-2">
              {footerLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="text-sm font-body text-primary-foreground/60 hover:text-primary transition-colors w-fit"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Social & copyright */}
          <div>
            <h4 className="text-sm font-display font-bold uppercase tracking-wider mb-4">Connect</h4>
            <div className="flex gap-3 mb-6">
              {socialLinks.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-full bg-primary-foreground/10 flex items-center justify-center text-primary-foreground/60 hover:bg-primary hover:text-primary-foreground transition-colors"
                >
                  <s.icon size={16} />
                </a>
              ))}
            </div>
            <p className="text-xs font-body text-primary-foreground/40">
              © {new Date().getFullYear()} Femme on the Spectrum. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
