"use client";

import Image from "next/image";
import { useState } from "react";
import { NoiseBackground } from "./ui/noise-background";

const blueGradient = [
  "rgb(37, 99, 235)",
  "rgb(59, 130, 246)",
  "rgb(147, 197, 253)",
];

const greenGradient = [
  "rgb(34, 197, 94)",
  "rgb(22, 163, 74)",
  "rgb(5, 150, 105)",
];

const ContactForm = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ name, email, message }),
      });

      if (res.ok) {
        setSuccess(true);
        setName("");
        setEmail("");
        setMessage("");
      }
    } catch (error) {
      console.error(error);
    }

    setLoading(false);
  }

  return (
    <section className="mt-16 flex flex-col items-center justify-center text-center px-6">
      <h2 className="text-3xl sm:text-4xl font-bold text-white relative">
        Contact me
        <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 h-[2px] w-[98%] bg-gradient-to-r from-blue-200 via-blue-500 to-blue-900 rounded-full"></span>
      </h2>

      <p className="text-neutral-400 mt-6 max-w-xl text-xs md:text-base">
        Have a question, project idea, or just want to connect?
        <br /> Feel free to send me a message.
      </p>

      <form
        onSubmit={handleSubmit}
        className="mt-8 w-full max-w-xl flex flex-col gap-6"
      >
        <input
          type="text"
          placeholder="Your name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          className="bg-neutral-900 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500 transition"
        />

        <input
          type="email"
          placeholder="Your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          className="bg-neutral-900 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500 transition"
        />

        <textarea
          placeholder="Your message..."
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          required
          className="bg-neutral-900 border border-white/10 rounded-xl px-4 py-3 text-white resize-none focus:outline-none focus:border-blue-500 transition"
        />

        <NoiseBackground
          gradientColors={success ? greenGradient : blueGradient}
        >
          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-xl font-semibold text-white active:scale-[0.98] transition-all duration-300 cursor-pointer"
          >
            {loading
              ? "Sending..."
              : success
              ? "Message Sent ✓"
              : "Send Message"}
          </button>
        </NoiseBackground>
      </form>

      {/* Contact Info */}
      <div className="mt-12 flex flex-col md:flex-row items-center justify-center gap-4 md:gap-12 text-neutral-300 mb-2">
        <a
          href="tel:+48511893145"
          className="flex items-center gap-3 hover:text-white transition-colors"
        >
          <Image src="/phone.png" alt="Phone" width={24} height={24} />
          <span className="text-sm sm:text-base font-medium">
            +48 511 893 145
          </span>
        </a>

        <a
          href="mailto:wojkudelko@gmail.com"
          className="flex items-center gap-3 hover:text-white transition-colors"
        >
          <Image src="/mail.png" alt="Email" width={24} height={24} />
          <span className="text-sm sm:text-base font-medium">
            wojkudelko@gmail.com
          </span>
        </a>
      </div>
    </section>
  );
};

export default ContactForm;
