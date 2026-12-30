import { Stage } from "@/components/Stage";
import { whyNow } from "@/lib/content";

// Each pane stops a step lower than the last, so the finished pile shows its layers.
const stops = ["md:top-[16svh]", "md:top-[calc(16svh+1.5rem)]", "md:top-[calc(16svh+3rem)]"];

export function WhyNowSection() {
  return (
    <section
      id="why-now"
      data-pose="steady"
      className="shell grid py-24 md:grid-cols-[1fr_1.35fr] md:py-36"
    >
      <div>
        <div className="md:sticky md:top-[16svh]">
          <h2 className="display-xl">{whyNow.label}</h2>
          {/* Runs under the panes so the glass has something to bend. */}
          <Stage className="h-[260px] md:-mr-44 md:h-[430px]" />
        </div>
      </div>
      <div className="space-y-5 md:space-y-[26svh]">
        {whyNow.columns.map((column, index) => (
          <article
            key={column.title}
            className={`glass p-7 md:sticky md:flex md:min-h-[330px] md:flex-col md:justify-end md:p-11 ${stops[index]}`}
          >
            <h3 className="display text-[clamp(1.8rem,3.2vw,2.9rem)] leading-[1.08]">{column.title}</h3>
            <p className="prose-lg mt-4 max-w-[30rem]">{column.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
