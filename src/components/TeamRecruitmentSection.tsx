import { Glass } from "@/components/Glass";
import { LinkedInLink } from "@/components/LinkedIn";
import { Stage } from "@/components/Stage";
import { brand, founder, team } from "@/lib/content";

export function TeamRecruitmentSection() {
  return (
    <section
      id="team"
      aria-label={team.label}
      data-pose="team"
      className="shell grid gap-14 py-24 md:py-36 lg:grid-cols-[1.4fr_1fr] lg:gap-20"
    >
      <div>
        <h2 className="display-xl">{team.headline}</h2>
        <p className="prose-lg mt-7 max-w-[42rem]">{team.body}</p>

        <ul className="mt-10 max-w-[42rem]">
          {team.lookingFor.map((item) => (
            <li key={item} className="border-t border-white/15 py-4 text-lg leading-snug last:border-b">
              {item}
            </li>
          ))}
        </ul>

        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <a href={`mailto:${brand.email}`} className="btn btn-solid">
            {brand.email}
          </a>
          <a href={brand.whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn btn-glass">
            WhatsApp {brand.whatsappDisplay}
          </a>
        </div>
        <p className="mt-5 text-soft">{team.contactNote}</p>
      </div>

      <aside className="flex flex-col">
        <Stage className="h-[300px] md:h-[420px]" />
        <div className="relative md:-mt-16">
          <Glass className="p-7 md:p-8">
            <h3 className="display text-[1.75rem] leading-tight">{founder.headline}</h3>
            <p className="mb-6 mt-3 text-lg leading-relaxed text-soft">{founder.body}</p>
            <LinkedInLink />
          </Glass>
        </div>
      </aside>
    </section>
  );
}
