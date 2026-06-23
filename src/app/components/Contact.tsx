"use client";

import { useState, useRef } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { Send, CheckCircle, Mail, MapPin, Clock } from "lucide-react";

const contactInfo = [
  {
    icon: Mail,
    label: "Email Us",
    value: "hello@mayx.io",
    sub: "We reply within 24 hours",
  },
  {
    icon: MapPin,
    label: "Location",
    value: "Bengaluru, India",
    sub: "Open to remote worldwide",
  },
  {
    icon: Clock,
    label: "Working Hours",
    value: "Mon–Fri, 9 am – 6 pm IST",
    sub: "Async-friendly distributed team",
  },
];

type FormState = { name: string; email: string; message: string };
type Errors = Partial<FormState>;

function validate(form: FormState): Errors {
  const errs: Errors = {};
  if (!form.name.trim()) errs.name = "Name is required.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
    errs.email = "Please enter a valid email address.";
  if (form.message.trim().length < 10)
    errs.message = "Message must be at least 10 characters.";
  return errs;
}

export default function Contact() {
  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    message: "",
  });
  const [errors, setErrors] = useState<Errors>({});
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const headingRef = useRef<HTMLDivElement>(null);
  const inView = useInView(headingRef, { once: true, margin: "-80px" });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate(form);
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    setLoading(true);
    // Simulate async send
    await new Promise((r) => setTimeout(r, 1500));
    setLoading(false);
    setSubmitted(true);
  };

  const field = (key: keyof FormState) => ({
    value: form[key],
    onChange: (
      e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => {
      setForm((f) => ({ ...f, [key]: e.target.value }));
      setErrors((prev) => ({ ...prev, [key]: undefined }));
    },
  });

  return (
    <section id="contact" className="section-pad relative pb-20">
      {/* Heading */}
      <div ref={headingRef} className="pointer-events-auto text-center mb-16">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-blue-400 font-semibold tracking-widest text-xs uppercase mb-3"
        >
          Get in Touch
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.1 }}
          className="text-5xl md:text-7xl font-black tracking-[-0.03em] mb-4"
        >
          Ready to{" "}
          <span className="gradient-text">Innovate?</span>
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2 }}
          className="text-gray-400 text-lg max-w-lg mx-auto"
        >
          Tell us about your project. We&apos;ll get back to you within 24 hours.
        </motion.p>
      </div>

      <div className="pointer-events-auto max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-5 gap-8">
        {/* Info panel */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ delay: 0.3 }}
          className="lg:col-span-2 flex flex-col gap-4"
        >
          {contactInfo.map(({ icon: Icon, label, value, sub }) => (
            <div
              key={label}
              className="flex items-start gap-4 glass rounded-2xl p-5"
            >
              <div className="w-10 h-10 rounded-xl bg-blue-500/15 border border-blue-500/25 flex items-center justify-center flex-shrink-0">
                <Icon className="w-5 h-5 text-blue-400" />
              </div>
              <div>
                <p className="text-[11px] text-gray-500 font-semibold tracking-wider uppercase mb-0.5">
                  {label}
                </p>
                <p className="text-white font-semibold text-sm">{value}</p>
                <p className="text-gray-500 text-xs mt-0.5">{sub}</p>
              </div>
            </div>
          ))}
        </motion.div>

        {/* Form panel */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ delay: 0.4 }}
          className="lg:col-span-3 glass rounded-3xl p-8"
        >
          <AnimatePresence mode="wait">
            {submitted ? (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center justify-center py-16 text-center gap-4"
              >
                <div className="w-20 h-20 rounded-full bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center">
                  <CheckCircle className="w-10 h-10 text-emerald-400" />
                </div>
                <h3 className="text-2xl font-black">Message Sent!</h3>
                <p className="text-gray-400 max-w-xs">
                  Thanks for reaching out. We&apos;ll be in touch within 24 hours.
                </p>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                initial={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onSubmit={handleSubmit}
                className="flex flex-col gap-5"
                noValidate
              >
                {/* Name */}
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-[11px] font-semibold text-gray-400 mb-2 tracking-wider uppercase"
                  >
                    Full Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    placeholder="John Doe"
                    {...field("name")}
                    suppressHydrationWarning
                    className={`w-full bg-white/5 border rounded-xl px-4 py-3 text-sm text-white placeholder-gray-600 outline-none focus:border-blue-500 transition-colors ${
                      errors.name ? "border-red-500/60" : "border-white/10"
                    }`}
                  />
                  {errors.name && (
                    <p className="text-red-400 text-xs mt-1.5">{errors.name}</p>
                  )}
                </div>

                {/* Email */}
                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-[11px] font-semibold text-gray-400 mb-2 tracking-wider uppercase"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    placeholder="john@company.com"
                    {...field("email")}
                    suppressHydrationWarning
                    className={`w-full bg-white/5 border rounded-xl px-4 py-3 text-sm text-white placeholder-gray-600 outline-none focus:border-blue-500 transition-colors ${
                      errors.email ? "border-red-500/60" : "border-white/10"
                    }`}
                  />
                  {errors.email && (
                    <p className="text-red-400 text-xs mt-1.5">
                      {errors.email}
                    </p>
                  )}
                </div>

                {/* Message */}
                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-[11px] font-semibold text-gray-400 mb-2 tracking-wider uppercase"
                  >
                    Your Message
                  </label>
                  <textarea
                    id="contact-message"
                    placeholder="Tell us about your project..."
                    rows={5}
                    {...field("message")}
                    suppressHydrationWarning
                    className={`w-full bg-white/5 border rounded-xl px-4 py-3 text-sm text-white placeholder-gray-600 outline-none focus:border-blue-500 transition-colors resize-none ${
                      errors.message ? "border-red-500/60" : "border-white/10"
                    }`}
                  />
                  {errors.message && (
                    <p className="text-red-400 text-xs mt-1.5">
                      {errors.message}
                    </p>
                  )}
                </div>

                {/* Submit */}
                <button
                  id="contact-submit"
                  type="submit"
                  disabled={loading}
                  suppressHydrationWarning
                  className="flex items-center justify-center gap-2.5 w-full py-4 bg-blue-600 hover:bg-blue-500 rounded-xl font-bold text-sm transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed mt-1"
                >
                  {loading ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Sending…
                    </>
                  ) : (
                    <>
                      Send Message
                      <Send className="w-4 h-4" />
                    </>
                  )}
                </button>
              </motion.form>
            )}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Footer */}
      <div className="pointer-events-auto mt-24 pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-gray-600 max-w-6xl mx-auto">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-blue-500 rounded-full" />
          <span className="font-bold text-gray-400 tracking-tight">MAYX</span>
        </div>
        <p>© 2026 Mayx Digital Services. All rights reserved.</p>
        <div className="flex items-center gap-6">
          <a href="#" className="hover:text-gray-400 transition-colors">
            Privacy
          </a>
          <a href="#" className="hover:text-gray-400 transition-colors">
            Terms
          </a>
        </div>
      </div>
    </section>
  );
}
