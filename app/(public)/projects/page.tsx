import { ProjectsPageContent } from "@/components/public/projects/projects-page-content";
import type { Metadata } from "next";

const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://soloML.dev';

export const metadata: Metadata = {
  title: "Projects",
  description: "Explore AI/ML experiments, web applications, and tools. From machine learning models to full-stack applications.",
  keywords: ["projects", "AI", "machine learning", "web development", "experiments", "portfolio"],
  openGraph: {
    title: "Projects — soloML",
    description: "Explore AI/ML experiments, web applications, and tools.",
    url: `${baseUrl}/projects`,
    type: "website",
    images: [
      {
        url: `${baseUrl}/og-image-projects.png`,
        width: 1200,
        height: 630,
        alt: "soloML Projects",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Projects — soloML",
    description: "Explore AI/ML experiments, web applications, and tools.",
    images: [`${baseUrl}/og-image-projects.png`],
  },
  alternates: {
    canonical: `${baseUrl}/projects`,
  },
};

export default function ProjectsPage() {
  return (
    <div className="pt-24">
      <ProjectsPageContent />
    </div>
  );
}
