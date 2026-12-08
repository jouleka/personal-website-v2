import Link from "next/link";
import { ArrowLeft, ArrowRight, Download, Mail } from "lucide-react";
import { Doodle } from "@/components/sketch/doodles";
import { jobs } from "@/lib/experience";
import { pageMetadata } from "@/lib/metadata";
import { CONTACT_EMAIL } from "@/lib/site";

export const metadata = pageMetadata({
  path: "/resume",
  preview: { url: "/portfolio-previews/resume.png?v=1", alt: "Jurgen Leka · Full Stack JavaScript Developer" },
  title: "Full Stack JavaScript Developer Résumé",
  description: "Jurgen Leka’s software engineering résumé. Experience leading frontend architecture, Angular migrations, mobile delivery and Node.js services. Download the PDF.",
});

const expertise = [
  ["Frontend", "React, Next.js, Angular, AngularJS, TypeScript, JavaScript, HTML and CSS"],
  ["Architecture", "RxJS, NgRx, multi-tenant monorepos, shared UI logic and REST APIs"],
  ["Backend and data", "Node.js, HapiJS, Spring Boot, GraphQL, PostgreSQL, MongoDB and RethinkDB"],
  ["Quality and delivery", "Regression testing, Vite, Webpack, GitHub Actions, Cloudflare Workers, Docker and Kamal"],
  ["Mobile", "Ionic, iOS and Android builds, code signing, TestFlight and Google Play"],
];

export default function Resume() {
  return (
    <article>
      <Link className="folio-back" href="/"><ArrowLeft size={16} /> Portfolio</Link>
      <header className="folio-hero">
        <div>
          <p className="folio-label">Résumé · Tirana, Albania</p>
          <h1>Jurgen Leka</h1>
          <p className="folio-subject">Full Stack JavaScript Developer</p>
          <p className="folio-intro">Six years building React, Next.js and Angular applications and Node.js services. I lead frontend architecture, legacy migrations and mobile releases.</p>
          <div className="detail__links">
            <a className="btn btn--ink" href="/resume.pdf" download>Download PDF <Download size={16} /></a>
            <a className="btn btn--paper" href={`mailto:${CONTACT_EMAIL}`}>Get in touch <Mail size={16} /></a>
          </div>
        </div>
        <div className="folio-art" aria-hidden="true"><Doodle name="resume" /></div>
      </header>
      <div className="folio-spread">
        <div className="folio-story">
          <section>
            <h2>Work experience</h2>
            {jobs.map(job => (
              <div className="resume-job" key={job.company}>
                <p className="folio-label">{job.period}</p>
                <h3>{job.company}</h3>
                <p className="resume-role">{job.role}</p>
                <p>{job.detail}</p>
              </div>
            ))}
          </section>
          <section>
            <h2>Selected project</h2>
            <h3><Link className="folio-inline" href="/work/mysigner">MySigner <ArrowRight size={18} /></Link></h3>
            <p>I built a Rails dashboard, API and Ruby CLI to automate mobile signing and release delivery. The tools integrate with App Store Connect and Google Play for uploads, store metadata and release scheduling.</p>
          </section>
          <section>
            <h2>Education</h2>
            <h3>Canadian Institute of Technology</h3>
            <p>Bachelor’s degree in Computer Engineering, October 2018 – September 2021. I built a <Link className="folio-inline" href="/work/chat-application">realtime chat application</Link> as part of my studies.</p>
          </section>
        </div>
        <aside className="folio-note">
          <h2>Technical skills</h2>
          <dl>{expertise.map(([name, detail]) => <div key={name}><dt>{name}</dt><dd>{detail}</dd></div>)}</dl>
          <h2>Languages</h2>
          <p>Albanian (native), English (C1/C2), Italian (B2/C1) and German (A2/B1).</p>
        </aside>
      </div>
      <nav className="folio-bottom" aria-label="More from the portfolio">
        <Link href="/#project-index"><ArrowLeft size={17} /> All project case studies</Link>
      </nav>
    </article>
  );
}
