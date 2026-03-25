import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import PropertiesSection from '../components/PropertiesSection';
import LEDSection from '../components/LEDSection';
import FeaturesSection from '../components/FeaturesSection';
import CTASection from '../components/CTASection';
import Footer from '../components/Footer';

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <PropertiesSection />
      <LEDSection />
      <FeaturesSection />
      <CTASection />
      <Footer />
    </main>
  );
}
