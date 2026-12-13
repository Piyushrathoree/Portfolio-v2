import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { ExperienceCard } from "@/components/ExperienceCard";
import { Availability } from "@/components/Availability";
import { ConnectBadges } from "@/components/ConnectBadges";
import { GithubCalendar } from "@/components/GithubCalendar";
import { PRList } from "@/components/PRList";
import { ProfilePageJsonLd } from "@/components/JsonLd";
import { ProjectCard } from "@/components/ProjectCard";
import { Reveal } from "@/components/Reveal";
import { Section } from "@/components/Section";
import { SocialLinks } from "@/components/SocialLinks";
import { TechBadge } from "@/components/TechIcon";
import { EXPERIENCE, EXPERIENCE_BY_COMPANY } from "@/data/experience";
import { PROFILE } from "@/data/profile";
import { FEATURED_PROJECTS } from "@/data/projects";
import { SKILLS } from "@/data/skills";
import { getSocialProfiles } from "@/lib/github";
import { getAllBlogs } from "@/util/mdx_clean";

export const metadata: Metadata = { alternates: { canonical: "/" } };

function formatDate(date: string) {
  return new Date(date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

function InlineRef({
  href,
  logo,
  children,
}: {
  href: string;
  logo?: string;
  children: string;
}) {
  return (
    <a href={href} target="_blank" rel="noreferrer" className="inline-badge">
      {logo && <Image src={logo} alt="" width={16} height={16} />}
      {children}
    </a>
  );
}

export default async function Home() {
  const posts = (await getAllBlogs()).slice(0, 3);
  const profiles = await getSocialProfiles();
  const { responseNet, studio1 } = EXPERIENCE_BY_COMPANY;
  const [assetsnip, raah] = studio1.products;

  return (
    <>
      <ProfilePageJsonLd />
      {/* Intro */}
      <div>
        <div className="mb-1 flex items-center gap-3">
          <h1 className="text-xl font-semibold text-primary">{PROFILE.name}</h1>
          <SocialLinks profiles={profiles} />
        </div>
        <p className="mb-2 text-[14px] text-muted">{PROFILE.role}</p>
        <div className="mb-6">
          <Availability />
        </div>

        <div className="space-y-4 text-[14px] leading-relaxed text-secondary">
          <p>
            I&apos;m a full-stack software engineer based in India. I build
            products end to end, mostly on the{" "}
            <span className="text-accent">backend</span> side. I care about
            systems that are typed end to end, ship fast, and stay{" "}
            <span className="text-accent">boring in production</span>.
          </p>
          <p>
            I&apos;m currently a software engineering intern at{" "}
            <InlineRef href={responseNet.url} logo={responseNet.logo}>
              {responseNet.company}
            </InlineRef>
            , where I develop and test features for social-impact products.
            Previously, at{" "}
            <InlineRef href={studio1.url} logo={studio1.logo}>
              Studio1
            </InlineRef>
            , I built and shipped{" "}
            <InlineRef href={assetsnip.url} logo={assetsnip.logo}>
              {assetsnip.name}
            </InlineRef>{" "}
            solo, including its browser extension, web app, API, and billing.
            I also rebuilt the backend and dashboard for{" "}
            <InlineRef href={raah.url} logo={raah.logo}>
              {raah.name}
            </InlineRef>
            .
          </p>
          <p>
            I work with{" "}
            <span className="font-medium text-primary">TypeScript</span>,{" "}
            <span className="font-medium text-primary">Next.js</span>,{" "}
            <span className="font-medium text-primary">Node.js</span>, and{" "}
            <span className="font-medium text-primary">PostgreSQL</span> most
            days, with <span className="font-medium text-primary">Bun</span> in
            the toolchain. Currently learning about AI systems and contributing
            to open source.
          </p>
          <p>
            Open to full-time, contract, and freelance work.{" "}
            <Link href="/contact" className="link underline decoration-dashed underline-offset-4">
              Reach out
            </Link>{" "}
            or{" "}
            <a
              href={PROFILE.resumeUrl}
              target="_blank"
              rel="noreferrer"
              className="link underline decoration-dashed underline-offset-4"
            >
              read my résumé
            </a>
            .
          </p>
        </div>
      </div>

      <Section id="experience" title="Experience">
        <div className="space-y-3">
          {EXPERIENCE.map((item) => (
            <ExperienceCard key={item.company} item={item} />
          ))}
        </div>
      </Section>

      <Section
        id="projects"
        title="Projects I've built"
        footer={
          <Link href="/projects" className="badge badge-sm">
            All projects →
          </Link>
        }
      >
        <div className="space-y-3">
          {FEATURED_PROJECTS.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </Section>

      <section id="github" className="mt-14">
        <Reveal>
          <Suspense fallback={<div className="card h-40 animate-pulse" />}>
            <GithubCalendar />
          </Suspense>
        </Reveal>
      </section>

      <Section
        id="open-source"
        title="Open source"
        footer={
          <Link href="/open-source" className="badge badge-sm">
            Open source contributions →
          </Link>
        }
      >
        <Suspense fallback={<div className="card h-40 animate-pulse" />}>
          <PRList />
        </Suspense>
      </Section>

      {posts.length > 0 && (
        <Section
          id="writing"
          title="Writing"
          footer={
            <Link href="/blog" className="badge badge-sm">
              Blog →
            </Link>
          }
        >
          <div className="card divide-y">
            {posts.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="group flex items-start justify-between gap-4 p-4"
              >
                <span className="text-sm text-primary transition-colors group-hover:text-accent">
                  {post.title ?? post.slug}
                </span>
                {post.date && (
                  <time className="whitespace-nowrap font-mono text-xs text-muted">
                    {formatDate(post.date)}
                  </time>
                )}
              </Link>
            ))}
          </div>
        </Section>
      )}

      <Section id="connect" title="Connect with me">
        <ConnectBadges profiles={profiles} />
      </Section>

      <Section id="skills" title="Skills & tools">
        <div className="space-y-5">
          {SKILLS.map((group) => (
            <div key={group.label}>
              <p className="mb-1.5 font-mono text-[10px] uppercase tracking-wider text-muted">
                {group.label}
              </p>
              <div className="flex flex-wrap gap-1.5">
                {group.items.map((item) => (
                  <TechBadge key={item} name={item} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </Section>
    </>
  );
}
