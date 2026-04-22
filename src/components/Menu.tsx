import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { categories, ZOMATO, type Item } from "@/data/menu";
import { cn } from "@/lib/utils";

const ease = [0.22, 1, 0.36, 1] as const;

const ITEM_LINKS: Record<string, string> = {
  "Grill Master Burger": "https://zomato.onelink.me/xqzv/vzlhjstk",
  "The Classic Burger": "https://zomato.onelink.me/xqzv/ytaz438p",
  "Cheesy Juicy Crispy Burger": "https://link.zomato.com/xqzv/dshare?id=135865196a6dda0c0",
  "Korean Chicken Burger": "https://zomato.onelink.me/xqzv/wpxsu5fr",
  "Grill Master Double Burger": "https://link.zomato.com/xqzv/dshare?id=135865242a6dda222",
  "Cheesy Juicy Crispy Double Burger": "https://link.zomato.com/xqzv/dshare?id=135865260a6ddac97",
  "Korean Double Chicken Burger": "https://zomato.onelink.me/xqzv/97v680dz",
  "Nashville Hot Fried Double Burger": "https://zomato.onelink.me/xqzv/eu33ogl5",
  "Nashville Hot Fried Burger": "https://zomato.onelink.me/xqzv/gfbl564e",
  "The Classic Double Burger": "https://zomato.onelink.me/xqzv/3heg3hmg",
  "Soul's Onion Smash Burger": "https://zomato.onelink.me/xqzv/nvktgjaj",
  "Soul's Smash Burger": "https://zomato.onelink.me/xqzv/diay0pqk",
  "The Double Double Burger": "https://zomato.onelink.me/xqzv/r3o1pl1p",
  "The Holy Trinity Burger": "https://zomato.onelink.me/xqzv/60gvjo8c",
  "The Steakhouse Supreme Burger": "https://zomato.onelink.me/xqzv/axkczo6g",
  "The Ultimate Steakhouse Supreme Burger": "https://zomato.onelink.me/xqzv/v5eptr8a",
  "Classic Fries": "https://link.zomato.com/xqzv/dshare?id=135865561a6ddac36",
  "Soul Spiced Fries": "https://link.zomato.com/xqzv/dshare?id=135865558a6dda833",
  "Cheesy Loaded Fries": "https://link.zomato.com/xqzv/dshare?id=135865590a6dda12d",
  "Sweet Chilli Chicken Loaded Fries": "https://link.zomato.com/xqzv/dshare?id=135865612a6dda698",
  "Chicken Loaded Fries": "https://zomato.onelink.me/xqzv/8pa85kem",
  "Korean Chicken Loaded Fries": "https://zomato.onelink.me/xqzv/elymrzsk",
  "Soul's Nashville Chicken Loaded Fries": "https://zomato.onelink.me/xqzv/pb6rxd1x",
  "Smash Supreme Loaded Fries": "https://zomato.onelink.me/xqzv/52aoi7v3",
  "Shrimply Loaded Fries": "https://zomato.onelink.me/xqzv/uqc7r5pl",
  "Fried Chicken Wings": "https://link.zomato.com/xqzv/dshare?id=135865784a6ddae1c",
  "Korean Wings": "https://link.zomato.com/xqzv/dshare?id=135865806a6dda79f",
  "Nashville Wings": "https://link.zomato.com/xqzv/dshare?id=135865827a6dda260",
  "Sweet Chilli Wings": "https://link.zomato.com/xqzv/dshare?id=135865835a6dda40f",
  "Fried Chicken Tenders": "https://link.zomato.com/xqzv/dshare?id=135865849a6dda88d",
  "Korean Tenders": "https://link.zomato.com/xqzv/dshare?id=135865878a6dda127",
  "Nashville Tenders": "https://link.zomato.com/xqzv/dshare?id=135865942a6ddafe5",
  "Sweet Chilli Tenders": "https://link.zomato.com/xqzv/dshare?id=135865963a6dda620",
  "Classic Pops": "https://zomato.onelink.me/xqzv/1jwfcajr",
  "Messy Pops": "https://zomato.onelink.me/xqzv/qixuqh0r",
  "Angry Pops": "https://zomato.onelink.me/xqzv/4v4dnncf",
  "Korean Pops": "https://zomato.onelink.me/xqzv/s1dwyc9y",
  "Sweet Chill Pops": "https://link.zomato.com/xqzv/dshare?id=135866065a6dda357",
  "Cold Coffee": "https://zomato.onelink.me/xqzv/l4zwrck0",
  "Thick Biscoff": "https://zomato.onelink.me/xqzv/8n1a75hv",
  "Signature Nutella Shake": "https://zomato.onelink.me/xqzv/0lkidq6i"
};

const Menu = () => {
  const [active, setActive] = useState(categories[0].id);
  const [orderFor, setOrderFor] = useState<Item | null>(null);

  const cat = categories.find((c) => c.id === active)!;

  return (
    <section
      id="menu"
      className="relative py-20 sm:py-28 lg:py-32 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease }}
          viewport={{ once: true }}
          className="text-center mb-12 sm:mb-16"
        >
          <p className="text-[10px] tracking-[0.5em] uppercase text-gold mb-6">
            — The Menu
          </p>

          <h2 className="font-serif text-4xl sm:text-5xl md:text-7xl text-celeste leading-tight">
            Crafted with{" "}
            <span className="italic text-gradient-gold">flavour</span>
          </h2>

          <div className="gold-line w-24 mx-auto mt-6" />
        </motion.div>

        <div className="flex flex-wrap justify-center gap-2 md:gap-3 mb-14">
          {categories.map((c) => (
            <button
              key={c.id}
              onClick={() => setActive(c.id)}
              className={cn(
                "px-4 py-2.5 text-[10px] tracking-[0.3em] uppercase border transition-all duration-500",
                active === c.id
                  ? "border-gold bg-gold text-rangoon"
                  : "border-border text-celeste/70 hover:border-gold/60 hover:text-gold"
              )}
            >
              {c.title}
            </button>
          ))}
        </div>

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
                <div className="relative aspect-[4/3] overflow-hidden flex-shrink-0">
                  <img
                    src={it.img}
                    alt={it.name}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-[1.6s] ease-out group-hover:scale-110"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-rangoon via-rangoon/40 to-transparent" />

                  <div className="absolute top-4 right-4 px-3 py-1 bg-gold/95 text-rangoon text-xs font-display tracking-wider shadow-lg">
                    {it.price}
                  </div>
                </div>

                <div className="relative p-6 z-10 flex flex-col flex-1">
                  <h3
                    className="
                      font-display
                      text-[1.55rem]
                      sm:text-[2rem]
                      md:text-[2.2rem]
                      leading-tight
                      tracking-wide
                      text-celeste
                      mb-2
                      group-hover:text-gold
                      transition-colors
                      duration-500
                      min-h-[4.8rem]
                      line-clamp-2
                    "
                  >
                    {it.name}
                  </h3>

                  <div className="h-px w-8 bg-gold/40 group-hover:w-16 group-hover:bg-gold transition-all duration-500 mb-3" />

                  <p
                    className="
                      text-[11px]
                      sm:text-[12px]
                      md:text-[13px]
                      text-celeste/60
                      leading-relaxed
                      mb-5
                      line-clamp-3
                      min-h-[3.2rem]
                      flex-1
                      tracking-[0.02em]
                    "
                  >
                    {it.desc}
                  </p>

                  <button
                    onClick={() => {
                      const itemLink = ITEM_LINKS[it.name] || ZOMATO;
                      window.open(itemLink, "_blank");
                    }}
                    className="w-full text-[10px] tracking-[0.35em] uppercase py-3 border border-gold/50 text-gold hover:bg-gold hover:text-rangoon transition-all duration-500 mt-auto"
                  >
                    Order Now
                  </button>
                </div>
              </motion.article>
            ))}
          </motion.div>
        </AnimatePresence>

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

                <p className="text-celeste/60 text-sm mb-8">
                  {orderFor.desc}
                </p>

                <a
                  href={ITEM_LINKS[orderFor.name] || ZOMATO}
                  target="_blank"
                  rel="noreferrer"
                  className="block w-full text-center py-4 bg-gradient-gold text-rangoon text-[11px] tracking-[0.35em] uppercase font-semibold hover:gold-glow transition-all"
                >
                  Order on Zomato
                </a>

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
      </div>
    </section>
  );
};

export default Menu;