import { MotionConfig } from "framer-motion";
import { Hero } from "@/sections/home/Hero";
import { HomePartners, HomeSections } from "@/sections/home/HomeSections";

export const metadata = {
  alternates: {
    canonical: "/",
  },
};

export default function Home() {
  return (
    <main className="font-sans bg-black">
      <MotionConfig reducedMotion="user">
        <Hero />
        <HomePartners />
        <HomeSections />
      </MotionConfig>
    </main>
  );
}
