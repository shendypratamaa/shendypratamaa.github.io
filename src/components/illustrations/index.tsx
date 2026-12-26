import { AndonIllustration } from "./andon";
import { CustomsIllustration } from "./customs";

const illustrations = { andon: AndonIllustration, customs: CustomsIllustration };

export function Illustration({ name }: { name: keyof typeof illustrations }) {
  const Drawing = illustrations[name];
  return <Drawing />;
}
