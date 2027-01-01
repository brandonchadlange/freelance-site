import Image, { type StaticImageData } from "next/image";
import blink from "@/images/hero-blink.webp";
import mail0 from "@/images/hero-mail-0.webp";
import mail1 from "@/images/hero-mail-1.webp";
import mail2 from "@/images/hero-mail-2.webp";
import mail3 from "@/images/hero-mail-3.webp";
import machine from "@/images/hero-machine.webp";

/** Positions are percentages of the machine picture's frame, taken from the 3D scene. */
type Spot = { left: number; top: number; width: number };
const floating: (Spot & { src: StaticImageData; delay: string })[] = [
  { src: mail1, left: 27.73, top: 22.01, width: 23.64, delay: "-1.2s" },
  { src: mail2, left: 54.17, top: 16.65, width: 20.45, delay: "-3.1s" },
  { src: mail3, left: 41.29, top: 9.02, width: 19.09, delay: "-2.2s" },
];
const inSlot: Spot = { left: 40.15, top: 34.63, width: 22.5 };
const eyes: Spot = { left: 29.24, top: 60.24, width: 24.24 };
/** Hides everything below the front edge of the slot, so the envelope sinks into the machine. */
const aboveSlot = "polygon(0 0, 100% 0, 100% 47.5%, 0 42.55%)";

const pos = ({ left, top, width }: Spot) => ({ left: `${left}%`, top: `${top}%`, width: `${width}%` });
const mailSizes = "(min-width: 1024px) 170px, 24vw";

/** The smiling machine: envelopes go in, a tidy order comes out. Movement is CSS only and off for reduced motion. */
export function HeroMachine({ alt, note }: { alt: string; note: string }) {
  return (
    <figure className="-mx-5 overflow-x-clip sm:mx-0 sm:overflow-visible">
      <div className="relative -mt-[6%] sm:mx-auto sm:max-w-[600px] lg:-mt-[10%] lg:-mr-[8%] lg:max-w-none">
        <Image src={machine} alt={alt} preload fetchPriority="high" sizes="(min-width: 1440px) 740px, (min-width: 1024px) 52vw, (min-width: 640px) 600px, 100vw" className="w-full" />
        <Image src={blink} alt="" loading="eager" sizes="180px" className="machine-blink absolute" style={pos(eyes)} />
        <div aria-hidden className="absolute inset-0" style={{ clipPath: aboveSlot }}>
          <div className="machine-drop absolute inset-0">
            <Image src={mail0} alt="" loading="eager" sizes={mailSizes} className="absolute" style={pos(inSlot)} />
          </div>
        </div>
        {floating.map(({ src, delay, ...spot }) => (
          <div key={src.src} aria-hidden className="machine-float absolute" style={{ ...pos(spot), animationDelay: delay }}>
            <Image src={src} alt="" loading="eager" sizes={mailSizes} className="w-full" />
          </div>
        ))}
      </div>
      <figcaption className="relative -mt-2 text-center text-sm text-muted">{note}</figcaption>
    </figure>
  );
}
