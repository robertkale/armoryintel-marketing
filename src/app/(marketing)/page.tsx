import Nav from "@/app/components/Nav";
import Hero from "@/app/components/Hero";
import Video from "@/app/components/Video";
import Problem from "@/app/components/Problem";
import Features from "@/app/components/Features";
import Gallery from "@/app/components/Gallery";
import Custody from "@/app/components/Custody";
import Security from "@/app/components/Security";
import WorkingWithUs from "@/app/components/WorkingWithUs";
import CTA from "@/app/components/CTA";
import Footer from "@/app/components/Footer";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Video />
        <Problem />
        <Features />
        <Gallery />
        <Custody />
        <Security />
        <WorkingWithUs />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
