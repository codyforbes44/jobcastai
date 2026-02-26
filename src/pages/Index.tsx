import Hero from "@/components/Hero";
import HowItWorks from "@/components/HowItWorks";
import Features from "@/components/Features";
import VoiceDemo from "@/components/VoiceDemo";
import UseCases from "@/components/UseCases";
import Testimonials from "@/components/Testimonials";
import Stats from "@/components/Stats";
import FAQ from "@/components/FAQ";
import ContactForm from "@/components/ContactForm";
import usePageMeta from "@/hooks/usePageMeta";

const Index = () => {
  usePageMeta({
    title: "JobCastAI — AI Voice Recruiting Agents",
    description: "AI voice agents that screen candidates 24/7 with natural conversations. Automate recruiting with JobCastAI — powered by ApplyAI.jobs.",
    canonical: "https://jobcastai.lovable.app/",
  });

  return (
    <>
      <Hero />
      <HowItWorks />
      <Features />
      <VoiceDemo />
      <UseCases />
      <Testimonials />
      <Stats />
      <FAQ />
      <ContactForm />
    </>
  );
};

export default Index;
