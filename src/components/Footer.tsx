import { Instagram, Mail, Phone } from "lucide-react";
import { ZOMATO } from "@/data/menu";

const PHONE = "+91 95000 12345";
const PHONE_TEL = "+919500012345";
const EMAIL = "soulbydair@gmail.com";
const INSTAGRAM = "https://www.instagram.com/soul_by_dair/";

const Footer = () => (
  <footer className="relative border-t border-border bg-rangoon">
    <div className="max-w-7xl mx-auto px-6 lg:px-10 py-12 sm:py-16 grid grid-cols-1 md:grid-cols-4 gap-10">
      <div className="md:col-span-2">
        <div className="font-display text-3xl tracking-[0.18em] text-celeste">SOUL</div>
        <div className="font-serif italic text-xs tracking-[0.3em] text-sandstone -mt-1">
          by DAIR
        </div>
        <p className="text-celeste/60 mt-6 max-w-md leading-relaxed text-sm sm:text-base">
          Smash burgers, southern fried chicken, loaded fries and indulgent
          shakes — crafted with passion and served with soul.
        </p>

        <div className="mt-6 flex items-center gap-3">
          <a
            href={INSTAGRAM}
            target="_blank"
            rel="noreferrer"
            aria-label="Instagram"
            className="inline-flex items-center justify-center w-10 h-10 border border-gold/40 text-gold hover:bg-gold hover:text-rangoon transition-colors"
          >
            <Instagram className="h-4 w-4" />
          </a>
          <a
            href={`mailto:${EMAIL}`}
            aria-label="Email"
            className="inline-flex items-center justify-center w-10 h-10 border border-gold/40 text-gold hover:bg-gold hover:text-rangoon transition-colors"
          >
            <Mail className="h-4 w-4" />
          </a>
          <a
            href={`tel:${PHONE_TEL}`}
            aria-label="Phone"
            className="inline-flex items-center justify-center w-10 h-10 border border-gold/40 text-gold hover:bg-gold hover:text-rangoon transition-colors"
          >
            <Phone className="h-4 w-4" />
          </a>
        </div>
      </div>

      <div>
        <p className="text-[10px] tracking-[0.4em] uppercase text-gold mb-4">Visit</p>
        <p className="text-celeste/70 text-sm leading-relaxed">
          Thousand Lights<br />
          12 PM – 4 AM
        </p>
      </div>

      <div>
        <p className="text-[10px] tracking-[0.4em] uppercase text-gold mb-4">Contact</p>
        <ul className="space-y-2 text-sm">
          <li>
            <a className="text-celeste/70 hover:text-gold transition-colors break-all" href={`tel:${PHONE_TEL}`}>
              {PHONE}
            </a>
          </li>
          <li>
            <a className="text-celeste/70 hover:text-gold transition-colors break-all" href={`mailto:${EMAIL}`}>
              {EMAIL}
            </a>
          </li>
          <li>
            <a className="text-celeste/70 hover:text-gold transition-colors" href={INSTAGRAM} target="_blank" rel="noreferrer">
              @soul_by_dair
            </a>
          </li>
          <li>
            <a className="text-celeste/70 hover:text-gold transition-colors" href={ZOMATO} target="_blank" rel="noreferrer">Order on Zomato</a>
          </li>
        </ul>
      </div>
    </div>

    <div className="border-t border-border">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-6 flex flex-col md:flex-row items-center justify-between gap-3 text-center md:text-left">
        <p className="text-xs text-celeste/40 tracking-wider">
          © {new Date().getFullYear()} SOUL by DAIR. All rights reserved.
        </p>
        <p className="text-[10px] tracking-[0.3em] uppercase text-sandstone">
          Crafted with soul.
        </p>
      </div>
    </div>
  </footer>
);

export default Footer;
