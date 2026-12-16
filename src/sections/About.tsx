import { SectionHeader } from "@/components/SectionHeader";
import { Card } from "@/components/Card";
import republicCover from "@/assets/images/book-cover.png";
import sailorCover from "@/assets/images/book-cover-2.png";
import batmanCover from "@/assets/images/book-cover-3.png";
import Image from "next/image";
import JavascriptIcon from "@/assets/icons/square-js.svg";
import TypescriptIcon from "@/assets/icons/ts.svg";
import TailwindIcon from "@/assets/icons/tailwind.svg";
import JavaIcon from "@/assets/icons/java-brands-solid-full.svg";
import CssIcon from "@/assets/icons/css3.svg";
import CIcon from "@/assets/icons/c.svg";
import CsharpIcon from "@/assets/icons/csharp-original.svg";
import CppIcon from "@/assets/icons/cplusplus.svg";
import RIcon from "@/assets/icons/r.svg";
import BashIcon from "@/assets/icons/gnubash.svg";
import LatexIcon from "@/assets/icons/latex.svg";
import TorchIcon from "@/assets/icons/pytorch.svg";
import HuggingIcon from "@/assets/icons/huggingface.svg";
import MPLIcon from "@/assets/icons/matplotlib-original.svg";
import ClaudeIcon from "@/assets/icons/claude.svg";
import NextIcon from "@/assets/icons/nextdotjs.svg";
import NodeIcon from "@/assets/icons/nodedotjs.svg";
import FlaskIcon from "@/assets/icons/flask.svg";
import SprIcon from "@/assets/icons/springboot.svg";
import UnityIcon from "@/assets/icons/unity.svg";
import GodotIcon from "@/assets/icons/godotengine.svg";
import RaylibIcon from "@/assets/icons/raylib.svg";
import SDLIcon from "@/assets/icons/sdl-original.svg";
import OdinIcon from "@/assets/icons/odin.svg";
import MonogameIcon from "@/assets/icons/monogame.svg";
import OpenGLIcon from "@/assets/icons/opengl.svg";
import DockerIcon from "@/assets/icons/docker.svg";
import GCPIcon from "@/assets/icons/googlecloud.svg";
import ActionsIcon from "@/assets/icons/githubactions.svg";
import PostgresIcon from "@/assets/icons/postgresql.svg";
import CmakeIcon from "@/assets/icons/cmake.svg";
import GradleIcon from "@/assets/icons/gradle.svg";
import MavenIcon from "@/assets/icons/apachemaven.svg";
import PostmanIcon from "@/assets/icons/postman.svg";
import JiraIcon from "@/assets/icons/jira.svg";
import FigmaIcon from "@/assets/icons/figma.svg";
import MintIcon from "@/assets/icons/linuxmint.svg";
import PoposIcon from "@/assets/icons/popos.svg";
import FedoraIcon from "@/assets/icons/fedora.svg";
import AndroidIcon from "@/assets/icons/android.svg";
import VScodeIcon from "@/assets/icons/vscode-original.svg";
import PyCharmIcon from "@/assets/icons/pycharm.svg";
import IntellijIcon from "@/assets/icons/intellijidea.svg";
import CLionIcon from "@/assets/icons/clion.svg";
import XCodeIcon from "@/assets/icons/xcode.svg";
import NvimIcon from "@/assets/icons/neovim.svg";
import ffmpegIcon from "@/assets/icons/ffmpeg.svg";
import JnoteIcon from "@/assets/icons/jupyter.svg";
import OpencvIcon from "@/assets/icons/opencv.svg";
import SKLIcon from "@/assets/icons/scikitlearn.svg";
import NumpyIcon from "@/assets/icons/numpy.svg";
import PandasIcon from "@/assets/icons/pandas.svg";
import KotlinIcon from "@/assets/icons/kotlin.svg";
import GitIcon from "@/assets/icons/git.svg";
import LuaIcon from "@/assets/icons/lua.svg";
import HTMLIcon from "@/assets/icons/html5.svg";
import ReactIcon from "@/assets/icons/react.svg";
import GithubIcon from "@/assets/icons/github.svg";
import PythonIcon from "@/assets/icons/python-logo-only.svg";
import { ArrowUpRightIcon } from "@/components/icons";
import mapImage from "@/assets/images/map.png";
import smileMemoji from "@/assets/images/memoji-smile.png";
import { CardHeader } from "@/components/CardHeader";
import { ToolboxItems } from "@/components/ToolboxItems";
import { FloatingHobbies } from "@/components/FloatingHobbies";
import { BookStack } from "@/components/BookStack";

const toolboxItems = [
  {
    title: "JavaScript",
    icon: JavascriptIcon,
    href: "https://developer.mozilla.org/en-US/docs/Web/JavaScript",
  },
  {
    title: "TypeScript",
    icon: TypescriptIcon,
    href: "https://www.typescriptlang.org/",
  },
  {
    title: "HTML5",
    icon: HTMLIcon,
    href: "https://developer.mozilla.org/en-US/docs/Web/HTML",
  },
  {
    title: "CSS3",
    icon: CssIcon,
    href: "https://developer.mozilla.org/en-US/docs/Web/CSS",
  },
  {
    title: "React",
    icon: ReactIcon,
    href: "https://react.dev/",
  },
  {
    title: "Tailwind",
    icon: TailwindIcon,
    href: "https://tailwindcss.com/",
  },
  {
    title: "Git",
    icon: GitIcon,
    href: "https://git-scm.com/",
  },
  {
    title: "Github",
    icon: GithubIcon,
    href: "https://github.com",
  },
  {
    title: "Python",
    icon: PythonIcon,
    href: "https://www.python.org",
  },
  {
    title: "C",
    icon: CIcon,
    href: "https://www.c-language.org/",
  },
  {
    title: "C++",
    icon: CppIcon,
    href: "https://cplusplus.com/",
  },
  {
    title: "Java",
    icon: JavaIcon,
    href: "https://www.java.com/en/",
  },
  {
    title: "C#",
    icon: CsharpIcon,
    href: "https://learn.microsoft.com/en-us/dotnet/csharp/",
  },
  {
    title: "Lua",
    icon: LuaIcon,
    href: "https://www.lua.org/",
  },
  {
    title: "Kotlin",
    icon: KotlinIcon,
    href: "https://kotlinlang.org/",
  },
  {
    title: "R",
    icon: RIcon,
    href: "https://www.r-project.org/",
  },
  {
    title: "Bash",
    icon: BashIcon,
    href: "https://www.gnu.org/software/bash/",
  },
  {
    title: "LaTeX",
    icon: LatexIcon,
    href: "https://www.latex-project.org/",
  },
  {
    title: "PyTorch",
    icon: TorchIcon,
    href: "https://pytorch.org/",
  },
  {
    title: "HuggingFace",
    icon: HuggingIcon,
    href: "https://huggingface.co/",
  },
  {
    title: "OpenCV",
    icon: OpencvIcon,
    href: "https://opencv.org/",
  },
  {
    title: "Scikit-Learn",
    icon: SKLIcon,
    href: "https://scikit-learn.org/",
  },
  {
    title: "Numpy",
    icon: NumpyIcon,
    href: "https://numpy.org/",
  },
  {
    title: "pandas",
    icon: PandasIcon,
    href: "https://pandas.pydata.org/",
  },
  {
    title: "Matplotlib",
    icon: MPLIcon,
    href: "https://matplotlib.org/",
  },
  {
    title: "Claude",
    icon: ClaudeIcon,
    href: "https://claude.ai/",
  },
  {
    title: "Next.js",
    icon: NextIcon,
    href: "https://nextjs.org/",
  },
  {
    title: "Node.js",
    icon: NodeIcon,
    href: "https://nodejs.org/",
  },
  {
    title: "Flask",
    icon: FlaskIcon,
    href: "https://flask.palletsprojects.com/",
  },
  {
    title: "Java Spring",
    icon: SprIcon,
    href: "https://spring.io/projects/spring-boot",
  },
  {
    title: "Unity",
    icon: UnityIcon,
    href: "https://unity.com/",
  },
  {
    title: "Godot",
    icon: GodotIcon,
    href: "https://godotengine.org/",
  },
  {
    title: "Raylib",
    icon: RaylibIcon,
    href: "https://www.raylib.com/",
  },
  {
    title: "SDL",
    icon: SDLIcon,
    href: "https://www.libsdl.org/",
  },
  {
    title: "Odin",
    icon: OdinIcon,
    href: "https://odin-lang.org/",
  },
  {
    title: "Monogame",
    icon: MonogameIcon,
    href: "https://monogame.net/",
  },
  {
    title: "OpenGL",
    icon: OpenGLIcon,
    href: "https://www.opengl.org/",
  },
  {
    title: "Docker",
    icon: DockerIcon,
    href: "https://www.docker.com/",
  },
  {
    title: "GCP",
    icon: GCPIcon,
    href: "https://cloud.google.com/",
  },
  {
    title: "Github Actions",
    icon: ActionsIcon,
    href: "https://github.com/features/actions",
  },
  {
    title: "PostgreSQL",
    icon: PostgresIcon,
    href: "https://www.postgresql.org/",
  },
  {
    title: "CMake",
    icon: CmakeIcon,
    href: "https://cmake.org/",
  },
  {
    title: "Gradle",
    icon: GradleIcon,
    href: "https://gradle.org/",
  },
  {
    title: "Maven",
    icon: MavenIcon,
    href: "https://maven.apache.org/",
  },
  {
    title: "Postman",
    icon: PostmanIcon,
    href: "https://www.postman.com/",
  },
  {
    title: "Jira",
    icon: JiraIcon,
    href: "https://www.atlassian.com/software/jira",
  },
  {
    title: "Figma",
    icon: FigmaIcon,
    href: "https://www.figma.com/",
  },
  {
    title: "Linux Mint",
    icon: MintIcon,
    href: "https://linuxmint.com/",
  },
  {
    title: "Pop!_OS",
    icon: PoposIcon,
    href: "https://system76.com/pop/",
  },
  {
    title: "Fedora Linux",
    icon: FedoraIcon,
    href: "https://fedoraproject.org/",
  },
  {
    title: "Android",
    icon: AndroidIcon,
    href: "https://www.android.com/",
  },
  {
    title: "VSCode",
    icon: VScodeIcon,
    href: "https://code.visualstudio.com/",
  },
  {
    title: "PyCharm",
    icon: PyCharmIcon,
    href: "https://www.jetbrains.com/pycharm/",
  },
  {
    title: "IntelliJ",
    icon: IntellijIcon,
    href: "https://www.jetbrains.com/idea/",
  },
  {
    title: "CLion",
    icon: CLionIcon,
    href: "https://www.jetbrains.com/clion/",
  },
  {
    title: "XCode",
    icon: XCodeIcon,
    href: "https://developer.apple.com/xcode/",
  },
  {
    title: "Neovim",
    icon: NvimIcon,
    href: "https://neovim.io/",
  },
  {
    title: "FFmpeg",
    icon: ffmpegIcon,
    href: "https://ffmpeg.org/",
  },
  {
    title: "Jupyter Notebook",
    icon: JnoteIcon,
    href: "https://jupyter.org/",
  },
];

const books = [
  {
    title: "The Republic",
    author: "Plato",
    cover: republicCover,
    href: "https://www.goodreads.com/book/show/30289.The_Republic",
  },
  {
    title: "The Sailor Who Fell from Grace with the Sea",
    author: "Yukio Mishima",
    cover: sailorCover,
    href: "https://www.goodreads.com/en/book/show/162332.The_Sailor_Who_Fell_from_Grace_with_the_Sea",
  },
  {
    title: "Absolute Batman, Vol. 1",
    author: "Scott Snyder & Nick Dragotta",
    cover: batmanCover,
    href: "https://www.goodreads.com/book/show/223329645-absolute-batman-vol-1",
  },
];

const hobbies = [
  {
    title: "Drumming",
    emoji: "🥁",
    left: "5%",
    top: "5%",
  },
  {
    title: "Badminton",
    emoji: "🏸",
    left: "50%",
    top: "5%",
  },
  {
    title: "Hiking",
    emoji: "🥾",
    left: "35%",
    top: "40%",
  },
  {
    title: "Gaming",
    emoji: "🎮",
    left: "10%",
    top: "35%",
  },
  {
    title: "Music",
    emoji: "🎵",
    left: "70%",
    top: "45%",
  },
  {
    title: "Fitness",
    emoji: "🏋🏽",
    left: "5%",
    top: "65%",
  },
  {
    title: "Biking",
    emoji: "🚲",
    left: "45%",
    top: "70%",
  },
];

const awards = [
  {
    title: "Dean's Honour Roll",
    issuer: "Simon Fraser University",
    terms: [
      {
        label: "Spring 2026",
        href: "https://www.sfu.ca/students/honour-rolls/deans-honour-roll/spring-2026.html",
      },
      {
        label: "Fall 2025",
        href: "https://www.sfu.ca/students/honour-rolls/deans-honour-roll/fall-2025.html",
      },
      {
        label: "Spring 2025",
        href: "https://www.sfu.ca/students/honour-rolls/deans-honour-roll/spring-2025.html",
      },
      {
        label: "Spring 2024",
        href: "https://www.sfu.ca/students/honour-rolls/deans-honour-roll/spring-2024.html",
      },
    ],
  },
];

export const AboutSection = () => {
  return (
    <section id="about" className="py-12 lg:py-16">
      <div className="container">
        <SectionHeader
          eyebrow="A little background"
          title="About Me"
          description="Learn more about who I am, tools I use, and what inspires me."
        />
        <div className="mt-20 flex flex-col gap-8">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-5 lg:grid-cols-3">
            <Card className="h-[320px] flex flex-col md:col-span-2 lg:col-span-1">
              <CardHeader
                title="My Reads"
                description="Books I've been into lately."
              />
              <BookStack books={books} className="flex-1 mb-4" />
            </Card>
            <Card className="h-[320px] md:col-span-3 lg:col-span-2">
              <CardHeader
                title="My Toolbox"
                description="Some of the technologies and tools I'm comfortable using."
              />
              <ToolboxItems
                items={toolboxItems}
                itemsWrapperClassName="animate-move-left [animation-duration:120s] motion-reduce:animate-none"
              />
              <ToolboxItems
                items={toolboxItems}
                className="mt-3"
                itemsWrapperClassName="animate-move-right [animation-duration:100s] motion-reduce:animate-none"
                decorative
              />
            </Card>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-5 lg:grid-cols-3 gap-8">
            <Card className="h-[320px] p-0 flex flex-col md:col-span-3 lg:col-span-2">
              <CardHeader
                title="Beyond the Code"
                description="Some of my interests and hobbies."
                className="px-6 py-6"
              />
              <FloatingHobbies hobbies={hobbies} className="flex-1 mx-3 mb-3" />
            </Card>
            <Card className="h-[320px] p-0 relative md:col-span-2 lg:col-span-1">
              <Image
                src={mapImage}
                alt="Map of the Vancouver area"
                className="h-full w-full object-cover object-left-top"
              />
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 size-20 rounded-full after:content-[''] after:absolute after:inset-0 after:outline after:outline-2 after:-outline-offset-2 after:rounded-full after:outline-gray-950/30">
                <div className="absolute inset-0 rounded-full bg-gradient-to-r from-emerald-300 to-sky-400 -z-20 animate-ping [animation-duration:2s] motion-reduce:animate-none"></div>
                <div className="absolute inset-0 rounded-full bg-gradient-to-r from-emerald-300 to-sky-400 -z-10"></div>
                <Image
                  src={smileMemoji}
                  alt="smiling memoji"
                  sizes="80px"
                  className="size-20 px-1 py-0.5"
                />
              </div>
            </Card>
          </div>
          <Card className="md:grid md:grid-cols-5 lg:grid-cols-3 md:items-center">
            <CardHeader
              title="Recognition"
              description="A few milestones along the way."
              className="md:col-span-2 lg:col-span-1"
            />
            <div className="flex flex-col gap-6 px-6 pb-6 md:col-span-3 md:py-8 md:pl-0 md:pr-10 lg:col-span-2">
              {awards.map((award) => (
                <div key={award.title}>
                  <p className="font-semibold uppercase tracking-widest text-sm text-emerald-300">
                    {award.issuer}
                  </p>
                  <h4 className="font-serif text-2xl mt-2">{award.title}</h4>
                  <div className="flex flex-wrap gap-3 mt-4">
                    {award.terms.map((term) => (
                      <a
                        key={term.href}
                        href={term.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 py-2 px-3 border border-white/10 rounded-lg text-sm font-semibold text-white/70 transition-colors duration-200 hover:bg-white/5 hover:text-white"
                      >
                        <span>{term.label}</span>
                        <ArrowUpRightIcon className="size-4" />
                      </a>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
};
