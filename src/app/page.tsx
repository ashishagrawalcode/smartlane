import Hero from "@/sections/01_Hero";
import Gridlock from "@/sections/02_Gridlock";
import SparkIoT from "@/sections/03_SparkIoT";
import AppDemo from "@/sections/04_AppDemo";
import Footer from "@/sections/05_Footer";

export default function Home() {
  return (
    <div className="relative w-full bg-[var(--void)] overflow-hidden">
      <Hero />
      <Gridlock />
      <SparkIoT />
      <AppDemo />
      <Footer />
    </div>
  );
}