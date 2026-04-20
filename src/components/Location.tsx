import { motion } from "framer-motion";
import { Instagram, Mail, Phone } from "lucide-react";

const PHONE = "+91 95000 12345";
const PHONE_TEL = "+919500012345";
const EMAIL = "soulbydair@gmail.com";
const INSTAGRAM = "https://www.instagram.com/soul_by_dair/";
const GOOGLE_MAPS = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent("SOUL by DAIR Nungambakkam Chennai")}`;
const APPLE_MAPS = `https://maps.apple.com/?q=${encodeURIComponent("SOUL by DAIR Nungambakkam Chennai")}`;

const ease = [0.22, 1, 0.36, 1] as const;

const Location = () => {
  return (
    <section id="location" className="relative py-20 sm:py-28 lg:py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <p className="text-[10px] tracking-[0.5em] uppercase text-gold mb-6">— Find Us</p>
          <h2 className="font-serif text-4xl sm:text-5xl md:text-7xl text-celeste leading-tight">
            In the heart of <span className="italic text-gradient-gold">the city</span>
          </h2>
          <div className="gold-line w-24 mx-auto mt-6" />
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-10 items-stretch">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, ease }}
            viewport={{ once: true }}
            className="lg:col-span-3 relative h-[320px] sm:h-[420px] lg:h-[460px] border border-gold/30 cinematic-shadow overflow-hidden"
          >
            <iframe
              title="SOUL by DAIR location"
              src="https://www.google.com/maps?q=SOUL%20by%20DAIR%20Nungambakkam%20Chennai&output=embed"
              className="w-full h-full grayscale-[0.3] contrast-[1.1] brightness-[0.85]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-rangoon/40 via-transparent to-rangoon/30" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, ease }}
            viewport={{ once: true }}
            className="lg:col-span-2 bg-card border border-border p-6 sm:p-8 md:p-10 flex flex-col justify-between"
          >
            <div>
              <p className="text-[10px] tracking-[0.4em] uppercase text-gold mb-4">Address</p>
              <p className="font-serif text-2xl text-celeste leading-snug">
                SOUL by DAIR
              </p>
              <p className="text-celeste/70 mt-2 leading-relaxed">
                Thousand Lights
              </p>

              <div className="gold-line w-16 my-6 sm:my-8" />

              <p className="text-[10px] tracking-[0.4em] uppercase text-gold mb-3">Hours</p>
              <p className="text-celeste/80">Mon – Sun · 12:00 PM – 4:00 AM</p>

              <div className="gold-line w-16 my-6 sm:my-8" />

              <p className="text-[10px] tracking-[0.4em] uppercase text-gold mb-4">Contact</p>
              <ul className="space-y-3">
                <li>
                  <a
                    href={`tel:${PHONE_TEL}`}
                    className="flex items-center gap-3 text-celeste/85 hover:text-gold transition-colors"
                  >
                    <Phone className="h-4 w-4 text-gold shrink-0" />
                    <span className="break-all">{PHONE}</span>
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${EMAIL}`}
                    className="flex items-center gap-3 text-celeste/85 hover:text-gold transition-colors"
                  >
                    <Mail className="h-4 w-4 text-gold shrink-0" />
                    <span className="break-all">{EMAIL}</span>
                  </a>
                </li>
                <li>
                  <a
                    href={INSTAGRAM}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-3 text-celeste/85 hover:text-gold transition-colors"
                  >
                    <Instagram className="h-4 w-4 text-gold shrink-0" />
                    <span>@soul_by_dair</span>
                  </a>
                </li>
              </ul>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-3">
              <a
                href={GOOGLE_MAPS}
                target="_blank"
                rel="noreferrer"
                className="text-center py-3 border border-gold/50 text-gold text-[10px] tracking-[0.3em] uppercase hover:bg-gold hover:text-rangoon transition-all"
              >
                Google Maps
              </a>
              <a
                href={APPLE_MAPS}
                target="_blank"
                rel="noreferrer"
                className="text-center py-3 bg-gold text-rangoon text-[10px] tracking-[0.3em] uppercase hover:gold-glow transition-all"
              >
                Apple Maps
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Location;
