import Navigation from './components/Navigation';
import HeroSection from './components/HeroSection';
import OurStory from './components/OurStory';
import ShopCollection from './components/ShopCollection';
import PerformanceCraft from './components/PerformanceCraft';
import ShopNowCTA from './components/ShopNowCTA';

function App() {
  return (
    <div className="min-h-screen bg-black text-white overflow-x-hidden">
      <Navigation />
      <HeroSection />
      <OurStory />
      <ShopCollection />
      <PerformanceCraft />
      <ShopNowCTA />
    </div>
  );
}

export default App;
