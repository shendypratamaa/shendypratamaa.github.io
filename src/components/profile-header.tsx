import { BriefcaseIcon, ClockIcon, LanguagesIcon, MailIcon, MapPinIcon } from "lucide-react";
import Image from "next/image";

import portrait from "@/assets/portrait.webp";
import { LocalTime } from "@/components/clock";
import { CopyButton } from "@/components/copy-button";
import { IsoLetters } from "@/components/iso-letters";
import { Band, IconBox } from "@/components/panel";
import { SocialLinks } from "@/components/social-links";
import { Taglines } from "@/components/taglines";
import { jobs, profile } from "@/lib/content";
import { cn } from "@/lib/utils";

function CursorNote() {
  return (
    <p
      aria-hidden
      className="absolute top-60 left-full ml-4 hidden w-36 -rotate-6 font-note text-xl leading-5 text-note pointer-fine:xl:block"
    >
      <svg
        viewBox="0 0 40 30"
        className="mb-1 h-7 w-9 fill-none stroke-current"
        strokeWidth="1.5"
        strokeLinecap="round"
      >
        <path d="M34 28C33 15 22 7 5 8M12 2L4 8L12 14" />
      </svg>
      the light follows your cursor
    </p>
  );
}

function Arrow({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 8 6" className={cn("h-1.5 w-2 shrink-0 fill-background stroke-line", className)}>
      <path d="M7.5 0.5V5.5L0.5 3Z" />
    </svg>
  );
}

/** A measuring line, as on a technical drawing. */
function Measure({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div
      aria-hidden
      className={cn("absolute flex items-center font-mono text-xs text-muted-foreground", className)}
    >
      <Arrow />
      <span className="h-px flex-1 bg-line/60" />
      <span className="px-1.5">{children}</span>
      <span className="h-px flex-1 bg-line/60" />
      <Arrow className="rotate-180" />
    </div>
  );
}

function PortraitHeight() {
  return (
    <div aria-hidden className="absolute inset-y-0 right-full hidden w-10 border-y border-line/60 lg:block">
      <span className="absolute inset-y-0 left-3 w-px bg-line/60" />
      <Arrow className="absolute top-0.5 left-3 -translate-x-1/2 rotate-90" />
      <Arrow className="absolute bottom-0.5 left-3 -translate-x-1/2 -rotate-90" />
      <span className="absolute top-1/2 left-3 -translate-1/2 bg-background py-1 font-mono text-xs text-muted-foreground">
        Ø160
      </span>
    </div>
  );
}

function Detail({ icon, children }: { icon: React.ReactNode; children: React.ReactNode }) {
  return (
    <li className="flex min-h-7 items-center gap-4 font-mono text-sm">
      <IconBox>{icon}</IconBox>
      {children}
    </li>
  );
}

export function ProfileHeader() {
  return (
    <div>
      <div className="overflow-y-clip">
        <div className="relative">
          <Measure className="inset-x-0 top-2 max-md:hidden">768</Measure>
          <CursorNote />
          <IsoLetters className="relative z-10 -mb-[10%] block w-full overflow-visible md:pt-4" />
        </div>

        <div className="rule-top flex">
          <div className="relative z-20 shrink-0 border-r">
            <PortraitHeight />
            <Image
              src={portrait}
              alt="Ink-style portrait of Shendy Pratama smiling, with both hands making peace signs"
              preload
              className="size-28 rounded-full bg-neutral-300 ring-1 ring-line sm:size-40 dark:bg-neutral-700"
            />
          </div>
          <div className="flex min-w-0 flex-1 flex-col justify-end">
            <h1 className="relative z-10 border-t bg-background px-4 py-0.5 text-2xl font-medium tracking-tight sm:text-3xl">
              {profile.name}
            </h1>
            <div className="relative z-10 border-t bg-background px-4 py-1">
              <Taglines lines={profile.taglines} />
            </div>
          </div>
        </div>
      </div>
      <Band />

      <ul className="rule-top grid gap-x-8 gap-y-2 p-4 sm:grid-cols-2">
        <Detail icon={<BriefcaseIcon />}>
          <span>
            {profile.title} <span className="font-medium">@{jobs[0].company}</span>
          </span>
        </Detail>
        <Detail icon={<ClockIcon />}>
          <LocalTime timeZone={profile.timeZone} />
        </Detail>
        <Detail icon={<MapPinIcon />}>{profile.location}</Detail>
        <Detail icon={<LanguagesIcon />}>{profile.languages}</Detail>
        <Detail icon={<MailIcon />}>
          <span className="flex min-w-0 flex-wrap items-center gap-x-1">
            <a href={`mailto:${profile.email}`} className="focus-ring underline-offset-4 hover:underline">
              {profile.email}
            </a>
            <CopyButton text={profile.email} label="Copy email address" />
          </span>
        </Detail>
      </ul>

      <div className="rule-top p-4">
        <SocialLinks />
      </div>
    </div>
  );
}
