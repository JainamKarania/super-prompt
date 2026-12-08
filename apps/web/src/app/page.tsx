import { CallToAction } from "@/components/home/CallToAction";
import { Flexibility } from "@/components/home/Flexibility";
import { Hero } from "@/components/home/Hero";
import { Importance } from "@/components/home/Importance";
import { Workflow } from "@/components/home/Workflow";

export default function Home() {
  return (
    <main>
      <Hero />
      <Workflow />
      <Importance />
      <Flexibility />
      <CallToAction />
    </main>
  );
}
