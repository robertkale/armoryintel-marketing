import Nav from "@/app/components/Nav";
import Hero from "@/app/components/Hero";
import Problem from "@/app/components/Problem";
import Features from "@/app/components/Features";
import Gallery from "@/app/components/Gallery";
import Custody from "@/app/components/Custody";
import Security from "@/app/components/Security";
import CTA from "@/app/components/CTA";
import Footer from "@/app/components/Footer";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Problem />
        <Features />
        <Gallery />
        <Custody />
        <Security />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
