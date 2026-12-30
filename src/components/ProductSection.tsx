import { Stage } from "@/components/Stage";
import { product } from "@/lib/content";

function Leader({ className }: { className: string }) {
  return <span aria-hidden="true" className={`h-px w-10 shrink-0 md:w-20 ${className}`} />;
}

export function ProductSection() {
  const left = product.capabilities.slice(0, 3);
  const right = product.capabilities.slice(3);

  return (
    <section id="product" aria-label={product.label} data-pose="product" className="shell py-24 md:py-36">
      <div className="grid gap-6 lg:grid-cols-[1.3fr_1fr] lg:items-end lg:gap-16">
        <h2 className="display-xl">{product.headline}</h2>
        <p className="prose-lg">{product.body}</p>
      </div>

      <figure className="mt-8 md:mt-12">
        <div className="grid items-center md:grid-cols-[1fr_1.7fr_1fr]">
          <Stage className="h-[330px] md:order-2 md:h-[540px]" />
          <ul className="md:order-1 md:space-y-24">
            {left.map((item) => (
              <li key={item} className="flex items-center gap-4 py-3 md:justify-end md:py-0 md:text-right">
                <Leader className="bg-gradient-to-r from-teal to-transparent md:order-2" />
                <span className="font-display text-xl leading-snug">{item}</span>
              </li>
            ))}
          </ul>
          <ul className="md:order-3 md:space-y-40">
            {right.map((item) => (
              <li key={item} className="flex items-center gap-4 py-3 md:py-0">
                <Leader className="bg-gradient-to-r from-violet to-transparent md:bg-gradient-to-l" />
                <span className="font-display text-xl leading-snug">{item}</span>
              </li>
            ))}
          </ul>
        </div>
        <figcaption className="mt-8 text-sm text-soft md:text-center">
          {product.placeholderCaption}
        </figcaption>
      </figure>
    </section>
  );
}
