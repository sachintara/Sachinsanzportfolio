import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, Linkedin, ArrowUpRight, Send, CheckCircle, AlertCircle, Loader2 } from "lucide-react";

const SACHIN_EMAIL = "hello@sachin.design";
const SACHIN_LINKEDIN = "https://linkedin.com/in/sachindesigner";

type FormState = "idle" | "submitting" | "success" | "error";

interface FormData {
  name: string;
  email: string;
  message: string;
}

interface FieldErrors {
  name?: string;
  email?: string;
  message?: string;
}

function validateForm(data: FormData): FieldErrors {
  const errors: FieldErrors = {};
  if (!data.name.trim()) errors.name = "Name is required";
  if (!data.email.trim()) {
    errors.email = "Email is required";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    errors.email = "Enter a valid email address";
  }
  if (!data.message.trim()) {
    errors.message = "Message is required";
  } else if (data.message.trim().length < 10) {
    errors.message = "Message must be at least 10 characters";
  }
  return errors;
}

const inputBaseStyle: React.CSSProperties = {
  width: "100%",
  background: "rgba(255,255,255,0.06)",
  border: "1px solid rgba(255,255,255,0.12)",
  borderRadius: "16px",
  padding: "14px 18px",
  fontSize: "15px",
  color: "hsl(var(--foreground))",
  outline: "none",
  transition: "border-color 0.2s, box-shadow 0.2s",
  fontFamily: "Inter, sans-serif",
  boxSizing: "border-box" as const,
};

const inputErrorStyle: React.CSSProperties = {
  ...inputBaseStyle,
  borderColor: "hsl(var(--destructive) / 0.7)",
};

export default function Contact() {
  const [form, setForm] = useState<FormData>({ name: "", email: "", message: "" });
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [formState, setFormState] = useState<FormState>("idle");
  const [serverMessage, setServerMessage] = useState("");
  const [focused, setFocused] = useState<string | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    // Clear field error on change
    if (fieldErrors[name as keyof FieldErrors]) {
      setFieldErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const errors = validateForm(form);
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      return;
    }

    setFormState("submitting");
    setServerMessage("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (res.ok && data.ok) {
        setFormState("success");
        setServerMessage(data.message);
        setForm({ name: "", email: "", message: "" });
      } else {
        setFormState("error");
        setServerMessage(data.message || "Something went wrong. Please try again.");
      }
    } catch {
      setFormState("error");
      setServerMessage("Couldn't reach the server. Please check your connection and try again.");
    }
  };

  const isSubmitting = formState === "submitting";

  return (
    <div
      className="min-h-screen relative"
      style={{ background: "hsl(var(--background))", fontFamily: "Inter, sans-serif" }}
    >
      {/* Animated Gradient Orbs */}
      <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
        <div
          className="absolute rounded-full"
          style={{
            top: "-10%", left: "20%", width: "80vw", height: "80vw",
            background: "hsl(var(--orb-primary) / 0.28)",
            filter: "blur(90px)",
            animation: "glass-drift1 40s ease-in-out infinite alternate",
          }}
        />
        <div
          className="absolute rounded-full"
          style={{
            top: "5%", right: "-15%", width: "65vw", height: "65vw",
            background: "hsl(var(--orb-pink) / 0.18)",
            filter: "blur(90px)",
            animation: "glass-drift2 55s ease-in-out infinite alternate",
          }}
        />
        <div
          className="absolute rounded-full"
          style={{
            bottom: "-20%", left: "5%", width: "70vw", height: "70vw",
            background: "hsl(var(--orb-teal) / 0.14)",
            filter: "blur(90px)",
            animation: "glass-drift3 70s ease-in-out infinite alternate",
          }}
        />
      </div>

      <div className="relative z-10 w-full min-h-[100dvh] pt-32 pb-24 px-6 md:px-16 lg:px-24">
        <div className="w-full max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            {/* Label */}
            <div
              className="inline-block px-4 py-1.5 mb-10 rounded-full text-xs font-semibold tracking-widest uppercase"
              style={{ border: "1px solid rgba(30,30,60,0.18)", color: "hsl(var(--foreground-subtle))" }}
            >
              Get in touch
            </div>

            {/* Headline */}
            <h1
              className="text-5xl md:text-7xl font-semibold tracking-tight leading-[1.05] mb-8"
              style={{ color: "hsl(var(--foreground))" }}
            >
              Let's build something{" "}
              <span style={{ color: "hsl(var(--primary))" }}>intentional.</span>
            </h1>

            <p className="text-xl mb-12 max-w-xl leading-relaxed" style={{ color: "hsl(var(--foreground-subtle))" }}>
              I'm currently open to select advisory roles and freelance projects.
              If you have a gnarly product problem, I'd love to hear about it.
            </p>

            {/* Quick links */}
            <div className="flex flex-col sm:flex-row gap-5 mb-14">
              {/* Email */}
              <motion.a
                href={`mailto:${SACHIN_EMAIL}`}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.2 }}
                className="glass-card flex items-center gap-5 p-7 rounded-3xl flex-1"
                style={{ textDecoration: "none" }}
                data-testid="contact-email"
              >
                <div
                  className="w-12 h-12 rounded-2xl flex items-center justify-center shrink-0"
                  style={{ background: "hsl(var(--primary) / 0.12)", color: "hsl(var(--primary))" }}
                >
                  <Mail size={22} />
                </div>
                <div>
                  <div className="text-xs uppercase tracking-widest font-semibold mb-1" style={{ color: "hsl(var(--muted-foreground))" }}>
                    Email
                  </div>
                  <div className="text-lg font-semibold" style={{ color: "hsl(var(--foreground))" }}>
                    {SACHIN_EMAIL}
                  </div>
                </div>
                <ArrowUpRight size={20} className="ml-auto" style={{ color: "hsl(var(--border))" }} />
              </motion.a>

              {/* LinkedIn */}
              <motion.a
                href={SACHIN_LINKEDIN}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -4 }}
                transition={{ duration: 0.2 }}
                className="glass-card flex items-center gap-5 p-7 rounded-3xl flex-1"
                style={{ textDecoration: "none" }}
                data-testid="contact-linkedin"
              >
                <div
                  className="w-12 h-12 rounded-2xl flex items-center justify-center shrink-0"
                  style={{ background: "hsl(var(--primary) / 0.12)", color: "hsl(var(--primary))" }}
                >
                  <Linkedin size={22} />
                </div>
                <div>
                  <div className="text-xs uppercase tracking-widest font-semibold mb-1" style={{ color: "hsl(var(--muted-foreground))" }}>
                    LinkedIn
                  </div>
                  <div className="text-lg font-semibold" style={{ color: "hsl(var(--foreground))" }}>
                    Sachin — Product Designer
                  </div>
                </div>
                <ArrowUpRight size={20} className="ml-auto" style={{ color: "hsl(var(--border))" }} />
              </motion.a>
            </div>

            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="glass-card rounded-3xl p-8 md:p-10 mb-12"
            >
              <h2
                className="text-2xl font-semibold mb-2"
                style={{ color: "hsl(var(--foreground))" }}
              >
                Send a message
              </h2>
              <p className="text-sm mb-8" style={{ color: "hsl(var(--foreground-subtle))" }}>
                Fill in the form and I'll get back to you within 24 hours.
              </p>

              <AnimatePresence mode="wait">
                {formState === "success" ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.4 }}
                    className="flex flex-col items-center justify-center py-12 text-center gap-5"
                    data-testid="contact-success"
                  >
                    <div
                      className="w-16 h-16 rounded-full flex items-center justify-center"
                      style={{ background: "hsl(var(--primary) / 0.12)" }}
                    >
                      <CheckCircle size={32} style={{ color: "hsl(var(--primary))" }} />
                    </div>
                    <div>
                      <p className="text-xl font-semibold mb-2" style={{ color: "hsl(var(--foreground))" }}>
                        Message sent!
                      </p>
                      <p className="text-sm max-w-sm" style={{ color: "hsl(var(--foreground-subtle))" }}>
                        {serverMessage}
                      </p>
                    </div>
                    <button
                      onClick={() => { setFormState("idle"); setServerMessage(""); }}
                      className="mt-2 text-sm font-medium underline underline-offset-4"
                      style={{ color: "hsl(var(--primary))", background: "none", border: "none", cursor: "pointer" }}
                    >
                      Send another message
                    </button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit}
                    noValidate
                  >
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-5">
                      {/* Name */}
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="block text-xs font-semibold uppercase tracking-widest mb-2"
                          style={{ color: "hsl(var(--muted-foreground))" }}
                        >
                          Name
                        </label>
                        <input
                          id="contact-name"
                          name="name"
                          type="text"
                          autoComplete="name"
                          placeholder="Your name"
                          value={form.name}
                          onChange={handleChange}
                          onFocus={() => setFocused("name")}
                          onBlur={() => setFocused(null)}
                          disabled={isSubmitting}
                          style={{
                            ...(fieldErrors.name ? inputErrorStyle : inputBaseStyle),
                            boxShadow: focused === "name" ? "0 0 0 2px hsl(var(--primary) / 0.35)" : undefined,
                          }}
                          data-testid="contact-name"
                        />
                        {fieldErrors.name && (
                          <p className="mt-1.5 text-xs" style={{ color: "hsl(var(--destructive))" }}>
                            {fieldErrors.name}
                          </p>
                        )}
                      </div>

                      {/* Email */}
                      <div>
                        <label
                          htmlFor="contact-email"
                          className="block text-xs font-semibold uppercase tracking-widest mb-2"
                          style={{ color: "hsl(var(--muted-foreground))" }}
                        >
                          Email
                        </label>
                        <input
                          id="contact-email"
                          name="email"
                          type="email"
                          autoComplete="email"
                          placeholder="you@example.com"
                          value={form.email}
                          onChange={handleChange}
                          onFocus={() => setFocused("email")}
                          onBlur={() => setFocused(null)}
                          disabled={isSubmitting}
                          style={{
                            ...(fieldErrors.email ? inputErrorStyle : inputBaseStyle),
                            boxShadow: focused === "email" ? "0 0 0 2px hsl(var(--primary) / 0.35)" : undefined,
                          }}
                          data-testid="contact-email-field"
                        />
                        {fieldErrors.email && (
                          <p className="mt-1.5 text-xs" style={{ color: "hsl(var(--destructive))" }}>
                            {fieldErrors.email}
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Message */}
                    <div className="mb-6">
                      <label
                        htmlFor="contact-message"
                        className="block text-xs font-semibold uppercase tracking-widest mb-2"
                        style={{ color: "hsl(var(--muted-foreground))" }}
                      >
                        Message
                      </label>
                      <textarea
                        id="contact-message"
                        name="message"
                        rows={5}
                        placeholder="Tell me about your project or what's on your mind…"
                        value={form.message}
                        onChange={handleChange}
                        onFocus={() => setFocused("message")}
                        onBlur={() => setFocused(null)}
                        disabled={isSubmitting}
                        style={{
                          ...(fieldErrors.message ? inputErrorStyle : inputBaseStyle),
                          resize: "vertical",
                          minHeight: "120px",
                          boxShadow: focused === "message" ? "0 0 0 2px hsl(var(--primary) / 0.35)" : undefined,
                        }}
                        data-testid="contact-message"
                      />
                      {fieldErrors.message && (
                        <p className="mt-1.5 text-xs" style={{ color: "hsl(var(--destructive))" }}>
                          {fieldErrors.message}
                        </p>
                      )}
                    </div>

                    {/* Server error */}
                    {formState === "error" && serverMessage && (
                      <motion.div
                        initial={{ opacity: 0, y: -6 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="flex items-start gap-3 mb-5 p-4 rounded-2xl"
                        style={{ background: "hsl(var(--destructive) / 0.1)", border: "1px solid hsl(var(--destructive) / 0.25)" }}
                        data-testid="contact-error"
                      >
                        <AlertCircle size={16} style={{ color: "hsl(var(--destructive))", flexShrink: 0, marginTop: 1 }} />
                        <p className="text-sm" style={{ color: "hsl(var(--destructive))" }}>
                          {serverMessage}
                        </p>
                      </motion.div>
                    )}

                    {/* Submit */}
                    <div className="flex items-center justify-between gap-4">
                      <motion.button
                        type="submit"
                        disabled={isSubmitting}
                        whileHover={isSubmitting ? {} : { scale: 1.02 }}
                        whileTap={isSubmitting ? {} : { scale: 0.98 }}
                        className="flex items-center gap-3 px-8 py-4 rounded-2xl font-semibold text-sm"
                        style={{
                          background: isSubmitting ? "hsl(var(--primary) / 0.6)" : "hsl(var(--primary))",
                          color: "hsl(var(--primary-foreground))",
                          border: "none",
                          cursor: isSubmitting ? "not-allowed" : "pointer",
                          transition: "background 0.2s",
                        }}
                        data-testid="contact-submit"
                      >
                        {isSubmitting ? (
                          <>
                            <Loader2 size={16} style={{ animation: "spin 1s linear infinite" }} />
                            Sending…
                          </>
                        ) : (
                          <>
                            <Send size={16} />
                            Send message
                          </>
                        )}
                      </motion.button>

                      <span className="text-xs hidden sm:block" style={{ color: "hsl(var(--foreground-subtle))" }}>
                        Usually replies within 24 hours
                      </span>
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>
            </motion.div>

            {/* Availability note */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="flex items-center gap-3"
            >
              <div
                className="w-2 h-2 rounded-full"
                style={{ background: "#4ade80", boxShadow: "0 0 8px rgba(74,222,128,0.6)" }}
              />
              <span className="text-sm font-medium" style={{ color: "hsl(var(--foreground-subtle))" }}>
                Available for new projects · Usually responds within 24 hours
              </span>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
