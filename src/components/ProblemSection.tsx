import { Stage } from "@/components/Stage";
import { problem } from "@/lib/content";

export function ProblemSection() {
  return (
    <section
      id="problem"
      aria-label={problem.label}
      data-pose="problem"
      className="shell grid items-center py-24 md:grid-cols-[1fr_1.5fr] md:gap-12 md:py-48"
    >
      <Stage className="h-[260px] md:h-[460px]" />
      <div>
        <h2 className="display-xl">{problem.headline}</h2>
        <p className="prose-lg mt-6 md:mt-8">{problem.body}</p>
      </div>
    </section>
  );
}
