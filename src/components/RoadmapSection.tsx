import { Stage } from "@/components/Stage";
import { roadmap } from "@/lib/content";

// Certainty shows in the material: the nearest phase is solid glass, the last only an outline.
const panes = [
  { dot: "bg-teal shadow-[0_0_24px_4px_rgba(25,227,200,0.6)]", pane: "glass" },
  { dot: "bg-azure/50", pane: "glass-thin" },
  { dot: "bg-violet/30", pane: "rounded-[22px] border border-dashed border-soft/35" },
];

export function RoadmapSection() {
  return (
    <section id="roadmap" aria-label={roadmap.label} data-pose="steady" className="shell py-24 md:py-36">
      <div className="grid items-center md:grid-cols-[1.4fr_1fr]">
        <h2 className="display-lg max-w-[15ch]">{roadmap.headline}</h2>
        <Stage className="hidden h-[340px] md:block" />
      </div>

      <div className="relative mt-12 md:mt-10">
        <div
          aria-hidden="true"
          className="absolute bottom-10 left-[5px] top-2 w-px bg-gradient-to-b from-teal via-azure/50 to-violet/20 md:bottom-auto md:left-0 md:right-0 md:top-[5px] md:h-px md:w-auto md:bg-gradient-to-r"
        />
        <ol className="grid gap-8 md:grid-cols-3 md:gap-6">
          {roadmap.phases.map((item, index) => (
            <li key={item.phase} className="relative pl-9 md:pl-0 md:pt-10">
              <span
                aria-hidden="true"
                className={`absolute left-0 top-1 h-[11px] w-[11px] rounded-full ring-4 ring-night md:top-0 ${panes[index].dot}`}
              />
              <div className={`p-7 md:min-h-[230px] md:p-8 ${panes[index].pane}`}>
                <p className="text-soft">{item.phase}</p>
                <h3 className="display mt-1 text-3xl md:text-4xl">{item.name}</h3>
                <p className="mt-4 text-lg leading-relaxed text-soft">{item.line}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
