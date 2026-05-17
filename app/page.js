import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Hero from "@/sections/Hero";
import About from "@/sections/About";
import Programs from "@/sections/Programs";
import Strengths from "@/sections/Strengths";
import Leaders from "@/sections/Leaders";
import Testimonials from "@/sections/Testimonials";
import Partners from "@/sections/Partners";
import Campus from "@/sections/Campus";
import CTA from "@/sections/CTA";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="overflow-x-hidden">
        <Hero />
        <About />
        <Programs />
        <Strengths />
        <Leaders />
        <Testimonials />
        <Partners />
        <Campus />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
