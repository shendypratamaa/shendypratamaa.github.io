import Link from "next/link";

import { Illustration } from "@/components/illustrations";
import { Panel } from "@/components/panel";
import { DeviceShot, ThemedShot } from "@/components/theme";
import { type Project, projects } from "@/lib/content";
import { cn } from "@/lib/utils";

type ProjectCardProps = { project: Project; wide: boolean; className?: string };

function ProjectCard({ project, wide, className }: ProjectCardProps) {
  const { slug, title, summary, visual } = project;

  return (
    <li
      className={cn(
        "group relative flex flex-col p-2 transition-colors hover:bg-muted/50 has-[a:focus-visible]:outline-2 has-[a:focus-visible]:-outline-offset-2 has-[a:focus-visible]:outline-ring",
        className,
      )}
    >
      <div className="overflow-hidden border bg-background">
        {visual.kind === "screenshots" ? (
          <div
            className={cn(
              "hatch relative px-4 pt-4",
              wide ? "sm:px-10 sm:pt-10" : "sm:flex sm:aspect-[4/3] sm:items-end sm:pt-0",
            )}
          >
            <div className="aspect-[16/9] w-full overflow-hidden border border-b-0 transition-transform duration-500 ease-out group-hover:-translate-y-1.5">
              <ThemedShot shot={visual.desktop[0]} />
            </div>
            <DeviceShot
              shot={visual.phone[0]}
              className="absolute right-2 -bottom-6 w-1/4 shadow-xl transition-transform duration-500 ease-out group-hover:-translate-y-4 sm:right-4 sm:-bottom-10 sm:w-[23%]"
            />
          </div>
        ) : (
          <div className="aspect-[4/3]">
            <Illustration name={visual.name} />
          </div>
        )}
      </div>
      <div className="flex flex-col gap-1 px-2 pt-4 pb-3">
        <h3 className="text-lg font-medium tracking-tight">
          <Link
            href={`/projects/${slug}`}
            className="underline-offset-4 outline-none group-hover:underline after:absolute after:inset-0"
          >
            {title}
          </Link>
        </h3>
        <p className="text-sm leading-relaxed text-muted-foreground">{summary}</p>
      </div>
    </li>
  );
}

export function ProjectsPanel() {
  return (
    <Panel id="projects" title="Projects" count={projects.length}>
      <ul className="grid sm:grid-cols-2">
        {projects.map((project, index) => (
          <ProjectCard
            key={project.slug}
            project={project}
            wide={index === 0}
            className={cn(index === 0 ? "sm:col-span-2" : "border-t", index === 1 && "sm:border-r")}
          />
        ))}
      </ul>
    </Panel>
  );
}
