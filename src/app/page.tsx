import { Header } from "@/sections/Header"
import { HeroSection } from "@/sections/Hero";
import { ProjectsSection } from "@/sections/Projects"
import { ExperienceSection } from "@/sections/Experience";
import { AboutSection } from "@/sections/About";
import { ContactSection } from "@/sections/Contact";
import { Footer } from "@/sections/Footer";
import { siteDescription, siteName, siteUrl, socialLinks } from "@/lib/site";

// Structured data so search engines know this page is about a person
const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: siteName,
  url: siteUrl,
  description: siteDescription,
  jobTitle: "Software Developer",
  worksFor: {
    "@type": "Organization",
    name: "Grit Financial Inc.",
  },
  sameAs: socialLinks.map((link) => link.href),
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          // Escape "<" so the JSON can never close the script tag early
          __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <Header />
      <main>
        <HeroSection />
        <ProjectsSection />
        <ExperienceSection />
        <AboutSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
