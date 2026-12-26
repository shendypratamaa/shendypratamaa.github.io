import type { StaticImageData } from "next/image";
import Image from "next/image";

import type { Shot } from "@/lib/content";
import { cn } from "@/lib/utils";

/** Runs before the first paint, so a dark page never flashes white. */
export const THEME_SCRIPT = `
try {
  const saved = localStorage.getItem("theme");
  const dark = saved ? saved === "dark" : matchMedia("(prefers-color-scheme: dark)").matches;
  document.documentElement.classList.toggle("dark", dark);
} catch {}
`;

/** A screenshot in a simple device frame. */
export function DeviceShot({ shot, className }: { shot: Shot; className?: string }) {
  return (
    <div className={cn("rounded-[12px] border border-line bg-background p-1.5", className)}>
      <div className="overflow-hidden rounded-[7px] border">
        <ThemedShot shot={shot} />
      </div>
    </div>
  );
}

/** Shows the screenshot that matches the current theme. The hidden one is not downloaded. */
export function ThemedShot({ shot, className }: { shot: Shot; className?: string }) {
  const image = (src: StaticImageData, visibility: string) => (
    <Image src={src} alt={shot.alt} className={cn("h-auto w-full", className, visibility)} />
  );
  return (
    <>
      {image(shot.light, "dark:hidden")}
      {image(shot.dark, "hidden dark:block")}
    </>
  );
}
