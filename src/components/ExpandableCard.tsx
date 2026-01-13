"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Code, Coffee, Send, X, Zap } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import ReCAPTCHA from "react-google-recaptcha";
import { BlurFade } from "./ui/blur-fade";

export default function ExpandableCard() {
  const [isExpanded, setIsExpanded] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<
    "idle" | "success" | "error"
  >("idle");
  const [recaptchaToken, setRecaptchaToken] = useState<string | null>(null);
  const recaptchaRef = useRef<ReCAPTCHA>(null);

  const handleExpand = () => {
    setIsExpanded(true);
  };

  const handleClose = () => {
    setIsExpanded(false);
    setSubmitStatus("idle");
  };

  const BLUR_FADE_DELAY = 0.02;
  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!recaptchaToken) {
      setSubmitStatus("error");
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ ...formData, recaptchaToken }),
      });

      if (response.ok) {
        setSubmitStatus("success");
        setFormData({ name: "", email: "", subject: "", message: "" });
        setRecaptchaToken(null);
        recaptchaRef.current?.reset();
      } else {
        setSubmitStatus("error");
      }
    } catch (error) {
      console.error("Error submitting form:", error);
      setSubmitStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  useEffect(() => {
    if (isExpanded) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
  }, [isExpanded]);

  return (
    <>
      <div className="relative  flex w-full  flex-col items-center justify-center ">
        {/* GodRays Background */}

        <div className="relative w-full max-w-4xl mx-auto">
          <BlurFade inView delay={BLUR_FADE_DELAY * 3}>
             <div className="relative flex flex-col items-center text-center gap-6 p-10 md:p-16 rounded-[2.5rem] bg-white/50 dark:bg-neutral-950 border border-black/5 dark:border-white/10 shadow-2xl backdrop-blur-sm overflow-hidden">
                {/* Background Decor */}
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 via-transparent to-purple-500/5 pointer-events-none" />

                <h1 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight text-gray-900 dark:text-white">
                  Ready to collaborate?
                </h1>
                
                <p className="max-w-xl text-lg md:text-xl text-muted-foreground dark:text-gray-300 leading-relaxed">
                  I&apos;m always excited to discuss innovative projects. Whether it&apos;s a groundbreaking idea or just a chat about tech, I&apos;d love to hear from you.
                </p>

                <div className="pt-4">
                  <AnimatePresence initial={false}>
                    {!isExpanded && (
                      <motion.div className="inline-block cursor-custom text-black dar z-[999] relative">
                        <motion.div
                          style={{
                            borderRadius: "100px", // Pill shape for button
                          }}
                          layout
                          layoutId="cta-card"
                          className="absolute inset-0 z-[9999] bg-[#004FE5] overflow-hidden transform-gpu will-change-transform shadow-xl"
                        >
                           {/* Add a subtle sheen effect inside the button if desired, but keep simple for smooth layout shift */}
                        </motion.div>
                        
                        <motion.button
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: 0.2 }}
                          exit={{
                            opacity: 0,
                            scale: 0.8,
                            transition: { duration: 0.01 },
                          }}
                          layout={false}
                          onClick={handleExpand}
                          className="h-14 z-[9999] cursor-custom px-8 py-4 text-base font-medium text-white tracking-wide relative flex items-center gap-3 rounded-full"
                        >
                          <Send className="w-4 h-4" />
                          <span>Get in touch</span>
                        </motion.button>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
             </div>
          </BlurFade>
        </div>
      </div>

      {/* Render modal in portal to escape splash screen wrapper */}
      {typeof window !== "undefined" &&
        isExpanded &&
        createPortal(
          <AnimatePresence initial={false}>
            <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-2">
              <motion.div
                layoutId="cta-card"
                transition={{ duration: 0.2 }}
                style={{
                  borderRadius: "24px",
                }}
                layout
                className="relative flex h-full w-full overflow-y-auto bg-[#004FE5] transform-gpu will-change-transform"
              >
                <motion.div
                  initial={{ opacity: 0, scale: 2 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  layout={false}
                  transition={{ duration: 0.15, delay: 0.05 }}
                  className="absolute h-full inset-0 overflow-hidden pointer-events-none"
                  style={{
                    borderRadius: "24px",
                  }}
                >
                  <div className="absolute inset-0 bg-[#1137be]" />
                </motion.div>
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.15, duration: 0.4 }}
                  className="relative z-10 flex flex-col lg:flex-row h-full w-full max-w-[1100px] mx-auto items-center p-6 sm:p-10 lg:p-16 gap-8 lg:gap-16"
                >
                  <div className="flex-1 flex flex-col justify-center space-y-3 w-full">
                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-medium text-white leading-none tracking-[-0.03em]">
                      Let&apos;s connect
                    </h2>

                    <div className="space-y-4 sm:space-y-6 pt-4">
                      <div className="flex gap-3 sm:gap-4">
                        <div className="flex-shrink-0 w-10 h-10 sm:w-12 sm:h-12 rounded-lg bg-white/10 flex items-center justify-center">
                          <Code className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                        </div>
                        <div>
                          <p className="text-sm sm:text-base text-white leading-[150%]">
                            Leading Developer Student Club as Technical Lead,
                            passionate about AI and web technologies. Let&apos;s
                            collaborate on innovative solutions.
                          </p>
                        </div>
                      </div>
                      <div className="flex gap-3 sm:gap-4">
                        <div className="flex-shrink-0 w-10 h-10 sm:w-12 sm:h-12 rounded-lg bg-white/10 flex items-center justify-center">
                          <Zap className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                        </div>
                        <div>
                          <p className="text-sm sm:text-base text-white leading-[150%]">
                            From hackathons to real-world projects, I bring
                            hands-on experience in building impactful
                            applications with modern tech stacks.
                          </p>
                        </div>
                      </div>
                      <div className="flex gap-3 sm:gap-4">
                        <div className="flex-shrink-0 w-10 h-10 sm:w-12 sm:h-12 rounded-lg bg-white/10 flex items-center justify-center">
                          <Coffee className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                        </div>
                        <div>
                          <p className="text-sm sm:text-base text-white leading-[150%]">
                            Whether you&apos;re looking for collaboration,
                            or just want to chat about the latest in
                            tech, I&apos;m always open to connect.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="flex-1 w-full">
                    {submitStatus === "success" && (
                      <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="mb-6 p-4 rounded-lg bg-green-500/20 border border-green-500/30"
                      >
                        <p className="text-white text-center">
                          Thanks for reaching out! I&apos;ll get back to you
                          soon. 🚀
                        </p>
                      </motion.div>
                    )}

                    {submitStatus === "error" && (
                      <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="mb-6 p-4 rounded-lg bg-red-500/20 border border-red-500/30"
                      >
                        <p className="text-white text-center">
                          Oops! Something went wrong. Please try again.
                        </p>
                      </motion.div>
                    )}

                    <form
                      onSubmit={handleSubmit}
                      className="space-y-4 sm:space-y-5"
                    >
                      {/* Name Field */}
                      <div>
                        <label
                          htmlFor="name"
                          className="block text-[10px] font-mono font-normal text-white mb-2 tracking-[0.5px] uppercase"
                        >
                          YOUR NAME *
                        </label>
                        <input
                          type="text"
                          id="name"
                          name="name"
                          value={formData.name}
                          onChange={handleInputChange}
                          required
                          placeholder="What should I call you?"
                          className="w-full px-4 py-2.5 rounded-lg bg-[#001F63] border-0 text-white placeholder:text-white/50 focus:outline-none focus:ring-2 focus:ring-white/20 transition-all text-sm h-10"
                        />
                      </div>

                      {/* Email Field */}
                      <div>
                        <label
                          htmlFor="email"
                          className="block text-[10px] font-mono font-normal text-white mb-2 tracking-[0.5px] uppercase"
                        >
                          EMAIL ADDRESS *
                        </label>
                        <input
                          type="email"
                          id="email"
                          name="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          required
                          placeholder="your.email@example.com"
                          className="w-full px-4 py-2.5 rounded-lg bg-[#001F63] border-0 text-white placeholder:text-white/50 focus:outline-none focus:ring-2 focus:ring-white/20 transition-all text-sm h-10"
                        />
                      </div>

                      {/* Subject Field */}
                      <div>
                        <label
                          htmlFor="subject"
                          className="block text-[10px] font-mono font-normal text-white mb-2 tracking-[0.5px] uppercase"
                        >
                          SUBJECT *
                        </label>
                        <input
                          type="text"
                          id="subject"
                          name="subject"
                          value={formData.subject}
                          onChange={handleInputChange}
                          required
                          placeholder="What's this about?"
                          className="w-full px-4 py-2.5 rounded-lg bg-[#001F63] border-0 text-white placeholder:text-white/50 focus:outline-none focus:ring-2 focus:ring-white/20 transition-all text-sm h-10"
                        />
                      </div>

                      {/* Message Field */}
                      <div>
                        <label
                          htmlFor="message"
                          className="block text-[10px] font-mono font-normal text-white mb-2 tracking-[0.5px] uppercase"
                        >
                          YOUR MESSAGE *
                        </label>
                        <textarea
                          id="message"
                          name="message"
                          value={formData.message}
                          onChange={handleInputChange}
                          required
                          rows={4}
                          placeholder="Tell me about your project, idea, or just say hi! I'd love to hear what you're working on or if you have any questions about my work."
                          className="w-full px-4 py-3 rounded-lg bg-[#001F63] border-0 text-white placeholder:text-white/50 focus:outline-none focus:ring-2 focus:ring-white/20 transition-all resize-none text-sm"
                        />
                      </div>

                      {/* reCAPTCHA */}
                      <div className="flex justify-center">
                        <ReCAPTCHA
                          ref={recaptchaRef}
                          sitekey={
                            process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY || ""
                          }
                          onChange={(token) => setRecaptchaToken(token)}
                          onExpired={() => setRecaptchaToken(null)}
                          theme="light"
                        />
                      </div>

                      {/* Submit Button */}
                      <button
                        type="submit"
                        disabled={isSubmitting || !recaptchaToken}
                        className="w-full px-8 py-2.5 rounded-full bg-white text-[#0041C1] font-medium hover:bg-white/90 transition-colors tracking-[-0.03em] h-10 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        {isSubmitting ? (
                          <>
                            <div className="w-4 h-4 border-2 border-[#0041C1]/30 border-t-[#0041C1] rounded-full animate-spin"></div>
                            Sending...
                          </>
                        ) : (
                          <>
                            <Send className="w-4 h-4" />
                            Send Message
                          </>
                        )}
                      </button>
                    </form>
                  </div>
                </motion.div>

                {/* Close Button */}
                <motion.button
                  onClick={handleClose}
                  className="absolute cursor-custom right-6 top-6 z-10 flex h-10 w-10 items-center justify-center text-white bg-transparent transition-colors hover:bg-white/10 rounded-full"
                  aria-label="Close"
                >
                  <X className="h-5 w-5" />
                </motion.button>
              </motion.div>
            </div>
          </AnimatePresence>,
          document.body
        )}
    </>
  );
}
