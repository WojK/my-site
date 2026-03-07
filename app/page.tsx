import { AsciiArt } from "@/components/ui/ascii-art";
import { CanvasText } from "@/components/ui/canvas-text";
import { FlipWords } from "@/components/ui/flip-words";
import { HeroHighlight } from "@/components/ui/hero-highlight";
import { TextRevealCard } from "@/components/ui/text-reveal-card";
import { TypewriterEffectSmooth } from "@/components/ui/typewriter-effect";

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
            <h2 className="text-2xl font-bold">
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
        <div className="w-[550px] h-[550px] rounded-full overflow-clip">
          <AsciiArt
            // src={"/me.webp"}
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

      <div className="text-md md:text-3xl flex flex-col items-center mb-10 mt-10">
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
      <div>
        {/* <TextRevealCard
          text="You know the business"
          revealText="I know the technology"
        /> */}
      </div>
    </div>
  );
}
