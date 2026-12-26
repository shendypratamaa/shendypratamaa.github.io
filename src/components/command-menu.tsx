"use client";

import {
  BriefcaseIcon,
  CopyIcon,
  CodeXmlIcon,
  FolderIcon,
  HashIcon,
  MailIcon,
  SearchIcon,
  SunMoonIcon,
  UserRoundIcon,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";
import {
  Command,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import { profile, projects, sections } from "@/lib/content";
import { toggleTheme } from "@/lib/toggle-theme";

export function CommandMenu() {
  const router = useRouter();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.key.toLowerCase() === "k" && (event.metaKey || event.ctrlKey)) {
        event.preventDefault();
        setOpen((current) => !current);
      }
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, []);

  function run(action: () => void) {
    setOpen(false);
    action();
  }

  return (
    <>
      <Button
        variant="ghost"
        onClick={() => setOpen(true)}
        aria-label="Search this site"
        className="hidden px-2 text-muted-foreground sm:inline-flex"
      >
        <SearchIcon />
        <kbd className="border bg-muted px-1.5 font-mono text-xs">⌘K</kbd>
      </Button>
      <div className="fixed inset-x-0 bottom-[max(1rem,env(safe-area-inset-bottom))] z-40 flex justify-center sm:hidden">
        <Button
          variant="outline"
          onClick={() => setOpen(true)}
          className="h-11 gap-2 px-5 text-muted-foreground shadow-lg"
        >
          <SearchIcon />
          Search or jump to
        </Button>
      </div>

      <CommandDialog
        open={open}
        onOpenChange={setOpen}
        title="Search this site"
        description="Jump to a section, open a project or get in touch"
      >
        <Command>
          <CommandInput placeholder="Search or jump to" />
          <CommandList>
            <CommandEmpty>Nothing matches. Try &quot;projects&quot; or &quot;email&quot;.</CommandEmpty>
            <CommandGroup heading="Sections">
              {sections.map(({ id, label }) => (
                <CommandItem key={id} onSelect={() => run(() => router.push(`/#${id}`))}>
                  <HashIcon />
                  {label}
                </CommandItem>
              ))}
            </CommandGroup>
            <CommandGroup heading="Projects">
              {projects.map(({ slug, title }) => (
                <CommandItem key={slug} onSelect={() => run(() => router.push(`/projects/${slug}`))}>
                  <FolderIcon />
                  {title}
                </CommandItem>
              ))}
            </CommandGroup>
            <CommandGroup heading="Get in touch">
              <CommandItem onSelect={() => run(() => window.location.assign(`mailto:${profile.email}`))}>
                <MailIcon />
                Write an email
              </CommandItem>
              <CommandItem onSelect={() => run(() => void navigator.clipboard.writeText(profile.email))}>
                <CopyIcon />
                Copy email address
              </CommandItem>
              <CommandItem onSelect={() => run(() => window.location.assign(profile.linkedin))}>
                <UserRoundIcon />
                Open LinkedIn
              </CommandItem>
              <CommandItem onSelect={() => run(() => window.location.assign(profile.github))}>
                <CodeXmlIcon />
                Open GitHub
              </CommandItem>
              <CommandItem onSelect={() => run(() => window.location.assign(profile.fiverr))}>
                <BriefcaseIcon />
                Open Fiverr
              </CommandItem>
            </CommandGroup>
            <CommandGroup heading="Settings">
              <CommandItem onSelect={() => run(toggleTheme)}>
                <SunMoonIcon />
                Switch between light and dark
              </CommandItem>
            </CommandGroup>
          </CommandList>
        </Command>
      </CommandDialog>
    </>
  );
}
