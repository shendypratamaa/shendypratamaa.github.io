import { ArrowLeftIcon } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { Band, Panel, Tags } from "@/components/panel";
import { DeviceShot, ThemedShot } from "@/components/theme";
import { buttonVariants } from "@/components/ui/button";
import { type ProjectVisual, projects } from "@/lib/content";

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

async function findProject(params: PageProps<"/projects/[slug]">["params"]) {
  const { slug } = await params;
  const index = projects.findIndex((project) => project.slug === slug);
  if (index === -1) notFound();
  return { project: projects[index], next: projects[(index + 1) % projects.length] };
}

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { project } = await findProject(params);
  return { title: project.title, description: project.summary };
}

function Gallery({ visual }: { visual: ProjectVisual }) {
  if (visual.kind === "sample") {
    return (
      <figure className="rule-top">
        <div className="hatch p-4">
          <ThemedShot shot={visual.desktop} className="border" />
        </div>
        <figcaption className="border-t px-4 py-3 text-sm text-muted-foreground">
          This screen is from my own sample project, not from a client. The real screens are confidential.{" "}
          <a href={visual.demo} className="text-foreground underline underline-offset-4">
            Try the sample
          </a>
        </figcaption>
      </figure>
    );
  }
  return (
    <div className="rule-top hatch flex flex-col gap-4 p-4">
      {visual.desktop.map((shot) => (
        <ThemedShot key={shot.alt} shot={shot} className="border" />
      ))}
    </div>
  );
}

/** The widths follow the shape of each screen, so all three frames end up equally tall. */
function ResponsivePanel({ visual }: { visual: Extract<ProjectVisual, { kind: "screenshots" }> }) {
  return (
    <Panel title="On tablets and phones">
      <div className="hatch flex flex-wrap items-start gap-4 p-4 sm:flex-nowrap">
        <DeviceShot shot={visual.tablet} className="w-full sm:w-auto sm:flex-[750]" />
        {visual.phone.map((shot) => (
          <DeviceShot key={shot.alt} shot={shot} className="w-auto flex-[462]" />
        ))}
      </div>
      <p className="border-t px-4 py-3 text-sm leading-relaxed text-muted-foreground">
        {visual.responsiveNote}
      </p>
    </Panel>
  );
}

export default async function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  const { project, next } = await findProject(params);

  return (
    <>
      <div className="p-2">
        <Link href="/#projects" className={buttonVariants({ variant: "ghost" })}>
          <ArrowLeftIcon />
          All projects
        </Link>
      </div>
      <div className="rule-top flex flex-col gap-4 px-4 pt-8 pb-6">
        <h1 className="text-4xl font-medium tracking-tight text-balance">{project.title}</h1>
        <p className="max-w-xl text-lg leading-relaxed text-muted-foreground">{project.description}</p>
        {project.links.length > 0 && (
          <div className="mt-2 flex flex-wrap gap-2">
            {project.links.map(({ label, href }, index) => (
              <a
                key={href}
                href={href}
                className={buttonVariants({ size: "lg", variant: index === 0 ? "default" : "outline" })}
              >
                {label}
              </a>
            ))}
          </div>
        )}
      </div>
      <Gallery visual={project.visual} />
      {project.visual.kind === "screenshots" && (
        <>
          <Band />
          <ResponsivePanel visual={project.visual} />
        </>
      )}
      <Band />
      <dl className="rule-top grid divide-y sm:grid-cols-2 sm:divide-x sm:divide-y-0">
        <div className="flex flex-col gap-1 p-4">
          <dt className="text-sm text-muted-foreground">Role</dt>
          <dd className="font-medium">{project.role}</dd>
        </div>
        <div className="flex flex-col gap-1 p-4">
          <dt className="text-sm text-muted-foreground">When</dt>
          <dd className="font-medium">{project.period}</dd>
        </div>
      </dl>
      <Band />
      <Panel title="What I built">
        <ul className="flex list-disc flex-col gap-3 py-4 pr-4 pl-9 leading-relaxed marker:text-line">
          {project.work.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <div className="border-t p-4">
          <Tags items={project.stack} label="Built with" />
        </div>
      </Panel>
      <Band />
      <Panel title={project.outcome.title}>
        <p className="p-4 leading-relaxed">{project.outcome.text}</p>
      </Panel>
      <Band />
      <div className="rule-top flex items-center justify-between gap-4 p-4">
        <p className="font-medium">
          <span className="block text-sm font-normal text-muted-foreground">Next project</span>
          {next.title}
        </p>
        <Link href={`/projects/${next.slug}`} className={buttonVariants({ variant: "outline", size: "lg" })}>
          View project
        </Link>
      </div>
    </>
  );
}
