import About from "@/components/About";
import ClientProjects from "@/components/ClientProjects";
import CTA from "@/components/CTA";
import DummyProject from "@/components/DummyProject";
import FeaturedProduct from "@/components/FeaturedProduct";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import TechStack from "@/components/TechStack";

export default function Home() {
  return (
    <>
      <Header />
      <Hero />
      <About />
      <FeaturedProduct />
      <ClientProjects />
      <DummyProject />
      <Services />
      <TechStack />
      <CTA />
      <Footer />
    </>
  )
}
