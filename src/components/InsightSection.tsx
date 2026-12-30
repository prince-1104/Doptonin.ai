import { Glass } from "@/components/Glass";
import { ProtectFigure, SenseFigure, UnderstandFigure } from "@/components/SignalFigures";
import { Stage } from "@/components/Stage";
import { insight } from "@/lib/content";

const steps = [
  { pose: "sense", color: "text-teal", Figure: SenseFigure },
  { pose: "understand", color: "text-azure", Figure: UnderstandFigure },
  { pose: "protect", color: "text-violet", Figure: ProtectFigure },
] as const;

export function InsightSection() {
  return (
    <section id="insight" aria-label={insight.label} className="shell">
      <div className="grid md:grid-cols-[1fr_1.05fr] md:gap-14">
        {/* On wide screens the device stays put and lights the layer each step is about. */}
        <div className="md:order-2">
          <Stage className="h-[300px] md:sticky md:top-[12svh] md:-mr-8 md:h-[78svh]" />
        </div>

        <div>
          <div data-pose="sense" className="flex flex-col justify-center pt-8 md:min-h-[80svh]">
            <h2 className="display-lg">{insight.headline}</h2>
            <p className="prose-lg mt-6">{insight.body}</p>
          </div>
          {insight.steps.map((step, index) => {
            const { pose, color, Figure } = steps[index];
            return (
              <div
                key={step.title}
                data-pose={pose}
                className="flex flex-col justify-center pt-20 md:min-h-[92svh] md:pt-0"
              >
                {index > 0 ? <Stage className="mb-2 h-[270px] md:hidden" /> : null}
                <h3 className={`display text-[clamp(2.8rem,5.6vw,5.2rem)] leading-none ${color}`}>
                  {step.title}
                </h3>
                <p className="prose-lg mb-8 mt-4 max-w-[28rem]">{step.text}</p>
                <Glass className="p-6 md:p-7">
                  <Figure />
                </Glass>
              </div>
            );
          })}
          <p className="mt-12 text-sm text-soft md:mt-0">{insight.figureNote}</p>
        </div>
      </div>

      <div data-pose="steady" className="grid gap-4 py-24 md:grid-cols-[1fr_1.6fr] md:gap-16 md:py-36">
        <h3 className="display text-3xl md:text-4xl">{insight.honestyHeadline}</h3>
        <p className="prose-lg max-w-[42rem]">{insight.honesty}</p>
      </div>
    </section>
  );
}
