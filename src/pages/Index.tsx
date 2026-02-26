import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import HowItWorks from "@/components/HowItWorks";
import Features from "@/components/Features";
import VoiceDemo from "@/components/VoiceDemo";
import UseCases from "@/components/UseCases";
import Testimonials from "@/components/Testimonials";
import Stats from "@/components/Stats";
import ContactForm from "@/components/ContactForm";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <main>
        <Hero />
        <HowItWorks />
        <Features />
        <VoiceDemo />
        <UseCases />
        <Testimonials />
        <Stats />
        <ContactForm />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
