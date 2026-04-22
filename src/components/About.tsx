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
      className="relative py-20 sm:py-28 lg:py-32 overflow-hidden bg-rangoon"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10 grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        {/* Left Side Image Carousel */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease }}
          viewport={{ once: true }}
          className="relative h-[340px] sm:h-[500px] md:h-[620px] overflow-hidden border border-gold/20 cinematic-shadow"
        >
          <AnimatePresence mode="wait">
            <motion.img
              key={idx}
              src={slides[idx].src}
              alt={slides[idx].alt}
              initial={{ opacity: 0, scale: 1.05 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.02 }}
              transition={{ duration: 1.2, ease }}
              className="absolute inset-0 w-full h-full object-cover"
            />
          </AnimatePresence>

          <div className="absolute inset-0 bg-gradient-to-tr from-rangoon/60 via-transparent to-transparent" />

          {/* Corner Borders */}
          <span className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-gold/80" />
          <span className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-gold/80" />
          <span className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-gold/80" />
          <span className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-gold/80" />

          {/* Indicators */}
          <div className="absolute bottom-5 right-5 flex gap-2 z-10">
            {slides.map((_, i) => (
              <button
                key={i}
                onClick={() => setIdx(i)}
                className={`h-1.5 transition-all duration-500 ${
                  i === idx
                    ? "w-8 bg-gold"
                    : "w-3 bg-celeste/40 hover:bg-celeste/70"
                }`}
                aria-label={`Slide ${i + 1}`}
              />
            ))}
          </div>
        </motion.div>

        {/* Right Side Text */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1.2, ease }}
          viewport={{ once: true }}
        >
          <p className="text-[11px] tracking-[0.45em] uppercase text-gold mb-6 font-pregular">
            — Our Story
          </p>

          <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl text-celeste leading-[1.1] mb-8">
            Born from late nights and{" "}
            <span className="italic text-gold">
              honest cravings
            </span>.
          </h2>

          <div className="w-24 h-[1px] bg-gold mb-8" />

          <p className="text-celeste/80 leading-relaxed text-lg mb-6 font-pregular">
            <span className="font-psemibold tracking-widest text-celeste">
              SOUL BY DAIR
            </span>{" "}
            started with something simple — the kind of hunger that hits after a
            long night, when all you want is food that actually feels worth it.
            Not fast food. Not shortcuts. Real food. Smash burgers with crisp
            edges, fried chicken with proper crunch, loaded fries made to be
            shared, and flavors that stay with you long after the last bite.
          </p>

          <p className="text-celeste/65 leading-relaxed mb-10 font-pregular">
            Every bun is baked fresh. Every sauce is made in-house. Every plate
            is built the way we’d serve it to our own people. Born in Chennai
            and built with heart, SOUL isn’t trying to be fancy — it’s honest
            comfort food, turned all the way up.
          </p>

          {/* Info Blocks */}
          <div className="grid grid-cols-3 gap-4 sm:gap-6">
            {[
              {
                title: "HALAL",
                subtitle: "CERTIFIED",
              },
              {
                title: "DINE-IN",
                subtitle: "& TAKEAWAY",
              },
              {
                title: "OPEN",
                subtitle: "12PM – 4AM",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="border-l border-gold/40 pl-4"
              >
                <p className="font-psemibold text-lg sm:text-2xl text-gold tracking-wider">
                  {item.title}
                </p>
                <p className="text-[11px] tracking-[0.2em] uppercase text-celeste/60 mt-1 font-pregular">
                  {item.subtitle}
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