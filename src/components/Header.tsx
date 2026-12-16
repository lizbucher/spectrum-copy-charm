import { useState } from "react";
import { Menu, X } from "lucide-react";
import logo from "@/assets/logo.jpg";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Videos", href: "/watch" },
  { label: "Audio", href: "/listen" },
  { label: "Blog", href: "/blog" },
  { label: "Autism quiz", href: "/autism-quiz" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

const Header = () => {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="absolute top-0 left-0 right-0 z-50 bg-transparent">
      <div className="flex items-center justify-between px-6 md:px-12 lg:px-20 py-4">
        <div className="min-w-0 flex-1" />
        <a href="/" className="flex shrink-0 items-center">
          <img src={logo} alt="Femme on the Spectrum" className="h-14 md:h-16 w-auto shrink-0" />
        </a>
        <nav className="hidden min-w-0 flex-1 items-center justify-end gap-5 md:flex lg:gap-8">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="whitespace-nowrap text-sm font-body font-medium text-foreground hover:text-primary transition-colors duration-300"
            >
              {link.label}
            </a>
          ))}
        </nav>
        <div className="flex min-w-0 flex-1 justify-end md:hidden">
          <button onClick={() => setMobileOpen(!mobileOpen)} className="text-foreground">
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>
      {mobileOpen && (
        <div className="md:hidden bg-background/95 backdrop-blur-sm px-6 pb-6">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="block py-3 text-sm font-body font-medium text-foreground hover:text-primary transition-colors"
              onClick={() => setMobileOpen(false)}
            >
              {link.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
};

export default Header;
