import { Greeting } from "@/components/clock";
import { CopyButton } from "@/components/copy-button";
import { Disclosure } from "@/components/disclosure";
import { EducationPanel, ExperiencePanel } from "@/components/experience-panel";
import { Band, Panel, Tags } from "@/components/panel";
import { ProfileHeader } from "@/components/profile-header";
import { ProjectsPanel } from "@/components/projects-panel";
import { buttonVariants } from "@/components/ui/button";
import { about, clients, faqs, profile, skills } from "@/lib/content";

function AboutPanel() {
  return (
    <section>
      <div className="rule-top px-4">
        <h2 className="pt-2 pb-1 text-3xl font-medium tracking-tight">
          <Greeting />
        </h2>
      </div>
      <ul className="rule-top flex list-disc flex-col gap-3 py-4 pr-4 pl-9 leading-relaxed marker:text-line">
        {about.map((line) => (
          <li key={line}>{line}</li>
        ))}
      </ul>
    </section>
  );
}

function ClientsPanel() {
  return (
    <section>
      <h2 className="rule-top p-4 text-center text-sm text-balance text-muted-foreground">
        Manufacturers I delivered projects for at PT Ragdalion
      </h2>
      <div className="rule-top">
        <div className="group flex overflow-hidden mask-x-from-90% motion-reduce:overflow-x-auto">
          <div className="flex shrink-0 animate-marquee group-hover:[animation-play-state:paused]">
            {[false, true].map((copy) => (
              <ul key={String(copy)} aria-hidden={copy} className="flex shrink-0">
                {clients.map((client) => (
                  <li
                    key={client}
                    className="border-r px-8 py-6 text-lg font-medium tracking-tight whitespace-nowrap"
                  >
                    {client}
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function StackPanel() {
  return (
    <Panel id="stack" title="Stack">
      <dl className="divide-y">
        {skills.map(({ group, items }) => (
          <div key={group} className="grid sm:grid-cols-[12rem_1fr]">
            <dt className="px-4 pt-4 text-sm font-medium sm:border-r sm:pb-4">{group}</dt>
            <dd className="p-4 max-sm:pt-3">
              <Tags items={items} label={group} />
            </dd>
          </div>
        ))}
      </dl>
    </Panel>
  );
}

function FaqPanel() {
  return (
    <Panel id="faq" title="FAQ" count={faqs.length}>
      <ul className="divide-y">
        {faqs.map(({ question, answer }) => (
          <li key={question}>
            <Disclosure className="p-4" summary={<span className="font-medium">{question}</span>}>
              <p className="px-4 pb-4 leading-relaxed text-muted-foreground">{answer}</p>
            </Disclosure>
          </li>
        ))}
      </ul>
    </Panel>
  );
}

function ContactPanel() {
  return (
    <Panel id="contact" title="Contact">
      <div className="flex flex-col gap-5 p-4 pb-6">
        <p className="max-w-lg leading-relaxed">
          Tell me your goal, your current stack and your deadline. I&apos;ll reply with questions and a
          suggested first step.
        </p>
        <div className="flex flex-wrap items-center gap-3">
          <a href={`mailto:${profile.email}`} className={buttonVariants({ size: "lg" })}>
            Write an email
          </a>
          <span className="flex items-center gap-1 font-mono text-sm">
            {profile.email}
            <CopyButton text={profile.email} label="Copy email address" />
          </span>
        </div>
      </div>
    </Panel>
  );
}

export default function HomePage() {
  return (
    <>
      <ProfileHeader />
      <Band />
      <AboutPanel />
      <Band />
      <ClientsPanel />
      <Band />
      <ProjectsPanel />
      <Band />
      <ExperiencePanel />
      <Band />
      <EducationPanel />
      <Band />
      <StackPanel />
      <Band />
      <FaqPanel />
      <Band />
      <ContactPanel />
    </>
  );
}
