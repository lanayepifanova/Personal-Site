import { useEffect, type ReactNode } from "react";
import { useLocation } from "wouter";
import { usePageMeta } from "@/hooks/usePageMeta";
import ResumeSection, { BuildingSection } from "./Engineering";
import EngineeringProjectsSection from "./EngineeringProjects";
import MediaSection from "./Media";
import CommunitiesSection from "./Communities";

const tabIds = ["resume", "projects", "media", "communities"];

export default function Home() {
  const [, setLocation] = useLocation();

  usePageMeta({
    title: "Lana Yepifanova",
    description:
      "Lana Yepifanova is a senior at Rice University, the founder of Unitbot, and a co-founder of Rice Residency.",
    canonicalPath: "/",
  });

  useEffect(() => {
    // Old one-page links like /#media now live on their own tab (#building stays here).
    const id = window.location.hash.slice(1);
    if (tabIds.includes(id)) setLocation(`/${id}`, { replace: true });
    else if (id === "building") document.getElementById("building")?.scrollIntoView();
  }, [setLocation]);

  return (
    <div className="space-y-6">
      <p>
        I am a senior at{" "}
        <a href="https://www.rice.edu/" target="_blank" rel="noopener noreferrer">
          Rice University
        </a>{" "}
        (Will Rice College) based in Houston, Texas. I grew up in New York City around the Forest Hills area. I will
        be based in San Francisco, California after graduating in May 2027.
      </p>

      <section id="building" className="space-y-6 pt-4">
        <h2 className="text-[22px] font-bold">Building</h2>
        <BuildingSection />
      </section>
    </div>
  );
}

function TabPage({
  title,
  path,
  description,
  children,
}: {
  title: string;
  path: string;
  description: string;
  children: ReactNode;
}) {
  usePageMeta({ title: `${title} | Lana Yepifanova`, description, canonicalPath: path });

  return (
    <div className="space-y-6">
      <h2 className="text-[22px] font-bold">{title}</h2>
      {children}
    </div>
  );
}

export function ResumePage() {
  return (
    <TabPage
      title="Resume"
      path="/resume"
      description="Lana Yepifanova's internships and engineering work, from commodities trading to civil engineering."
    >
      <ResumeSection />
    </TabPage>
  );
}

export function ProjectsPage() {
  useEffect(() => {
    // Links like /projects#repairing-the-leak jump to that project.
    const id = window.location.hash.slice(1);
    if (!id) return;
    const frame = requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView());
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <TabPage
      title="Projects"
      path="/projects"
      description="Lana Yepifanova's projects."
    >
      <EngineeringProjectsSection />
    </TabPage>
  );
}

export function MediaPage() {
  return (
    <TabPage
      title="Media"
      path="/media"
      description="Lana Yepifanova's short-form videos, the Leading Owls Podcast, and her piano YouTube channel."
    >
      <MediaSection />
    </TabPage>
  );
}

export function CommunitiesPage() {
  return (
    <TabPage
      title="Communities"
      path="/communities"
      description="Hacker houses, sports, music, dance, volunteering, and travel."
    >
      <CommunitiesSection />
    </TabPage>
  );
}
