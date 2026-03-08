import ContactForm from "@/components/contactForm";
import { AsciiArt } from "@/components/ui/ascii-art";
import { BackgroundGradient } from "@/components/ui/background-gradient";
import { CanvasText } from "@/components/ui/canvas-text";
import { FlipWords } from "@/components/ui/flip-words";
import { HeroHighlight } from "@/components/ui/hero-highlight";
import { Keyboard } from "@/components/ui/keyboard";
import { NoiseBackground } from "@/components/ui/noise-background";
import { PointerHighlight } from "@/components/ui/pointer-highlight";
import { SparklesCore } from "@/components/ui/sparkles";
import { TextRevealCard } from "@/components/ui/text-reveal-card";
import { TypewriterEffectSmooth } from "@/components/ui/typewriter-effect";
import Image from "next/image";

const words = [
  { text: "Hi," },
  { text: "I'm" },
  { text: "Wojtek.", className: "text-blue-500 dark:text-blue-500" },
];

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen items-center  font-sans bg-black pb-20">
      <HeroHighlight className="overflow-clip">
        <div>
          <div className="flex flex-col items-center justify-center h-[18rem]">
            <TypewriterEffectSmooth words={words} />
            <h2 className="text-2xl md:text-3xl font-bold">
              <CanvasText
                text="Software Engineer"
                backgroundClassName="bg-blue-600 dark:bg-blue-700"
                colors={[
                  "rgba(0, 153, 255, 1)",
                  "rgba(0, 153, 255, 0.9)",
                  "rgba(0, 153, 255, 0.8)",
                  "rgba(0, 153, 255, 0.7)",
                  "rgba(0, 153, 255, 0.6)",
                  "rgba(0, 153, 255, 0.5)",
                  "rgba(0, 153, 255, 0.4)",
                  "rgba(0, 153, 255, 0.3)",
                  "rgba(0, 153, 255, 0.2)",
                  "rgba(0, 153, 255, 0.1)",
                ]}
                lineGap={4}
                animationDuration={20}
              />
            </h2>
          </div>
        </div>
        <div className="w-full aspect-square md:w-137.5 md:h-137.5 rounded-full overflow-clip">
          <AsciiArt
            src={"/me_bg.webp"}
            resolution={500}
            charset="binary"
            color="#ffff"
            inverted={false}
            animated={false}
            className="mx-auto aspect-square w-full max-w-lg bg-neutral-950"
          />
        </div>
      </HeroHighlight>
      <div className="text-md md:text-3xl flex flex-col items-center mt-16">
        <div>
          Let's turn ideas into
          <FlipWords words={["impactful", "meaningful", "successful"]} />
          products
        </div>
        <div>
          and build
          <FlipWords words={["robust", "scalable", "reliable"]} />
          solutions.
        </div>
      </div>
      <div className="w-full h-60 items-center mt-16 justify-center hidden md:flex">
        <TextRevealCard
          text="You know the business"
          revealText="I know the technology"
        />
      </div>
      <div className="mt-16 flex flex-col gap-x-4 flex-wrap justify-center items-center gap-y-2 px-4">
        <h2 className="mb-6 text-3xl sm:text-4xl font-bold text-white relative text-center">
          Technologies I Enjoy Working With
          <span className="absolute -bottom-2 left-1/2 -translate-1/2  h-0.75 w-[98%] bg-gradient-to-r from-blue-200 via-blue-500 to-blue-900 rounded-full"></span>
        </h2>
        <div className="flex flex-row  gap-x-4 flex-wrap justify-center items-center gap-y-2">
          <BackgroundGradient className="rounded-full bg-black p-4 w-20 aspect-square flex items-center justify-center">
            <img src="/JavaScript.png" />
          </BackgroundGradient>
          <BackgroundGradient className="rounded-full bg-black p-4 w-20 aspect-square flex items-center justify-center">
            <img src="/TypeScript.png" />
          </BackgroundGradient>
          <BackgroundGradient className="rounded-full bg-black p-4 w-20 aspect-square flex items-center justify-center">
            <img src="/Nestjs.png" />
          </BackgroundGradient>
          <BackgroundGradient className="rounded-full bg-black p-4 w-20 aspect-square flex items-center justify-center">
            <img src="/Java.png" />
          </BackgroundGradient>
          <BackgroundGradient className="rounded-full bg-black p-4 w-20 aspect-square flex items-center justify-center">
            <img src="/React.png" />
          </BackgroundGradient>
          <BackgroundGradient className="rounded-full bg-black p-4 w-20 aspect-square flex items-center justify-center">
            <img src="/Nextjs.webp" />
          </BackgroundGradient>
          <BackgroundGradient className="rounded-full bg-black p-4 w-20 aspect-square flex items-center justify-center">
            <img src="/TailwindCSS.png" />
          </BackgroundGradient>
          <BackgroundGradient className="rounded-full bg-black p-4 w-20 aspect-square flex items-center justify-center">
            <img src="/MongoDB.png" />
          </BackgroundGradient>
        </div>
      </div>
      <h2 className="mb-8 text-3xl sm:text-4xl font-bold text-white relative text-center mt-16">
        Education
        <span className="absolute -bottom-2 left-1/2 -translate-1/2  h-0.75 w-[98%] bg-gradient-to-r from-blue-200 via-blue-500 to-blue-900 rounded-full"></span>
      </h2>

      <div className="max-w-4xl mx-auto flex flex-col gap-4 px-4">
        <div className="flex items-start gap-6 bg-[#0d1b2a] border border-white/10 rounded-xl p-8 shadow-lg hover:border-white/20 transition">
          <Image
            src="/WUT.png"
            alt="Warsaw University of Technology"
            width={70}
            height={70}
            className="rounded-full bg-white p-1"
          />

          <div>
            <p className="text-sm tracking-widest text-neutral-400 mb-2">
              2020 – 2025
            </p>

            <PointerHighlight
              rectangleClassName="bg-blue-100 dark:bg-blue-900 border-blue-300 dark:border-blue-700"
              pointerClassName="text-blue-500 h-3 w-3"
              containerClassName="inline-block"
            >
              <h3 className="text-xl sm:text-2xl font-bold text-white relative z-10">
                Warsaw University of Technology
              </h3>
            </PointerHighlight>

            <ul className="mt-3 text-neutral-300 list-disc list-inside">
              <li>Applied Computer Science</li>
            </ul>
          </div>
        </div>

        <div className="flex items-start gap-6 bg-[#0d1b2a] border border-white/10 rounded-xl p-8 shadow-lg hover:border-white/20 transition">
          <Image
            src="/SapienzaUniversita.png"
            alt="Sapienza Università di Roma"
            width={70}
            height={70}
            className="rounded-full bg-white p-1"
          />

          <div>
            <p className="text-sm tracking-widest text-neutral-400 mb-2">
              09.2025 – 02.2026
            </p>

            <PointerHighlight
              rectangleClassName="bg-[#f8d7da] dark:bg-[#8C1D18]/40 border-[#A41E22] dark:border-[#A41E22]"
              pointerClassName="text-[#A41E22] h-3 w-3"
              containerClassName="inline-block"
            >
              <h3 className="text-xl sm:text-2xl font-bold text-white relative z-10">
                Sapienza Università di Roma
              </h3>
            </PointerHighlight>

            <ul className="mt-3 text-neutral-300 list-disc list-inside">
              <li>Computer Science</li>
              <li>Exchange Student</li>
            </ul>
          </div>
        </div>
      </div>

      <ContactForm />
    </div>
  );
}
