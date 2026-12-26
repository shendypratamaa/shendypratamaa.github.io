import { CodeXmlIcon, GraduationCapIcon } from "lucide-react";

import { Disclosure } from "@/components/disclosure";
import { IconBox, Panel, Tags } from "@/components/panel";
import { education, jobs } from "@/lib/content";

export function ExperiencePanel() {
  return (
    <Panel id="experience" title="Experience" count={jobs.length}>
      <ol className="divide-y">
        {jobs.map((job, index) => (
          <li key={job.company}>
            <div className="flex flex-col justify-between gap-x-6 gap-y-1 px-4 pt-4 pb-2 sm:flex-row sm:items-baseline">
              <h3 className="text-lg leading-snug font-medium tracking-tight">{job.company}</h3>
              <p className="shrink-0 text-sm text-muted-foreground">
                {job.location} ({job.mode})
              </p>
            </div>
            <Disclosure
              defaultOpen={index === 0}
              className="px-4 py-2"
              summary={
                <span className="flex items-start gap-3">
                  <IconBox>
                    <CodeXmlIcon />
                  </IconBox>
                  <span className="flex flex-col gap-0.5">
                    <span className="font-medium">{job.title}</span>
                    <span className="text-sm text-muted-foreground">{job.period}</span>
                  </span>
                </span>
              }
            >
              <ul className="ml-7 flex list-disc flex-col gap-2 border-l py-2 pr-4 pl-7 text-[0.9375rem] leading-relaxed marker:text-line">
                {job.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </Disclosure>
            <div className="pt-2 pr-4 pb-4 pl-13">
              <Tags items={job.tags} label={`Skills used at ${job.company}`} />
            </div>
          </li>
        ))}
      </ol>
    </Panel>
  );
}

export function EducationPanel() {
  return (
    <Panel title="Education">
      <div className="flex items-start gap-3 p-4">
        <IconBox>
          <GraduationCapIcon />
        </IconBox>
        <div className="flex flex-col gap-0.5">
          <h3 className="font-medium">{education.school}</h3>
          <p className="text-sm text-muted-foreground">
            {education.degree}, {education.year}
          </p>
        </div>
      </div>
    </Panel>
  );
}
