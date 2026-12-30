import { Stage } from "@/components/Stage";
import { hero } from "@/lib/content";

export function Hero() {
  return (
    <section id="top" data-pose="hero" className="shell pb-16 lg:pb-24">
      <div className="grid items-center lg:min-h-[calc(100svh-4.5rem)] lg:grid-cols-[1.12fr_1fr] lg:gap-4">
        <Stage className="h-[34svh] min-h-[250px] lg:order-2 lg:-mr-10 lg:h-[min(82svh,760px)]" />
        <div>
          <h1 className="rise display-xl">{hero.headline}</h1>
          <p className="rise prose-lg mt-6 [animation-delay:90ms] md:mt-7">{hero.subhead}</p>
          <div className="rise mt-8 flex flex-col gap-3 [animation-delay:180ms] sm:flex-row md:mt-9">
            <a href="#waitlist" className="btn btn-solid">
              {hero.primaryCta}
            </a>
            <a href="#investors" className="btn btn-glass">
              {hero.secondaryCta}
            </a>
          </div>
          <p className="rise mt-7 text-[0.95rem] text-soft [animation-delay:240ms]">{hero.badge}</p>
        </div>
      </div>
    </section>
  );
}
