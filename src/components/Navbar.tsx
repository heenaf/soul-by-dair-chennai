
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

// Use the same logo assets from the Hero section
import soulLogo1 from "@/assets/soul-logo-1.png";
import soulLogo2 from "@/assets/soul-logo-2.png";

const links = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "menu", label: "Menu" },
  { id: "location", label: "Location" },
  { id: "contact", label: "Contact" },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const go = (id: string) => {
    setOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header
      className={cn(
        "fixed top-0 inset-x-0 z-50 transition-all duration-500",
        scrolled
          ? "backdrop-blur-md bg-rangoon/70 border-b border-border/60"
          : "bg-transparent"
      )}
    >
      <nav className="max-w-7xl mx-auto px-6 lg:px-10 h-20 flex items-center justify-between">
        {/* Brand logo */}
        <button
          onClick={() => go("home")}
          className="flex flex-col items-start justify-center group"
        >
          {/* <img
            src={soulLogo1}
            alt="SOUL"
            className="
              w-[92px]
              sm:w-[100px]
              md:w-[110px]
              h-auto
              object-contain
              transition-all
              duration-500
              group-hover:scale-[1.03]
              drop-shadow-[0_4px_18px_hsl(var(--shadow-gold)/0.25)]
            "
          /> */}
          <span className="font-display text-2xl tracking-[0.18em] text-celeste group-hover:text-gold transition-colors">
            SOUL
          </span>

          <img
            src={soulLogo2}
            alt="by DAIR"
            className="
              -mt-2
              ml-[2px]
              w-[34px]
              sm:w-[38px]
              md:w-[42px]
              h-auto
              object-contain
              brightness-110
              transition-all
              duration-500
              group-hover:translate-x-0.5
              drop-shadow-[0_2px_10px_hsl(var(--shadow-gold)/0.2)]
            "
          />
        </button>

        <ul className="hidden md:flex items-center gap-10">
          {links.map((l) => (
            <li key={l.id}>
              <button
                onClick={() => go(l.id)}
                className="text-xs tracking-[0.25em] uppercase text-celeste/80 hover:text-gold transition-colors relative group"
              >
                {l.label}
                <span className="absolute -bottom-2 left-0 w-0 h-px bg-gold transition-all duration-500 group-hover:w-full" />
              </button>
            </li>
          ))}
        </ul>

        <button
          onClick={() => go("menu")}
          className="hidden md:inline-flex items-center px-5 py-2.5 text-[10px] tracking-[0.3em] uppercase border border-gold/60 text-gold hover:bg-gold hover:text-rangoon transition-all duration-500"
        >
          Order Now
        </button>

        <button
          onClick={() => setOpen((v) => !v)}
          className="md:hidden text-celeste"
          aria-label="Menu"
        >
          <div className="space-y-1.5">
            <span
              className={cn(
                "block h-px w-6 bg-celeste transition-transform",
                open && "translate-y-[7px] rotate-45"
              )}
            />
            <span
              className={cn(
                "block h-px w-6 bg-celeste transition-opacity",
                open && "opacity-0"
              )}
            />
            <span
              className={cn(
                "block h-px w-6 bg-celeste transition-transform",
                open && "-translate-y-[7px] -rotate-45"
              )}
            />
          </div>
        </button>
      </nav>

      {/* Mobile menu */}
      <div
        className={cn(
          "md:hidden overflow-hidden transition-all duration-500 bg-rangoon/95 backdrop-blur-md",
          open ? "max-h-96 border-b border-border/60" : "max-h-0"
        )}
      >
        <ul className="px-6 py-6 space-y-4">
          {links.map((l) => (
            <li key={l.id}>
              <button
                onClick={() => go(l.id)}
                className="text-sm tracking-[0.25em] uppercase text-celeste/80 hover:text-gold transition-colors"
              >
                {l.label}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
};

export default Navbar;

