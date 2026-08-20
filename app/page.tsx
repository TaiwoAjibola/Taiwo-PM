import { Hero } from "@/components/Hero";
import { Work } from "@/components/Work";
import { About } from "@/components/About";
import { Process } from "@/components/Process";
import { Contact } from "@/components/Contact";
import { Marquee } from "@/components/Marquee";

const tools = [
  "SabiQuot", "BuildOS", "wdutt", "React / Next.js", "TypeScript",
  "Supabase", "PostgreSQL", "Figma", "AI prototyping", "Tailwind",
  "Vercel", "Framer Motion", "Web Push", "RICE & Kano",
];

const values = [
  "45/45 tests green", "<2 min invoice flow", "100% verified delivery",
  "0 critical defects", "RICE scored", "Guest first", "Idempotent by design",
  "Solo ship to production",
];

export default function Home() {
  return (
    <>
      <Hero />
      <div className="border-y border-line bg-coal/40">
        <Marquee items={tools} speed={30} />
      </div>
      <Work />
      <Marquee items={values} speed={34} reverse className="border-y border-line bg-coal/40" />
      <About />
      <Process />
      <Contact />
      <div aria-hidden className="h-px w-full bg-line" />
    </>
  );
}