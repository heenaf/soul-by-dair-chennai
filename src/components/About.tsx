import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import interior from "@/assets/soul-interior.png";
import interior2 from "@/assets/soul-interior-2.jpg";
import signage from "@/assets/soul-signage-burger.jpg";
import burger from "@/assets/soul-burger.png";

const ease = [0.22, 1, 0.36, 1] as const;

const slides = [
  {
    src: interior,
    alt: "SOUL by DAIR — warm wooden ceiling and lantern light",
  },
  {
    src: interior2,
    alt: "SOUL by DAIR — dining hall with hanging lanterns and seating",
  },
  {
    src: signage,
    alt: "SOUL by DAIR — signature fried chicken burger with the wordmark",
  },
  {
    src: burger,
    alt: "SOUL by DAIR — signature smash burger close-up",
  },
];

const About = () => {
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    const t = setInterval(() => {
      setIdx((i) => (i + 1) % slides.length);
    }, 4500);

    return () => clearInterval(t);
  }, []);

  return (
    <section
      id="about"
      className="relative py-20 sm:py-28 lg:py-32 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10 grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
        {/* Image Carousel */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease }}
          viewport={{ once: true, margin: "-100px" }}
          className="relative h-[320px] sm:h-[460px] md:h-[600px] overflow-hidden cinematic-shadow border border-gold/20"
        >
          <AnimatePresence mode="wait">
            <motion.img
              key={idx}
              src={slides[idx].src}
              alt={slides[idx].alt}
              initial={{ opacity: 0, scale: 1.06 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.02 }}
              transition={{ duration: 1.2, ease }}
              loading="lazy"
              className="absolute inset-0 w-full h-full object-cover"
            />
          </AnimatePresence>

          <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-rangoon/55 via-transparent to-transparent" />

          {/* Gold Corner Accents */}
          <span className="pointer-events-none absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-gold/80" />
          <span className="pointer-events-none absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-gold/80" />
          <span className="pointer-events-none absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-gold/80" />
          <span className="pointer-events-none absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-gold/80" />

          {/* Slide Indicators */}
          <div className="absolute bottom-5 right-5 flex items-center gap-2 z-10">
            {slides.map((_, i) => (
              <button
                key={i}
                onClick={() => setIdx(i)}
                aria-label={`Show image ${i + 1}`}
                className={`h-1.5 transition-all duration-500 ${
                  i === idx
                    ? "w-8 bg-gold"
                    : "w-3 bg-celeste/40 hover:bg-celeste/70"
                }`}
              />
            ))}
          </div>
        </motion.div>

        {/* Story Section */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1.2, ease }}
          viewport={{ once: true, margin: "-100px" }}
        >
          <p className="text-[10px] tracking-[0.5em] uppercase text-gold mb-6">
            — The Story
          </p>

          <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl text-celeste leading-[1.1] mb-6 sm:mb-8">
            Born from late nights and{" "}
            <span className="italic text-gradient-gold">
              honest cravings
            </span>
            .
          </h2>

          <div className="gold-line w-24 mb-8" />

          <p className="text-celeste/75 leading-relaxed text-lg mb-6">
            <span className="font-display font-medium tracking-[0.12em] text-celeste">
              SOUL by DAIR
            </span>{" "}
            began with a simple obsession — to put real soul back into the food
            you reach for after midnight. No shortcuts, no compromise. Just
            smash patties pressed on a hot griddle, southern-style fried chicken
            with shatter-crisp crust, and loaded fries built to be shared.
          </p>

          <p className="text-celeste/60 leading-relaxed mb-10">
            Every bun is baked in-house. Every sauce is a recipe we wouldn't
            share even with our mothers. Born in Chennai, built for anyone who
            refuses to settle for ordinary — SOUL is comfort food, dialled up
            loud.
          </p>

          <div className="grid grid-cols-3 gap-3 sm:gap-6">
            {[
              { k: "Halal", v: "Certified" },
              { k: "Dine-In", v: "& Takeaway" },
              { k: "Open", v: "12pm – 4am" },
            ].map((item) => (
              <div
                key={item.k}
                className="border-l border-gold/40 pl-3 sm:pl-4"
              >
                <p className="font-display font-semibold text-lg sm:text-2xl text-gold tracking-[0.08em]">
                  {item.k}
                </p>

                <p className="text-[10px] sm:text-xs tracking-[0.18em] uppercase text-celeste/60 mt-1">
                  {item.v}
                </p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;