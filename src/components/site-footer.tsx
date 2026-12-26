import { Band, Column } from "@/components/panel";
import { profile } from "@/lib/content";

const linkClass = "focus-ring underline decoration-line underline-offset-4 hover:decoration-foreground";

function Fact({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-2 border-r border-b p-4 text-sm">
      <dt className="text-xs text-muted-foreground">{label}</dt>
      <dd className="flex flex-col gap-1 font-mono">{children}</dd>
    </div>
  );
}

export function SiteFooter() {
  return (
    <footer className="overflow-x-clip px-2 pb-20 sm:pb-0 md:px-0">
      <Column>
        <Band />
        <dl className="rule-top grid grid-cols-2 overflow-hidden sm:grid-cols-4 [&>*]:-mr-px">
          <Fact label="Built with">
            <span>Next.js</span>
            <span>Tailwind CSS</span>
            <span>shadcn/ui</span>
            <span>Motion</span>
          </Fact>
          <Fact label="Typeface">Geist</Fact>
          <Fact label="Elsewhere">
            <a href={profile.linkedin} className={linkClass}>
              LinkedIn
            </a>
            <a href={profile.github} className={linkClass}>
              GitHub
            </a>
            <a href={profile.fiverr} className={linkClass}>
              Fiverr
            </a>
          </Fact>
          <Fact label="Based in">{profile.location}</Fact>
        </dl>
        <svg viewBox="0 0 768 226" role="img" aria-label={profile.siteName} className="block w-full">
          <defs>
            <pattern
              id="footer-hatch"
              width="8"
              height="8"
              patternUnits="userSpaceOnUse"
              patternTransform="rotate(45)"
            >
              <path d="M0 0V8" stroke="var(--border)" strokeWidth="1.5" />
            </pattern>
          </defs>
          <text
            x="384"
            y="172"
            textAnchor="middle"
            textLength="730"
            fontSize="210"
            fontWeight="700"
            fill="url(#footer-hatch)"
            stroke="var(--line)"
            strokeOpacity="0.7"
          >
            {profile.siteName}
          </text>
        </svg>
        <p className="rule-top p-4 text-center text-sm text-muted-foreground">© 2026 {profile.name}</p>
      </Column>
    </footer>
  );
}
