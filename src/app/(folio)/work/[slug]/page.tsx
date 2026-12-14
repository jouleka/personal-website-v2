import type { CSSProperties } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { Doodle } from "@/components/sketch/doodles";
import { studies } from "@/lib/case-studies";
import { pageMetadata } from "@/lib/metadata";
import { projectPath, projects } from "@/lib/projects";
import { absoluteUrl, serializeJsonLd, SITE_NAME } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

async function getProject({ params }: Props) {
  const { slug } = await params;
  return projects.find((project) => project.slug === slug) ?? notFound();
}

export async function generateMetadata(props: Props) {
  const project = await getProject(props);
  return pageMetadata({
    path: projectPath(project),
    preview: { url: `/portfolio-previews/${project.slug}.png?v=1`, alt: `${project.name}, a project by Jurgen Leka` },
    title: `${project.name} — ${studies[project.doodle].subject}`,
    description: project.description,
  });
}

export default async function CaseStudy(props: Props) {
  const project = await getProject(props);
  const study = studies[project.doodle];
  const next = projects[(projects.indexOf(project) + 1) % projects.length];
  const url = absoluteUrl(projectPath(project));
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": url + "#article",
    headline: `${project.name} — ${study.subject}`,
    description: project.description,
    url,
    mainEntityOfPage: url,
    image: absoluteUrl(`/portfolio-previews/${project.slug}.png?v=1`),
    author: { "@type": "Person", "@id": absoluteUrl("/#person"), name: SITE_NAME, url: absoluteUrl("/") },
    about: { "@type": "SoftwareApplication", name: project.name, url: project.url },
  };
  return (
    <article style={{ "--project-color": `var(--${project.color})` } as CSSProperties}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }} />
      <Link className="folio-back" href="/#project-index"><ArrowLeft size={16} /> All projects</Link>
      <header className="folio-hero">
        <div>
          <p className="folio-label">{project.eyebrow}</p>
          <h1>{project.name}</h1>
          <p className="folio-subject">{study.subject}</p>
          <p className="folio-intro">{project.description}</p>
          <div className="detail__links">
            <a className="btn btn--ink" href={project.url}>
              {project.url.startsWith("https://github.com/") ? "Explore the source" : `Visit ${project.name}`} <ArrowUpRight size={16} />
            </a>
            {project.sourceUrl && <a className="btn btn--paper" href={project.sourceUrl}>Source code <ArrowUpRight size={16} /></a>}
          </div>
        </div>
        <div className="folio-art" aria-hidden="true">
          <Doodle name={project.doodle} />
        </div>
      </header>
      <div className="folio-spread">
        <section className="folio-story">
          <h2>{study.heading}</h2>
          <p>{study.problem}</p>
          <p>{study.decision}</p>
          <p>{study.implementation}</p>
          {project.doodle === "mothli" && (
            <>
              <h3>Can a book club read the whole story in one meeting?</h3>
              <p>
                I counted the words in 791 editions from Project Gutenberg so a group could
                pick a story by the time they have. The edition I used for{" "}
                <a className="folio-inline" href="https://mothli.com/library/reading-plans/the-yellow-wallpaper">The Yellow Wallpaper</a>{" "}
                has 6,085 words. At 250 words a minute, that leaves about 35 minutes of an hour
                to talk about why the narrator hides her writing.
              </p>
              <p>
                In the <a className="folio-inline" href="https://mothli.com/library/reading-plans">reading plans</a>,
                I kept the passages folded away. Everyone can print the same schedule and
                open each question when the group gets there.
              </p>
            </>
          )}
        </section>
        <aside className="folio-note">
          <h2>In practice</h2>
          <p>{project.moment}</p>
          <ul className="folio-tags" aria-label="Project details">{project.tags.map(tag => <li key={tag}>{tag}</li>)}</ul>
          {project.doodle === "mothli" && <a className="folio-inline" href="https://mothli.com/guides/spoiler-free-book-recaps">Read a sample recap <ArrowUpRight size={14} /></a>}
          {project.doodle === "resume" && <Link className="folio-inline" href="/resume">Read my résumé <ArrowRight size={14} /></Link>}
        </aside>
      </div>
      <nav className="folio-bottom" aria-label="More from the portfolio">
        <Link href="/#project-index"><ArrowLeft size={17} /> Project index</Link>
        <Link href={projectPath(next)}>Next project · {next.name} <ArrowRight size={17} /></Link>
      </nav>
    </article>
  );
}
