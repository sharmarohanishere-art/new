import Hero from "@/components/home/Hero";
import Features from "@/components/home/Features";
import Pricing from "@/components/home/Pricing";
import Infrastructure from "@/components/home/Infrastructure";
import Stats from "@/components/home/Stats";

export default function Home() {
  return (
    <main>
      <Hero />
      <Pricing />
      <Features />
      <Infrastructure />
      <Stats />
    </main>
  );
}
