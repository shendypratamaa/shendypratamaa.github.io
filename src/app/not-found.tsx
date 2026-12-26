import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="flex flex-col items-start gap-5 px-4 py-24">
      <h1 className="text-4xl font-medium tracking-tight">This page doesn&apos;t exist</h1>
      <p className="text-muted-foreground">The link may be old. You can start again from the home page.</p>
      <Link href="/" className={buttonVariants({ size: "lg" })}>
        Go to home page
      </Link>
    </div>
  );
}
