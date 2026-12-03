import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Features from "@/components/Features";
import Pricing from "@/components/Pricing";

export default function Home() {
  return (
    <main className="bg-black text-white overflow-x-hidden">
      <Header />
      <Hero />
      <Features />
      <Pricing />
    </main>
  );
}
