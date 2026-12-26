"use client";

import { CheckIcon, CopyIcon } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";

type Status = "idle" | "copied" | "failed";

const messages: Record<Status, string> = {
  idle: "",
  copied: "Copied",
  failed: "Select the text to copy it",
};

export function CopyButton({ text, label }: { text: string; label: string }) {
  const [status, setStatus] = useState<Status>("idle");

  useEffect(() => {
    if (status === "idle") return;
    const timer = setTimeout(() => setStatus("idle"), 2000);
    return () => clearTimeout(timer);
  }, [status]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setStatus("copied");
    } catch {
      setStatus("failed");
    }
  }

  return (
    <span className="inline-flex items-center gap-1.5">
      <Button variant="ghost" size="icon-sm" onClick={copy} aria-label={label}>
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={status === "copied" ? "check" : "copy"}
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.5, opacity: 0 }}
            transition={{ duration: 0.12 }}
          >
            {status === "copied" ? <CheckIcon /> : <CopyIcon />}
          </motion.span>
        </AnimatePresence>
      </Button>
      <span role="status" className="text-xs text-muted-foreground">
        {messages[status]}
      </span>
    </span>
  );
}
