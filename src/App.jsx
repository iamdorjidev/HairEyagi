import Navbar from './components/Navbar';
import Hero from './components/Hero';
import SocialProof from './components/SocialProof';
import ValueProps from './components/ValueProps';
import Showcase from './components/Showcase';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-noir-950">
      <Navbar />
      <main>
        <Hero />
        <SocialProof />
        <ValueProps />
        <Showcase />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
