import { SpaceBackdrop } from "@/components/motion/SpaceBackdrop";
import { Benefits } from "@/components/sections/Benefits";
import { Cta } from "@/components/sections/Cta";
import { Curriculum } from "@/components/sections/Curriculum";
import { Faq } from "@/components/sections/Faq";
import { Footer } from "@/components/sections/Footer";
import { Header } from "@/components/sections/Header";
import { Hero } from "@/components/sections/Hero";
import { Requirements } from "@/components/sections/Requirements";
import { Steps } from "@/components/sections/Steps";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <div className="bg-space relative isolate overflow-clip">
          <SpaceBackdrop />
          <div className="relative z-10">
            <Steps />
            <Curriculum />
            <Benefits />
            <Requirements />
            <Cta />
            <Faq />
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
