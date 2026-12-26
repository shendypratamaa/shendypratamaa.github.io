import { AndonIllustration } from "./andon";

const illustrations = { andon: AndonIllustration };

export function Illustration({ name }: { name: keyof typeof illustrations }) {
  const Drawing = illustrations[name];
  return <Drawing />;
}
