import Image from "next/image";
import { brand } from "@/lib/content";

export function Logo() {
  return (
    <a href="#top" className="inline-flex shrink-0 items-center gap-1.5 sm:gap-2" aria-label={brand.name}>
      <Image src="/brand/mark.png" alt="" width={189} height={192} priority className="h-10 w-auto sm:h-12" />
      <Image src="/brand/wordmark.png" alt="" width={492} height={96} priority className="h-[19px] w-auto sm:h-[26px]" />
    </a>
  );
}
