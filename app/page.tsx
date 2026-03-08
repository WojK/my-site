import ContactForm from "@/components/contactForm";
import { CardBody, CardContainer, CardItem } from "@/components/ui/3d-card";
import { AnimatedTooltip } from "@/components/ui/animated-tooltip";
import { AsciiArt } from "@/components/ui/ascii-art";
import { BackgroundGradient } from "@/components/ui/background-gradient";
import { CanvasText } from "@/components/ui/canvas-text";
import { FlipWords } from "@/components/ui/flip-words";
import { HeroHighlight } from "@/components/ui/hero-highlight";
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

const people = [
  {
    id: 1,
    name: "Marcin Bis",
    image: "/Marcin.jpeg",
    link: "https://www.linkedin.com/in/marcin-bis-b62a22a3/",
  },
  {
    id: 2,
    name: "Jakub Szczygielski",
    image: "/Jakub.jpeg",
    link: "https://www.linkedin.com/in/jakub-szczygielski-420a4b260/",
  },
  {
    id: 3,
    name: "Michał Żdanuk",
    image: "/Michal.jpeg",
    link: "https://github.com/MichalZdanuk",
  },
  {
    id: 4,
    name: "Filip Leszek",
    image: "/Filip.jpeg",
    link: "https://www.linkedin.com/in/filip-leszek-8129ab235/",
  },
  {
    id: 5,
    name: "Rafał Sulowski",
    image: "/Rafal.jpeg",
    link: "https://www.linkedin.com/in/rafal-sulowski/",
  },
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

      <h2 className="mb-8 text-3xl sm:text-4xl font-bold text-white relative text-center mt-16">
        Last Project
        <span className="absolute -bottom-2 left-1/2 -translate-1/2  h-0.75 w-[98%] bg-gradient-to-r from-blue-200 via-blue-500 to-blue-900 rounded-full"></span>
      </h2>

      <CardContainer className="inter-var px-4">
        <CardBody className="relative group/card  hover:shadow-2xl hover:shadow-emerald-500/[0.1] bg-black border-white/[0.2] w-auto sm:w-[30rem] h-auto rounded-xl p-6 border  ">
          <CardItem translateZ="50" className="text-xl font-bold text-white">
            <a href="https://www.kompozytidrewno.pl/" target="_blank">
              kompozytidrewno.pl
            </a>
          </CardItem>
          <CardItem
            as="p"
            translateZ="60"
            className="text-sm max-w-sm mt-2 text-neutral-300"
          >
            Business website built to showcase products, services, and company
            information.
          </CardItem>
          <CardItem translateZ="100" className="w-full mt-4">
            <img
              src="kompozytidrewno.jpeg"
              height="800"
              width="800"
              className="w-full object-cover rounded-xl group-hover/card:shadow-xl"
              alt="thumbnail"
            />
          </CardItem>
          <CardItem
            translateZ="40"
            className="flex flex-wrap gap-2 mt-4 items-center"
          >
            <BackgroundGradient
              containerClassName="p-[2px]"
              className="rounded-full bg-black p-1 w-12 aspect-square flex items-center justify-center"
            >
              <img src="/Nextjs.webp" />
            </BackgroundGradient>
            <BackgroundGradient
              containerClassName="p-[2px]"
              className="rounded-full bg-black p-1 w-12 aspect-square flex items-center justify-center"
            >
              <img src="/TailwindCSS.png" />
            </BackgroundGradient>
          </CardItem>
        </CardBody>
      </CardContainer>

      <h2 className="mb-8 text-3xl sm:text-4xl font-bold text-white relative text-center mt-16">
        Great Developers I've Collaborated With
        <span className="absolute -bottom-2 left-1/2 -translate-1/2  h-0.75 w-[98%] bg-gradient-to-r from-blue-200 via-blue-500 to-blue-900 rounded-full"></span>
      </h2>
      <div className="flex flex-row items-center justify-center w-full">
        <AnimatedTooltip items={people} />
      </div>

      <ContactForm />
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
    </div>
  );
}
