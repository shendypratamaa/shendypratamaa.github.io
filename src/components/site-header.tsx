import Link from "next/link";

import { CommandMenu } from "@/components/command-menu";
import { Logo } from "@/components/logo";
import { Column } from "@/components/panel";
import { ThemeToggle } from "@/components/theme-toggle";
import { profile, sections } from "@/lib/content";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b bg-background px-2 md:px-0">
      <Column className="flex h-14 items-center justify-between pr-2 pl-4">
        <Link href="/" aria-label={`${profile.name}, home`} className="focus-ring">
          <Logo className="h-6 w-auto" />
        </Link>
        <div className="flex items-center gap-1">
          <nav aria-label="Main" className="mr-2 hidden items-center gap-5 sm:flex">
            {sections.map(({ id, label }) => (
              <Link
                key={id}
                href={`/#${id}`}
                className="focus-ring text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
              >
                {label}
              </Link>
            ))}
          </nav>
          <span aria-hidden className="hidden h-5 border-l sm:block" />
          <CommandMenu />
          <span aria-hidden className="hidden h-5 border-l sm:block" />
          <ThemeToggle />
        </div>
      </Column>
    </header>
  );
}
