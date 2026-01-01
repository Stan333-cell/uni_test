import Navigation from './components/Navigation';
import Hero from './components/Hero';
import ValueProps from './components/ValueProps';
import PortfolioTeaser from './components/PortfolioTeaser';
import LeadMagnet from './components/LeadMagnet';
import ServicesProcess from './components/ServicesProcess';
import AboutTestimonials from './components/AboutTestimonials';
import FAQ from './components/FAQ';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-light">
      <Navigation />
      <Hero />
      <ValueProps />
      <PortfolioTeaser />
      <LeadMagnet />
      <ServicesProcess />
      <AboutTestimonials />
      <FAQ />
      <Footer />
    </div>
  );
}

export default App;
