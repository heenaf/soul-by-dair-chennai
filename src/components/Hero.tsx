import { motion } from "framer-motion";
import cinematicVideo from "@/assets/hero-cinematic.mp4";

// Main SOUL logo
import soulLogo1 from "@/assets/soul-logo-1.png";

// Secondary line / subtitle image
import soulLogo2 from "@/assets/soul-logo-2.png";

const ease = [0.22, 1, 0.36, 1] as const;

const Hero = () => {
  return (
    <section
      id="home"
      className="relative h-screen min-h-[640px] w-full overflow-hidden grain bg-rangoon"
    >
      {/* Background cinematic video */}
      <video
        src={cinematicVideo}
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 h-full w-full object-cover"
      />

      {/* Dark cinematic overlays */}
      <div className="absolute inset-0 bg-rangoon/65" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_transparent_15%,_hsl(var(--rangoon)/0.9)_100%)]" />
      <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-b from-transparent to-rangoon" />
      <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-rangoon/85 to-transparent" />

      {/* Smoke / steam effect */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {[
          { left: "44%", delay: "0s", size: 220, opacity: 0.35 },
          { left: "50%", delay: "1.2s", size: 280, opacity: 0.45 },
          { left: "56%", delay: "2.4s", size: 240, opacity: 0.32 },
          { left: "40%", delay: "3.1s", size: 200, opacity: 0.28 },
          { left: "60%", delay: "0.8s", size: 260, opacity: 0.38 },
          { left: "48%", delay: "3.8s", size: 320, opacity: 0.42 },
        ].map((s, i) => (
          <span
            key={i}
            className="smoke absolute bottom-[38%] -translate-x-1/2 rounded-full blur-3xl"
            style={{
              left: s.left,
              width: s.size,
              height: s.size,
              animationDelay: s.delay,
              background: `radial-gradient(circle, hsl(var(--celeste) / ${s.opacity}) 0%, hsl(var(--celeste) / 0) 70%)`,
            }}
          />
        ))}
      </div>

      {/* Main content */}
      <div className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center">
        {/* Combined Logo Block */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.6, ease, delay: 0.3 }}
          className="flex w-full flex-col items-center justify-center"
        >
          {/* Main full SOUL logo image */}
          <motion.img
            src={soulLogo1}
            alt="SOUL"
            initial={{ opacity: 0, y: 30, scale: 0.92, rotate: -2 }}
            animate={{
              opacity: 1,
              y: [0, -4, 0],
              scale: 1,
              rotate: 0,
            }}
            transition={{
              opacity: { duration: 1.2, delay: 0.3 },
              scale: { duration: 1.4, ease },
              rotate: { duration: 1.4, ease },
              y: {
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
              },
            }}
            whileHover={{ scale: 1.04, y: -6 }}
            className="
              w-[34vw]
              sm:w-[28vw]
              md:w-[22vw]
              lg:w-[18vw]
              xl:w-[15vw]
              max-w-[300px]
              min-w-[170px]
              h-auto
              object-contain
              drop-shadow-[0_10px_40px_hsl(var(--shadow-gold)/0.45)]
            "
          />

          {/* Subtitle / secondary image below the main logo */}
          <motion.img
            src={soulLogo2}
            alt="by DAIR"
            initial={{ opacity: 0, y: 14, scale: 0.9 }}
            animate={{
              opacity: 1,
              y: [0, -2, 0],
              scale: 1,
            }}
            transition={{
              opacity: { duration: 1.1, delay: 0.75 },
              scale: { duration: 1.2, delay: 0.75, ease },
              y: {
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 0.2,
              },
            }}
            whileHover={{ scale: 1.05 }}
            className="
              -mt-[10px]
              sm:-mt-[12px]
              md:-mt-[14px]
              lg:-mt-[16px]
              w-[11vw]
              sm:w-[9vw]
              md:w-[7vw]
              lg:w-[6vw]
              xl:w-[5vw]
              min-w-[58px]
              max-w-[95px]
              h-auto
              object-contain
              brightness-110
              drop-shadow-[0_4px_16px_hsl(var(--shadow-gold)/0.28)]
            "
          />
        </motion.div>

        {/* Gold line */}
        <div
          className="gold-line mt-4 sm:mt-5 w-24"
          style={{ transformOrigin: "center" }}
        />

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 1.8, ease }}
          className="mt-6 sm:mt-8 max-w-2xl px-2 font-serif text-sm italic text-celeste drop-shadow-[0_2px_12px_hsl(var(--rangoon)/0.9)] sm:text-base md:text-xl"
        >
          Where every bite tells a story. Crafted with passion, served with soul.
        </motion.p>

        {/* CTA buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 2.1, ease }}
          className="mt-8 flex w-full max-w-md flex-col flex-wrap items-center justify-center gap-3 sm:mt-10 sm:max-w-none sm:flex-row sm:gap-4"
        >
          {/* Explore Menu Button */}
          <a
  href="#menu"
  className="
    group
    relative
    inline-flex
    w-full
    sm:w-auto
    items-center
    justify-center
    gap-2
    px-6
    py-3.5
    sm:px-8
    sm:py-4
    border
    border-gold
    bg-gradient-to-r
    from-gold/95
    via-gold
    to-gold/90
    text-rangoon
    text-[10px]
    sm:text-[11px]
    font-semibold
    uppercase
    tracking-[0.3em]
    transition-all
    duration-500
    hover:gold-glow
    hover:scale-[1.02]
    overflow-hidden
  "
>
  <span
    className="
      absolute
      inset-0
      opacity-0
      group-hover:opacity-100
      transition-opacity
      duration-500
      bg-[linear-gradient(120deg,transparent,rgba(255,255,255,0.18),transparent)]
      translate-x-[-100%]
      group-hover:translate-x-[100%]
    "
  />

  <span className="relative z-10">
    Explore Menu
  </span>

  <span
    className="
      relative
      z-10
      transition-transform
      duration-500
      group-hover:translate-x-1
    "
  >
    →
  </span>
</a>
          {/* Order on Zomato Button */}
          <a
            href="https://zomato.onelink.me/xqzv/2y3rl5b8"
            className="inline-flex w-full items-center justify-center border border-gold/60 bg-rangoon/20 px-6 py-3.5 text-[10px] uppercase tracking-[0.3em] text-gold backdrop-blur-sm transition-all duration-500 hover:bg-gold/10 sm:w-auto sm:px-8 sm:py-4 sm:text-[11px] sm:tracking-[0.35em]"
          >
            Order on Zomato
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;