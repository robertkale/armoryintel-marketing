import Nav from "./components/Nav";
import Hero from "./components/Hero";
import Problem from "./components/Problem";
import Features from "./components/Features";
import Gallery from "./components/Gallery";
import Custody from "./components/Custody";
import Security from "./components/Security";
import CTA from "./components/CTA";
import Footer from "./components/Footer";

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
