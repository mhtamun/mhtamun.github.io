// Main Portfolio Page (SEO handled in layout.tsx)
// This page showcases the CV/Portfolio of Maruf Hossain

import ClientAnimations from "@/components/client-animations";
import Education from "@/components/education";
import Experience from "@/components/experiences";
import Footer from "@/components/footer";
import Hero from "@/components/hero";
import Interests from "@/components/interests";
import Navbar from "@/components/navbar";
import PrintView from "@/components/print-view";
import Projects from "@/components/projects";
import ScrollProgress from "@/components/scroll-progress";
import Skills from "@/components/skills";
import Summary from "@/components/summary";

import { portfolioData } from "@/data/portfolio-data";

export default function Home() {
  return (
    <>
      <ClientAnimations />

      <div className="parallax-container qb-wash">
        <ScrollProgress />
        <div className="parallax-layer parallax-front">
          <Navbar navItems={portfolioData.navItems} />
          <Hero
            data={{
              ...portfolioData.hero,
              socialLinks: {
                github: portfolioData.summary.contactInfo.github,
                linkedin: portfolioData.summary.contactInfo.linkedin,
              },
            }}
          />
          <Summary data={portfolioData.summary} />
          <Experience data={portfolioData.experiences} />
          <Skills data={portfolioData.skills} />
          <Projects data={portfolioData.projects} />
          <Education data={portfolioData.education} />
          <Interests data={portfolioData.interests} />
          <Footer data={portfolioData.footer} />
        </div>
      </div>

      <div className="hidden print:block">
        <PrintView />
      </div>
    </>
  );
}
