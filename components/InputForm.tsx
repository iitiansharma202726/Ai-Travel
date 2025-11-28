import React, { useState } from 'react';
import { CalendarIcon, LocationIcon, RupeeIcon, GpsIcon } from './Icons';
import { getCityFromCoords } from '../services/geminiService';

interface InputFormProps {
  origin: string;
  setOrigin: (value: string) => void;
  destination: string;
  setDestination: (value: string) => void;
  startDate: string;
  setStartDate: (value: string) => void;
  endDate: string;
  setEndDate: (value: string) => void;
  budget: string;
  setBudget: (value: string) => void;
  onGenerate: () => void;
  isLoading: boolean;
}

const InputForm: React.FC<InputFormProps> = ({ 
  origin, setOrigin,
  destination, setDestination,
  startDate, setStartDate,
  endDate, setEndDate,
  budget, setBudget,
  onGenerate, 
  isLoading 
}) => {
  const [error, setError] = useState<string | null>(null);
  const [isFetchingLocation, setIsFetchingLocation] = useState(false);
  const today = new Date().toISOString().split('T')[0];

  const handleGetLocation = () => {
    if (!navigator.geolocation) {
      setError("Geolocation is not supported by your browser.");
      return;
    }
    setIsFetchingLocation(true);
    setError(null);
    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords;
        try {
          const city = await getCityFromCoords(latitude, longitude);
          setOrigin(city);
        } catch (err) {
          setError("Could not fetch city name from coordinates.");
        } finally {
          setIsFetchingLocation(false);
        }
      },
      () => {
        setError("Unable to retrieve your location. Please grant permission or enter it manually.");
        setIsFetchingLocation(false);
      }
    );
  };

  const handleStartDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newStartDate = e.target.value;
    setStartDate(newStartDate);
    // If the new start date is after the current end date, update the end date to match
    if (new Date(newStartDate) > new Date(endDate)) {
      setEndDate(newStartDate);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!origin || !destination || !startDate || !endDate || !budget) {
      setError('All fields are required.');
      return;
    }
    if (new Date(startDate) > new Date(endDate)) {
      setError('End date cannot be before start date.');
      return;
    }
    if (parseFloat(budget) <= 0) {
        setError('Budget must be a positive number.');
        return;
    }
    setError(null);
    onGenerate();
  };

  return (
    <div className="max-w-5xl mx-auto bg-white/5 backdrop-blur-xl p-6 md:p-8 rounded-2xl shadow-2xl border border-white/10">
      <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-x-6 gap-y-4 items-end">
        
        <div className="md:col-span-1 lg:col-span-1">
          <label htmlFor="origin" className="flex items-center gap-2 mb-2 text-sm font-medium text-gray-200">
            <LocationIcon className="w-5 h-5 text-cyan-400" />
            From
          </label>
           <div className="relative">
            <input
              id="origin"
              type="text"
              value={origin}
              onChange={(e) => setOrigin(e.target.value)}
              className="w-full bg-slate-900/50 text-white placeholder-gray-400 border border-white/20 rounded-lg py-2.5 pl-4 pr-10 focus:ring-2 focus:ring-cyan-400 focus:border-cyan-400 outline-none transition"
              placeholder="e.g., Delhi, India"
            />
            <button
              type="button"
              onClick={handleGetLocation}
              disabled={isFetchingLocation}
              className="absolute inset-y-0 right-0 flex items-center px-3 text-gray-400 hover:text-white disabled:text-gray-500 disabled:cursor-wait"
              aria-label="Use my current location"
            >
              {isFetchingLocation ? (
                <div className="w-5 h-5 border-2 border-gray-400 border-t-transparent rounded-full animate-spin"></div>
              ) : (
                <GpsIcon className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>

        <div className="md:col-span-1 lg:col-span-1">
          <label htmlFor="destination" className="flex items-center gap-2 mb-2 text-sm font-medium text-gray-200">
            <LocationIcon className="w-5 h-5 text-cyan-400" />
            Destination
          </label>
          <input
            id="destination"
            type="text"
            value={destination}
            onChange={(e) => setDestination(e.target.value)}
            className="w-full bg-slate-900/50 text-white placeholder-gray-400 border border-white/20 rounded-lg py-2.5 px-4 focus:ring-2 focus:ring-cyan-400 focus:border-cyan-400 outline-none transition"
            placeholder="e.g., Goa, India"
          />
        </div>
        
        <div className="md:col-span-1 lg:col-span-1">
            <label htmlFor="start-date" className="flex items-center gap-2 mb-2 text-sm font-medium text-gray-200">
                <CalendarIcon className="w-5 h-5 text-cyan-400" />
                Start Date
            </label>
            <input
                id="start-date"
                type="date"
                value={startDate}
                onChange={handleStartDateChange}
                min={today}
                title="Select the start date for your trip."
                className="w-full bg-slate-900/50 text-white border border-white/20 rounded-lg py-2.5 px-4 focus:ring-2 focus:ring-cyan-400 focus:border-cyan-400 outline-none transition appearance-none"
            />
        </div>
        <div className="md:col-span-1 lg:col-span-1">
            <label htmlFor="end-date" className="flex items-center gap-2 mb-2 text-sm font-medium text-gray-200">
                <CalendarIcon className="w-5 h-5 text-cyan-400" />
                End Date
            </label>
            <input
                id="end-date"
                type="date"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                min={startDate}
                title="End date cannot be earlier than the start date."
                className="w-full bg-slate-900/50 text-white border border-white/20 rounded-lg py-2.5 px-4 focus:ring-2 focus:ring-cyan-400 focus:border-cyan-400 outline-none transition appearance-none"
            />
        </div>
        
        <div className="md:col-span-2 lg:col-span-1">
          <label htmlFor="budget" className="flex items-center gap-2 mb-2 text-sm font-medium text-gray-200">
            <RupeeIcon className="w-5 h-5 text-cyan-400" />
            Budget (INR)
          </label>
          <input
            id="budget"
            type="number"
            value={budget}
            onChange={(e) => setBudget(e.target.value)}
            className="w-full bg-slate-900/50 text-white placeholder-gray-400 border border-white/20 rounded-lg py-2.5 px-4 focus:ring-2 focus:ring-cyan-400 focus:border-cyan-400 outline-none transition"
            placeholder="e.g., 50000"
            min="1"
          />
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className={`w-full md:col-span-2 lg:col-span-5 bg-gradient-to-r from-cyan-500 to-sky-500 hover:from-cyan-600 hover:to-sky-600 disabled:from-cyan-800 disabled:to-sky-800 disabled:cursor-not-allowed text-white font-bold py-3 px-4 rounded-lg transition-all duration-300 shadow-lg text-lg ${!isLoading ? 'animate-pulse-glow' : ''}`}
        >
          {isLoading ? 'Planning...' : 'Generate Itinerary'}
        </button>
      </form>
      {error && <p className="text-red-300 mt-4 text-center bg-red-500/20 py-2 rounded-lg">{error}</p>}
    </div>
  );
};

export default InputForm;
