import { useState } from "react";
import { motion } from "framer-motion";
import { toast } from "@/hooks/use-toast";

const SOUL_EMAIL = "soulbydair@gmail.com";

const ease = [0.22, 1, 0.36, 1] as const;

const Feedback = () => {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [submitting, setSubmitting] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);

    // Placeholder behaviour — opens email client to the SOUL inbox.
    const subject = encodeURIComponent(`Feedback from ${form.name || "Guest"}`);
    const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`);
    window.location.href = `mailto:${SOUL_EMAIL}?subject=${subject}&body=${body}`;

    setTimeout(() => {
      toast({
        title: "Thank you",
        description: "Your feedback is on its way to SOUL.",
      });
      setForm({ name: "", email: "", message: "" });
      setSubmitting(false);
    }, 600);
  };

  return (
    <section id="contact" className="relative py-20 sm:py-28 lg:py-32 overflow-hidden">
      <div className="max-w-5xl mx-auto px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease }}
          viewport={{ once: true }}
          className="text-center mb-12 sm:mb-14"
        >
          <p className="text-[10px] tracking-[0.5em] uppercase text-gold mb-6">— Say Hello</p>
          <h2 className="font-serif text-4xl sm:text-5xl md:text-7xl text-celeste leading-tight">
            We'd love your <span className="italic text-gradient-gold">feedback</span>
          </h2>
          <div className="gold-line w-24 mx-auto mt-6" />
          <p className="text-celeste/60 mt-6 max-w-xl mx-auto">
            Tell us about your visit. Every message goes straight to the SOUL team.
          </p>
        </motion.div>

        <motion.form
          onSubmit={submit}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease, delay: 0.1 }}
          viewport={{ once: true }}
          className="bg-card border border-border p-6 sm:p-8 md:p-12 cinematic-shadow space-y-6"
        >
          <div className="grid md:grid-cols-2 gap-6">
            <Field
              label="Name"
              value={form.name}
              onChange={(v) => setForm({ ...form, name: v })}
            />
            <Field
              label="Email"
              type="email"
              value={form.email}
              onChange={(v) => setForm({ ...form, email: v })}
            />
          </div>
          <div>
            <label className="block text-[10px] tracking-[0.4em] uppercase text-gold mb-3">
              Your Message
            </label>
            <textarea
              required
              rows={5}
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              className="w-full bg-transparent border border-border focus:border-gold focus:outline-none px-4 py-3 text-celeste resize-none transition-colors"
            />
          </div>
          <button
            type="submit"
            disabled={submitting}
            className="w-full md:w-auto px-10 py-4 bg-gradient-gold text-rangoon text-[11px] tracking-[0.35em] uppercase font-semibold hover:gold-glow transition-all duration-500 disabled:opacity-50"
          >
            {submitting ? "Sending…" : "Send Feedback"}
          </button>
        </motion.form>
      </div>
    </section>
  );
};

const Field = ({
  label,
  value,
  onChange,
  type = "text",
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
}) => (
  <div>
    <label className="block text-[10px] tracking-[0.4em] uppercase text-gold mb-3">
      {label}
    </label>
    <input
      required
      type={type}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="w-full bg-transparent border border-border focus:border-gold focus:outline-none px-4 py-3 text-celeste transition-colors"
    />
  </div>
);

export default Feedback;
