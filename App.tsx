import React, { useState, useRef } from 'react';
import { ItineraryPlan, GroundingChunk } from './types';
import { generateItinerary } from './services/geminiService';
import InputForm from './components/InputForm';
import ItineraryDisplay from './components/ItineraryDisplay';
import PopularDestinations from './components/PopularDestinations';
import AboutModal from './components/AboutModal';
import { PlaneIcon } from './components/Icons';

export default function App() {
  const [itinerary, setItinerary] = useState<ItineraryPlan | null>(null);
  const [sources, setSources] = useState<GroundingChunk[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [isAboutOpen, setIsAboutOpen] = useState(false);

  // Lifted state from InputForm
  const [origin, setOrigin] = useState('Mumbai, India');
  const [destination, setDestination] = useState('Jaipur, India');
  const [startDate, setStartDate] = useState(new Date().toISOString().split('T')[0]);
  const [endDate, setEndDate] = useState(() => {
    const date = new Date();
    date.setDate(date.getDate() + 5);
    return date.toISOString().split('T')[0];
  });
  const [budget, setBudget] = useState('50000');
  
  const formRef = useRef<HTMLDivElement>(null);

  const handleGenerateItinerary = async () => {
    setIsLoading(true);
    setError(null);
    setItinerary(null);
    setSources([]);

    try {
      const result = await generateItinerary(origin, destination, startDate, endDate, budget);
      setItinerary(result.plan);
      setSources(result.sources);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleDestinationSelect = (selectedDestination: string) => {
    setDestination(selectedDestination);
    formRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div 
      className="min-h-screen bg-cover bg-center text-white travel-vibe-bg"
      style={{ backgroundImage: `url('https://images.pexels.com/photos/1007427/pexels-photo-1007427.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&dpr=1')` }}
    >
      <div className="min-h-screen bg-slate-900 bg-opacity-70 backdrop-blur-md flex flex-col">
        <header className="py-8 px-4 md:px-8 text-center flex-shrink-0">
          <h1 className="text-4xl md:text-6xl font-extrabold flex items-center justify-center gap-4 bg-gradient-to-r from-white to-cyan-300 text-transparent bg-clip-text">
            <PlaneIcon className="w-10 h-10 md:w-14 md:h-14 transform -rotate-45 text-cyan-400" />
            <span>AI Travel Planner</span>
          </h1>
          <p className="mt-3 text-lg text-gray-300 max-w-2xl mx-auto">Your personal guide to exploring the world.</p>
        </header>

        <main className="container mx-auto px-4 pb-12 flex-grow">
          <div ref={formRef}>
            <InputForm 
              origin={origin}
              setOrigin={setOrigin}
              destination={destination}
              setDestination={setDestination}
              startDate={startDate}
              setStartDate={setStartDate}
              endDate={endDate}
              setEndDate={setEndDate}
              budget={budget}
              setBudget={setBudget}
              onGenerate={handleGenerateItinerary} 
              isLoading={isLoading} 
            />
          </div>

          {isLoading && (
            <div className="mt-10 text-center">
              <div className="inline-block animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-white"></div>
              <p className="mt-4 text-lg">Crafting your adventure... please wait.</p>
            </div>
          )}

          {error && (
            <div className="mt-10 max-w-2xl mx-auto p-6 bg-red-500/20 border border-red-500 rounded-lg text-center">
              <h3 className="text-xl font-semibold text-red-300">An Error Occurred</h3>
              <p className="mt-2 text-red-200">{error}</p>
            </div>
          )}

          {itinerary && (
            <div className="mt-10">
              <ItineraryDisplay plan={itinerary} sources={sources} />
            </div>
          )}

          {!isLoading && !itinerary && (
            <PopularDestinations onDestinationSelect={handleDestinationSelect} />
          )}

        </main>
        
        <footer className="text-center py-6 text-gray-400 text-sm flex-shrink-0">
            <p className="mb-2">&copy; {new Date().getFullYear()} AI Travel Planner. All rights reserved.</p>
            <button 
                onClick={() => setIsAboutOpen(true)}
                className="text-cyan-400 hover:text-cyan-300 text-xs uppercase tracking-widest font-semibold hover:underline"
            >
                About Project
            </button>
        </footer>

        <AboutModal isOpen={isAboutOpen} onClose={() => setIsAboutOpen(false)} />
      </div>
    </div>
  );
}