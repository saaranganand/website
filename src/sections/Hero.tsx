import memojiImage from "@/assets/images/memoji-computer.png";
import Image from "next/image";
import { ArrowDownIcon, ArrowUpRightIcon } from "@/components/icons";
import { ScrollLink } from "@/components/ScrollLink";

const AVAILABLE = false;

export const HeroSection = () => {
  return (
    <section id="home" className="py-24 md:py-36 lg:py-44 relative z-0 overflow-x-clip">
      <div className="absolute inset-0 pointer-events-none [mask-image:linear-gradient(to_bottom,transparent,black_10%,black_70%,transparent)]">
        <div className="size-[620px] hero-ring"></div>
        <div className="size-[820px] hero-ring"></div>
        <div className="size-[1020px] hero-ring"></div>
        <div className="size-[1220px] hero-ring"></div>
      </div>
      <div className="container">
        <div className="flex flex-col items-center">
          <Image
            src={memojiImage}
            sizes="100px"
            // Above the fold, so don't wait for lazy loading. Not `preload`:
            // the largest element up here is the intro text, not this image
            loading="eager"
            className="size-[100px] [filter:drop-shadow(1px_0_0_#047857)_drop-shadow(-1px_0_0_#047857)_drop-shadow(0_1px_0_#047857)_drop-shadow(0_-1px_0_#047857)]"
            alt="Person smirking"
          />
          <div className="bg-gray-950 border border-gray-800 px-4 py-1.5 inline-flex items-center gap-4 rounded-lg">
            <div className="bg-green-500 size-2.5 rounded-full relative">
              <div className="bg-green-500 absolute inset-0 rounded-full animate-ping-large motion-reduce:animate-none"></div>
            </div>
            <div className="text-sm font-medium">
              {AVAILABLE ? "Available for new projects" : "Part-time SWE at Grit Financial Inc."}
            </div>
          </div>
        </div>
        <div className="max-w-lg mx-auto">
          <h1 className="font-serif text-3xl md:text-5xl text-center mt-8 tracking-wide">
            Saarang Anand
          </h1>
          <p className="mt-4 text-center text-white/60 md:text-lg">
            Computer Science Honours student @ SFU and full stack software engineer. Passionate about building efficient systems and automating repetitive tasks.
          </p>
        </div>
        <div className="flex flex-col md:flex-row justify-center items-center mt-8 gap-4">
          <ScrollLink
            href="#projects"
            className="inline-flex items-center gap-2 border border-white/15 px-6 h-12 rounded-xl hover:bg-white/5 transition duration-300"
          >
            <span className="font-semibold">Explore My Work</span>
            <ArrowDownIcon className="size-4" />
          </ScrollLink>
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener"
            className="inline-flex items-center gap-2 border border-white/15 px-6 h-12 rounded-xl hover:bg-white/5 transition duration-300"
          >
            <span className="font-semibold">Resume</span>
            <ArrowUpRightIcon className="size-4" />
          </a>
          <a href="mailto:saaranganand2013@gmail.com" className="inline-flex items-center gap-2 border border-white bg-white text-gray-900 h-12 px-6 rounded-xl hover:bg-white/70 transition duration-300">
            <span>👋</span>
            <span className="font-semibold">Let&apos;s Connect</span>
          </a>
        </div>
      </div>
    </section>
  );
};
