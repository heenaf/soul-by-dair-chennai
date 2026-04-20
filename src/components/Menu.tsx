import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { categories, ZOMATO, type Item } from "@/data/menu";
import { cn } from "@/lib/utils";

const ease = [0.22, 1, 0.36, 1] as const;

const Menu = () => {
  const [active, setActive] = useState(categories[0].id);
  const [orderFor, setOrderFor] = useState<Item | null>(null);

  const cat = categories.find((c) => c.id === active)!;

  return (
    <section id="menu" className="relative py-20 sm:py-28 lg:py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease }}
          viewport={{ once: true }}
          className="text-center mb-12 sm:mb-16"
        >
          <p className="text-[10px] tracking-[0.5em] uppercase text-gold mb-6">— The Menu</p>
          <h2 className="font-serif text-4xl sm:text-5xl md:text-7xl text-celeste leading-tight">
            Crafted with <span className="italic text-gradient-gold">flavour</span>
          </h2>
          <div className="gold-line w-24 mx-auto mt-6" />
        </motion.div>

        {/* Category tabs */}
        <div className="flex flex-wrap justify-center gap-2 md:gap-3 mb-14">
          {categories.map((c) => (
            <button
              key={c.id}
              onClick={() => setActive(c.id)}
              className={cn(
                "px-4 py-2.5 text-[10px] tracking-[0.3em] uppercase border transition-all duration-500",
                active === c.id
                  ? "border-gold bg-gold text-rangoon"
                  : "border-border text-celeste/70 hover:border-gold/60 hover:text-gold",
              )}
            >
              {c.title}
            </button>
          ))}
        </div>

        {/* Items */}
        <AnimatePresence mode="wait">
          <motion.div
            key={cat.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.6, ease }}
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {cat.items.map((it, i) => (
              <motion.article
                key={it.name}
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, ease, delay: i * 0.08 }}
                whileHover={{ y: -8 }}
                className="group relative bg-card border border-gold/30 hover:border-gold overflow-hidden transition-all duration-500 cinematic-shadow flex flex-col h-full"
              >
                {/* Gold corner accents */}
                <span className="pointer-events-none absolute top-0 left-0 w-6 h-6 border-t-2 border-l-2 border-gold opacity-0 group-hover:opacity-100 group-hover:w-8 group-hover:h-8 transition-all duration-500 z-20" />
                <span className="pointer-events-none absolute top-0 right-0 w-6 h-6 border-t-2 border-r-2 border-gold opacity-0 group-hover:opacity-100 group-hover:w-8 group-hover:h-8 transition-all duration-500 z-20" />
                <span className="pointer-events-none absolute bottom-0 left-0 w-6 h-6 border-b-2 border-l-2 border-gold opacity-0 group-hover:opacity-100 group-hover:w-8 group-hover:h-8 transition-all duration-500 z-20" />
                <span className="pointer-events-none absolute bottom-0 right-0 w-6 h-6 border-b-2 border-r-2 border-gold opacity-0 group-hover:opacity-100 group-hover:w-8 group-hover:h-8 transition-all duration-500 z-20" />

                {/* Glow on hover */}
                <span className="pointer-events-none absolute -inset-px opacity-0 group-hover:opacity-100 transition-opacity duration-700 bg-[radial-gradient(ellipse_at_top,_hsl(var(--shadow-gold)/0.18),_transparent_60%)] z-0" />

                <div className="relative aspect-[4/3] overflow-hidden flex-shrink-0">
                  <img
                    src={it.img}
                    alt={it.name}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-[1.6s] ease-out group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-rangoon via-rangoon/40 to-transparent" />
                  {/* Sweep shimmer */}
                  <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-[1.4s] ease-out bg-gradient-to-r from-transparent via-gold/15 to-transparent" />
                  <div className="absolute top-4 right-4 px-3 py-1 bg-gold/95 text-rangoon text-xs font-display tracking-wider shadow-lg">
                    {it.price}
                  </div>
                </div>
                <div className="relative p-6 z-10 flex flex-col flex-1">
                  <h3 className="font-display text-xl tracking-wider text-celeste mb-2 group-hover:text-gold transition-colors duration-500 min-h-[3.5rem] line-clamp-2">
                    {it.name}
                  </h3>
                  <div className="h-px w-8 bg-gold/40 group-hover:w-16 group-hover:bg-gold transition-all duration-500 mb-4" />
                  <p className="text-sm text-celeste/60 leading-relaxed mb-5 line-clamp-3 min-h-[3.75rem] flex-1">
                    {it.desc}
                  </p>
                  <button
                    onClick={() => setOrderFor(it)}
                    className="w-full text-[10px] tracking-[0.35em] uppercase py-3 border border-gold/50 text-gold hover:bg-gold hover:text-rangoon transition-all duration-500 mt-auto"
                  >
                    Order Now
                  </button>
                </div>
              </motion.article>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Order modal */}
      <AnimatePresence>
        {orderFor && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-rangoon/80 backdrop-blur-sm"
            onClick={() => setOrderFor(null)}
          >
            <motion.div
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 20, opacity: 0 }}
              transition={{ duration: 0.5, ease }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-md bg-card border border-gold/40 p-8 cinematic-shadow"
            >
              <p className="text-[10px] tracking-[0.4em] uppercase text-gold mb-3">
                Order
              </p>
              <h3 className="font-serif text-3xl text-celeste mb-2">
                {orderFor.name}
              </h3>
              <p className="text-celeste/60 text-sm mb-8">{orderFor.desc}</p>
              <div className="space-y-3">
                <a
                  href={ZOMATO}
                  target="_blank"
                  rel="noreferrer"
                  className="block w-full text-center py-4 bg-gradient-gold text-rangoon text-[11px] tracking-[0.35em] uppercase font-semibold hover:gold-glow transition-all"
                >
                  Order on Zomato
                </a>
              </div>
              <button
                onClick={() => setOrderFor(null)}
                className="absolute top-4 right-4 text-celeste/60 hover:text-gold text-xl"
                aria-label="Close"
              >
                ×
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Menu;
