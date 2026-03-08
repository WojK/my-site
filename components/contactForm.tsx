import Image from "next/image";
import { NoiseBackground } from "./ui/noise-background";
import { SparklesCore } from "./ui/sparkles";

const ContactForm = () => {
  return (
    <section className="mt-16 flex flex-col items-center justify-center text-center px-6">
      <h2 className="text-3xl sm:text-4xl font-bold text-white relative">
        Contact me
        <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 h-[2px] w-[98%] bg-gradient-to-r from-blue-200 via-blue-500 to-blue-900 rounded-full"></span>{" "}
      </h2>

      <p className="text-neutral-400 mt-6 max-w-xl text-xs md:text-base">
        Have a question, project idea, or just want to connect?
        <br /> Feel free to send me a message.
      </p>

      <form className="mt-8 w-full max-w-xl flex flex-col gap-6">
        <input
          type="text"
          placeholder="Your name"
          className="bg-neutral-900 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500 transition"
        />

        <input
          type="email"
          placeholder="Your email"
          className="bg-neutral-900 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500 transition"
        />

        <textarea
          placeholder="Your message..."
          rows={4}
          className="bg-neutral-900 border border-white/10 rounded-xl px-4 py-3 text-white resize-none focus:outline-none focus:border-blue-500 transition"
        />

        <NoiseBackground
          gradientColors={[
            "rgb(37, 99, 235)",
            "rgb(59, 130, 246)",
            "rgb(147, 197, 253)",
          ]}
        >
          <button
            type="submit"
            className="w-full py-3 rounded-xl font-semibold text-white
         active:scale-[0.98]
         transition-all duration-300
         cursor-pointer"
          >
            Send Message
          </button>
        </NoiseBackground>
      </form>

      <div className="mt-12 flex flex-col md:flex-row items-center justify-center gap-4 md:gap-12 text-neutral-300 mb-2">
        <a
          href="tel:+48511893145"
          className="flex items-center gap-3 hover:text-white transition-colors"
        >
          <Image
            src="/phone.png"
            alt="Phone"
            width={24}
            height={24}
            className="opacity-80"
          />
          <span className="text-sm sm:text-base font-medium">
            +48 511 893 145
          </span>
        </a>

        <a
          href="mailto:wojkudelko@gmail.com"
          className="flex items-center gap-3 hover:text-white transition-colors"
        >
          <Image
            src="/mail.png"
            alt="Email"
            width={24}
            height={24}
            className="opacity-80"
          />
          <span className="text-sm sm:text-base font-medium">
            wojkudelko@gmail.com
          </span>
        </a>
      </div>
      <div className="w-[14rem] md:w-[44rem] h-40 relative">
        <div className="absolute left-1/2 -translate-x-1/2 top-0 bg-gradient-to-r from-transparent via-indigo-500 to-transparent h-[2px] w-3/4 blur-sm" />
        <div className="absolute left-1/2 -translate-x-1/2 top-0 bg-gradient-to-r from-transparent via-indigo-500 to-transparent h-px w-3/4" />

        <div className="absolute left-1/2 -translate-x-1/2 top-0 bg-gradient-to-r from-transparent via-sky-500 to-transparent h-[5px] w-1/4 blur-sm" />
        <div className="absolute left-1/2 -translate-x-1/2 top-0 bg-gradient-to-r from-transparent via-sky-500 to-transparent h-px w-1/4" />

        <SparklesCore
          background="transparent"
          minSize={0.4}
          maxSize={1}
          particleDensity={1200}
          className="w-full h-full"
          particleColor="#FFFFFF"
        />

        <div className="absolute inset-0 w-full h-full bg-black [mask-image:radial-gradient(350px_200px_at_top,transparent_20%,white)]"></div>
      </div>
    </section>
  );
};

export default ContactForm;
