import NavigationBar from "./components/NavigationBar";
import HeroSection from "./components/HeroSection";
import TrustedSection from "./components/TrustedSection";
import ServicesSection from "./components/ServicesSection";
import TestimonialsSection from "./components/TestimonialsSection";
import CTASection from "./components/CTASection";
import FooterSection from "./components/FooterSection";

export default function App() {
  return (
    <>
      <NavigationBar />
      <HeroSection />
      <TrustedSection />
      <ServicesSection />
      <TestimonialsSection />
      <CTASection />
      <FooterSection />
    </>
  );
}