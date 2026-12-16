import type { ReactNode } from "react";
import type { StaticImageData } from "next/image";
import { twMerge } from "tailwind-merge";
import { CheckCircleIcon, PlayIcon } from "@/components/icons";
import { SectionHeader } from "@/components/SectionHeader";
import { Card } from "@/components/Card";
import { CertificateCard } from "@/components/MediaCard";
import { SwapButton, SwapStack } from "@/components/SwapStack";
import { VideoCard } from "@/components/VideoCard";
import googleResearchCertificate from "@/assets/images/google_research_cert.jpeg";
import gdscCertificate from "@/assets/images/GDSC_22-23_Core_Team_Certificate_-_2023-08-17T210802_301-transformed.jpeg";
import workshopThumbnail from "@/assets/images/dns-workshop-thumbnail.jpg";

// A certificate or video shown on the site itself, tucked behind its role card
type Showcase = {
  /** Text of the button in the role card that brings it forward */
  label: string;
  /** What it is, for assistive tech */
  name: string;
} & (
  | { kind: "certificate"; image: StaticImageData; alt: string }
  | { kind: "video"; youtubeId: string; thumbnail: StaticImageData }
);

type Experience = {
  company: string;
  period: string;
  roles: { title: string; period?: string }[];
  highlights: string[];
  showcase?: Showcase;
};

type Leadership = {
  organization: string;
  role: string;
  period: string;
  hours: string;
  highlights: string[];
  showcase?: Showcase;
};

const isCurrent = (period: string) => period.includes("Present");

const experiences: Experience[] = [
  {
    company: "Grit Financial Inc.",
    period: "2024 - Present",
    roles: [
      { title: "Software Developer", period: "Part-time · Sep 2026 - Present" },
      { title: "Software Developer Intern", period: "Summers 2024 - 2026" },
    ],
    highlights: [
      "Architected an end-to-end Playwright test automation platform, cutting manual regression time by 80% across 6 core workflows",
      "Diagnose production issues on the Earned-Wage Access product and turn recurring ones into backend fixes and product improvements",
      "Migrated hard-coded legacy data to cloud storage, reducing technical debt and improving security",
      "Automated string localization for an application rebrand with scripts that streamlined API integration",
    ],
  },
  {
    company: "Tangent Lab @ SFU",
    period: "Sep 2025 - Present",
    roles: [
      { title: "Research Lead", period: "Jan 2026 - Present" },
      { title: "Research Assistant", period: "Sep - Dec 2025" },
    ],
    highlights: [
      "Led a team of 3 through the design and development of SpeakSwarm",
      "Collected in-person system evaluation data and presented the work at a research symposium",
      "Led development of swarm robot interactions for emotion regulation",
    ],
  },
  {
    company: "Simon Fraser University",
    period: "Sep 2024 - May 2025",
    roles: [{ title: "Research Assistant" }],
    highlights: [
      "Collaborated with undergraduate researchers on LLM-driven Intent-Based Networking, the research behind netAI",
      "Prototyped experiments relating networking metrics to QoE for haptic data",
      "Designed and presented a research poster at an on-campus conference",
    ],
    showcase: {
      kind: "certificate",
      label: "Google Research certificate",
      name: "Google Research certificate",
      image: googleResearchCertificate,
      alt: "Google Research certificate of participation presented to Saarang Anand for attending the 2023-2024 Explore Computer Science Research Workshop at Simon Fraser University",
    },
  },
];

const leadership: Leadership[] = [
  {
    organization: "Developers & Systems Club",
    role: "Executive Director",
    period: "Jan 2023 - Sep 2026",
    hours: "~500 volunteer hours",
    highlights: [
      "Hosted a 2-hour game development workshop attended by 30+ students",
      "Built Python and Kotlin libraries used in club programming competitions",
      "Led community engagement and programming content creation",
      "Owned the club's finances, including bookkeeping and transaction tracking",
    ],
    showcase: {
      kind: "video",
      label: "Watch my workshop",
      name: "DNS x GameDev Raylib Workshop #1",
      youtubeId: "kLs5zaqYha4",
      thumbnail: workshopThumbnail,
    },
  },
  {
    organization: "Google Developer Student Club",
    role: "Executive",
    period: "Jan 2023 - May 2025",
    hours: "~400 volunteer hours",
    highlights: [
      "Organized technical events and workshops on Google technologies for 100+ students",
      "Developed interactive workshop content to improve attendee learning",
      "Planned monthly events with a team of 6 executives, from logistics to outreach",
    ],
    showcase: {
      kind: "certificate",
      label: "Core Team certificate",
      name: "GDSC Core Team certificate",
      image: gdscCertificate,
      alt: "Google Developer Student Clubs certificate of completion awarded to Saarang Anand for serving as a Core Team Member at Simon Fraser University - Burnaby for the 2022 - 2023 academic year",
    },
  },
];

const showcaseButtonClassName =
  "inline-flex items-center gap-2 py-2 px-3 border border-white/10 rounded-lg text-sm font-semibold text-white/70 transition-colors duration-200 hover:bg-white/5 hover:text-white";

const ShowcaseIcon = ({ showcase, className }: { showcase: Showcase; className: string }) =>
  showcase.kind === "video" ? (
    <PlayIcon className={className} />
  ) : (
    <CheckCircleIcon className={className} />
  );

/**
 * Puts a role card in a stack with its showcase tucked behind it, or leaves
 * the card as it is if it has none.
 */
const ShowcaseStack = ({
  organization,
  showcase,
  children,
}: {
  organization: string;
  showcase?: Showcase;
  children: ReactNode;
}) => {
  if (!showcase) return children;

  return (
    // Room above for the peeking corner
    <SwapStack
      className="mt-4"
      front={{
        name: organization,
        showLabel: `Back to ${organization}`,
        tab: organization,
        content: children,
      }}
      back={{
        name: showcase.name,
        showLabel: `Show ${showcase.name}`,
        aspectRatio:
          showcase.kind === "video" ? 16 / 9 : showcase.image.width / showcase.image.height,
        tab: (
          <>
            <ShowcaseIcon showcase={showcase} className="size-3.5" />
            {showcase.kind === "video" ? "Workshop video" : "Certificate"}
          </>
        ),
        content:
          showcase.kind === "video" ? (
            <VideoCard
              youtubeId={showcase.youtubeId}
              title={showcase.name}
              thumbnail={showcase.thumbnail}
            />
          ) : (
            <CertificateCard image={showcase.image} alt={showcase.alt} />
          ),
      }}
    />
  );
};

export const ExperienceSection = () => {
  return (
    <section id="experience" className="py-12 lg:py-16">
      <div className="container">
        <SectionHeader
          eyebrow="The Journey So Far"
          title="Experience"
          description="Some of the teams I've been part of."
        />

        <div className="mt-10 md:mt-20 flex flex-col gap-8">
          {experiences.map((experience) => (
            <ShowcaseStack
              key={experience.company}
              organization={experience.company}
              showcase={experience.showcase}
            >
              <Card className="md:grid md:grid-cols-5 lg:grid-cols-3">
                <div className="p-6 md:py-8 md:px-10 md:col-span-2 lg:col-span-1">
                  <p className="font-semibold uppercase tracking-widest text-sm text-emerald-300">
                    {experience.period}
                  </p>
                  <h3 className="font-serif text-2xl md:text-3xl mt-2">
                    {experience.company}
                  </h3>
                  {/* Role ladder: most recent role first. Current roles get an
                      emerald dot; a role without its own period goes by the company's */}
                  <ol className="flex flex-col gap-3 mt-5">
                    {experience.roles.map((role, roleIndex) => (
                      <li key={role.title} className="relative pl-5">
                        {roleIndex < experience.roles.length - 1 && (
                          <span className="absolute left-[4.5px] top-3 -bottom-6 w-px bg-white/10" />
                        )}
                        <span
                          className={twMerge(
                            "absolute left-0 top-[7px] size-2.5 rounded-full bg-gray-600",
                            isCurrent(role.period ?? experience.period) && "bg-emerald-300"
                          )}
                        />
                        <p className="font-semibold">{role.title}</p>
                        {role.period && (
                          <p className="text-sm text-white/50">{role.period}</p>
                        )}
                      </li>
                    ))}
                  </ol>
                </div>

                <hr className="border-t-2 border-white/5 mx-6 md:hidden" />

                <div className="p-6 md:col-span-3 md:self-center md:py-8 md:pl-0 md:pr-10 lg:col-span-2">
                  <ul className="flex flex-col gap-4">
                    {experience.highlights.map((highlight) => (
                      <li key={highlight} className="flex gap-2 text-sm md:text-base text-white/50">
                        <CheckCircleIcon className="size-5 md:size-6 shrink-0" />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>

                  {experience.showcase && (
                    <SwapButton className={twMerge(showcaseButtonClassName, "mt-6")}>
                      <span>{experience.showcase.label}</span>
                      <ShowcaseIcon showcase={experience.showcase} className="size-4" />
                    </SwapButton>
                  )}
                </div>
              </Card>
            </ShowcaseStack>
          ))}
        </div>

        <div className="flex items-center gap-4 mt-16 md:mt-20">
          <div className="h-px flex-1 bg-white/10" />
          <p className="uppercase text-sm font-semibold tracking-widest text-white/40 text-center">
            Leadership & Community
          </p>
          <div className="h-px flex-1 bg-white/10" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8 md:mt-12">
          {leadership.map((item) => (
            <ShowcaseStack
              key={item.organization}
              organization={item.organization}
              showcase={item.showcase}
            >
              {/* h-full: fill the grid row, so both cards in a row match */}
              <Card className="p-6 md:p-8 flex flex-col h-full">
                <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
                  <p className="font-semibold uppercase tracking-widest text-sm text-emerald-300">
                    {item.period}
                  </p>
                  <span className="px-3 py-1 rounded-full border border-white/10 text-xs font-semibold text-white/60">
                    {item.hours}
                  </span>
                </div>
                <h3 className="font-serif text-2xl mt-3">{item.organization}</h3>
                <p className="text-white/60 mt-1">{item.role}</p>

                <hr className="border-t-2 border-white/5 mt-4 md:mt-5" />

                <ul className="flex flex-col gap-3 mt-4 mb-6 md:mt-5">
                  {item.highlights.map((highlight) => (
                    <li key={highlight} className="flex gap-2 text-sm text-white/50">
                      <CheckCircleIcon className="size-5 shrink-0" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>

                {item.showcase && (
                  <SwapButton className={twMerge(showcaseButtonClassName, "self-start mt-auto")}>
                    <span>{item.showcase.label}</span>
                    <ShowcaseIcon showcase={item.showcase} className="size-4" />
                  </SwapButton>
                )}
              </Card>
            </ShowcaseStack>
          ))}
        </div>
      </div>
    </section>
  );
};
