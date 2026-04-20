import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ZOMATO } from "@/data/menu";
import { cn } from "@/lib/utils";

type Action = { label: string; href: string };
type Msg = { role: "user" | "bot"; text: string; actions?: Action[] };

type Faq = {
  keywords: string[];
  answer: string;
  actions?: Action[];
};

const GMAPS = "https://www.google.com/maps/search/?api=1&query=SOUL%20by%20DAIR%20Nungambakkam%20Chennai";
const APPLE = "https://maps.apple.com/?q=SOUL%20by%20DAIR%20Nungambakkam%20Chennai";
const INSTAGRAM = "https://www.instagram.com/soul_by_dair/";
const EMAIL = "soulbydair@gmail.com";

const GREETINGS = ["hi", "hello", "hey", "hola", "yo", "good morning", "good evening", "good afternoon", "namaste"];
const THANKS = ["thanks", "thank you", "thx", "ty", "appreciate"];
const BYES = ["bye", "goodbye", "see you", "see ya", "cya"];

const FAQS: Faq[] = [
  {
    keywords: ["hour", "open", "close", "time", "timing", "when"],
    answer: "We're open every day from 12:00 PM to 4:00 AM. Late-night cravings are our specialty.",
  },
  {
    keywords: ["location", "where", "address", "find", "located", "place"],
    answer: "We're at New 25, Old 14, Wallace Garden 3rd Street, Thousand Lights, Chennai. Tap below for directions.",
    actions: [
      { label: "Google Maps", href: GMAPS },
      { label: "Apple Maps", href: APPLE },
    ],
  },
  {
    keywords: ["order", "delivery", "swiggy", "zomato", "deliver", "online"],
    answer: "You can order online via Zomato — link below. We're also great for dine-in and takeaway.",
    actions: [{ label: "Order on Zomato", href: ZOMATO }],
  },
  {
    keywords: ["halal"],
    answer: "Yes — SOUL by DAIR is fully Halal certified. Every chicken and beef item.",
  },
  {
    keywords: ["veg", "vegetarian", "paneer"],
    answer: "Absolutely. Try our Potato Paradise or Paneer Tikka Triumph burgers, plus veg options across our pasta and loaded fries.",
  },
  {
    keywords: ["beef", "steak"],
    answer: "Yes — premium smash beef burgers are a house specialty. Try The Steakhouse Supreme, SOUL's Smash Burger, or The Holy Trinity.",
  },
  {
    keywords: ["chicken", "fried"],
    answer: "Southern fried chicken is our love language — pops, wings, tenders and burgers. Don't miss the Nashville Hot or Korean variants.",
  },
  {
    keywords: ["popular", "best", "signature", "recommend", "must try", "famous"],
    answer: "Most loved: SOUL's Smash Burger, Korean Chicken Loaded Fries, Nashville Hot Fried Chicken, and the Signature Nutella Shake.",
  },
  {
    keywords: ["price", "cost", "cheap", "expensive", "budget"],
    answer: "Pops start at ₹229, fries from ₹149, burgers from ₹269. Most meals comfortably under ₹500.",
  },
  {
    keywords: ["dine", "seating", "reservation", "book", "table", "walk"],
    answer: "We're a fast-casual dine-in spot — walk-ins are welcome. No reservations needed.",
  },
  {
    keywords: ["contact", "phone", "call", "email", "mail", "reach"],
    answer: `Reach us at ${EMAIL} or DM us on Instagram @soul_by_dair. Or just stop by — even better.`,
    actions: [
      { label: "Email Us", href: `mailto:${EMAIL}` },
      { label: "Instagram", href: INSTAGRAM },
    ],
  },
  {
    keywords: ["instagram", "insta", "social", "ig"],
    answer: "Follow us @soul_by_dair for new drops, late-night specials and very saucy reels.",
    actions: [{ label: "Open Instagram", href: INSTAGRAM }],
  },
  {
    keywords: ["parking", "park"],
    answer: "Street parking is available around Wallace Garden. Evenings can get busy — Uber or Ola is the easy call.",
  },
  {
    keywords: ["alcohol", "beer", "drink", "wine", "bar"],
    answer: "We don't serve alcohol — but our shakes, mojitos and cold coffee more than make up for it.",
  },
  {
    keywords: ["allerg", "nut", "gluten", "dairy"],
    answer: "Allergens: most items contain gluten and dairy; some shakes contain nuts. Tell our staff and we'll guide you to safe picks.",
  },
  {
    keywords: ["spicy", "hot", "mild"],
    answer: "We've got spice levels for everyone — Nashville Hot for thrill-seekers, Korean for sweet-heat, Classic for comfort.",
  },
  {
    keywords: ["dessert", "sweet", "cookie", "softie", "ice cream"],
    answer: "End strong with our Giant ChocoChunk Cookies or a Biscoff Softie Cup. Trust us.",
  },
  {
    keywords: ["kids", "child", "family"],
    answer: "Kid-friendly and family-friendly. Smaller appetites? Share a burger and a portion of fries — easy win.",
  },
  {
    keywords: ["story", "about", "who", "founder", "dair"],
    answer: "SOUL is the late-night comfort-food brand from the team behind DAIR — built around honest, soulful food crafted in-house, served with a smile.",
  },
  {
    keywords: ["menu", "what do you serve", "what serve"],
    answer: "Smash burgers, southern fried chicken (pops/wings/tenders), loaded fries, penne pasta, shakes, mojitos, cookies & softies. Scroll up to the menu — every category is one tap away.",
  },
];

const QUICK = [
  "What are your hours?",
  "Where are you located?",
  "How do I order?",
  "What's the most popular item?",
  "Is it halal?",
  "Do you have veg options?",
];

const findAnswer = (q: string): { answer: string; actions?: Action[] } => {
  const lower = q.toLowerCase().trim();

  if (GREETINGS.some((g) => lower === g || lower.startsWith(g + " ") || lower.startsWith(g + "!"))) {
    return {
      answer: "Hey there! 👋 Welcome to SOUL by DAIR. I can help with menu, hours, location, ordering or anything else. What are you craving?",
    };
  }
  if (THANKS.some((t) => lower.includes(t))) {
    return { answer: "Anytime! 🙏 Hope to see you soon at SOUL." };
  }
  if (BYES.some((b) => lower.includes(b))) {
    return { answer: "Take care! Come hungry next time. 🍔" };
  }
  if (lower.includes("how are you") || lower.includes("how r u")) {
    return { answer: "Sizzling, as always 🔥 — and ready to help. What can I tell you about SOUL?" };
  }

  const match = FAQS.find((f) => f.keywords.some((k) => lower.includes(k)));
  if (match) return { answer: match.answer, actions: match.actions };

  return {
    answer:
      "Good question! I don't have that one off the top of my head. Try asking about our hours, menu, ordering, location, or pricing — or drop us a message via the feedback form below and the SOUL team will get back to you. 🙌",
    actions: [{ label: "Email SOUL", href: `mailto:${EMAIL}` }],
  };
};

const FaqChatbot = () => {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [msgs, setMsgs] = useState<Msg[]>([
    {
      role: "bot",
      text: "Hey, welcome to SOUL by DAIR! 👋 I'm here to help — ask me about our menu, hours, location, ordering, or just say hi.",
    },
  ]);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: 9999, behavior: "smooth" });
  }, [msgs, open]);

  const send = (text: string) => {
    if (!text.trim()) return;
    const a = findAnswer(text);
    setMsgs((m) => [
      ...m,
      { role: "user", text },
      { role: "bot", text: a.answer, actions: a.actions },
    ]);
    setInput("");
  };

  return (
    <>
      <button
        onClick={() => setOpen((v) => !v)}
        aria-label="Open FAQ chatbot"
        className={cn(
          "fixed bottom-6 right-6 z-[90] h-14 w-14 rounded-full bg-gradient-gold text-rangoon flex items-center justify-center shadow-[0_15px_40px_rgba(0,0,0,0.5)] hover:gold-glow transition-all",
          open && "scale-90",
        )}
      >
        {open ? (
          <span className="text-2xl leading-none">×</span>
        ) : (
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
          </svg>
        )}
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="fixed bottom-24 right-4 sm:right-6 z-[90] w-[calc(100vw-2rem)] sm:w-96 max-h-[80vh] h-[560px] bg-card border border-gold/40 cinematic-shadow flex flex-col overflow-hidden"
          >
            <div className="px-5 py-4 border-b border-border bg-rangoon/60 flex items-center gap-3">
              <div className="h-9 w-9 rounded-full bg-gradient-gold flex items-center justify-center text-rangoon font-display text-sm">
                S
              </div>
              <div>
                <p className="font-display tracking-widest text-celeste text-sm">SOUL Assistant</p>
                <p className="text-[10px] text-sandstone tracking-widest uppercase">Online · Replies instantly</p>
              </div>
            </div>

            <div ref={scrollRef} className="flex-1 overflow-y-auto px-5 py-4 space-y-4">
              {msgs.map((m, i) => (
                <div key={i} className={cn("flex", m.role === "user" ? "justify-end" : "justify-start")}>
                  <div
                    className={cn(
                      "max-w-[85%] px-4 py-3 text-sm leading-relaxed",
                      m.role === "user"
                        ? "bg-gold text-rangoon rounded-l-md rounded-tr-md"
                        : "bg-secondary text-celeste rounded-r-md rounded-tl-md border border-border",
                    )}
                  >
                    {m.text}
                    {m.actions && (
                      <div className="mt-3 flex flex-wrap gap-2">
                        {m.actions.map((a) => (
                          <a
                            key={a.href}
                            href={a.href}
                            target="_blank"
                            rel="noreferrer"
                            className="text-[10px] tracking-widest uppercase border border-gold/60 text-gold px-3 py-1.5 hover:bg-gold hover:text-rangoon transition-colors"
                          >
                            {a.label}
                          </a>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {msgs.length <= 1 && (
              <div className="px-5 pb-2 flex flex-wrap gap-2">
                {QUICK.map((q) => (
                  <button
                    key={q}
                    onClick={() => send(q)}
                    className="text-[10px] uppercase tracking-widest border border-border text-celeste/70 px-2.5 py-1.5 hover:border-gold hover:text-gold transition-colors"
                  >
                    {q}
                  </button>
                ))}
              </div>
            )}

            <form
              onSubmit={(e) => {
                e.preventDefault();
                send(input);
              }}
              className="p-4 border-t border-border flex gap-2"
            >
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask a question…"
                className="flex-1 bg-transparent border border-border focus:border-gold focus:outline-none px-3 py-2 text-sm text-celeste"
              />
              <button
                type="submit"
                className="px-4 bg-gold text-rangoon text-xs tracking-widest uppercase hover:gold-glow transition-all"
              >
                Send
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default FaqChatbot;
