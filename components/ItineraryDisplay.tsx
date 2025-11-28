import React from 'react';
import { ItineraryPlan, GroundingChunk } from '../types';
import { CalendarIcon, SunIcon, BusIcon, BedIcon, RupeeIcon, ClockIcon, LinkIcon, PrintIcon, BriefcaseIcon, CloudIcon, RainIcon, SnowIcon, CloudSunIcon } from './Icons';

interface ItineraryDisplayProps {
  plan: ItineraryPlan;
  sources: GroundingChunk[];
}

const ItineraryDisplay: React.FC<ItineraryDisplayProps> = ({ plan, sources }) => {

  const handlePrint = () => {
    window.print();
  };

  const getWeatherIcon = (weather: string) => {
    const lowerWeather = weather.toLowerCase();
    if (lowerWeather.includes('rain') || lowerWeather.includes('shower')) {
      return <RainIcon className="w-5 h-5" />;
    }
    if (lowerWeather.includes('snow')) {
      return <SnowIcon className="w-5 h-5" />;
    }
    if (lowerWeather.includes('partly cloudy') || lowerWeather.includes('partly sunny')) {
        return <CloudSunIcon className="w-5 h-5" />;
    }
    if (lowerWeather.includes('cloud')) {
      return <CloudIcon className="w-5 h-5" />;
    }
    if (lowerWeather.includes('sun') || lowerWeather.includes('clear')) {
      return <SunIcon className="w-5 h-5" />;
    }
    // Default icon
    return <SunIcon className="w-5 h-5" />;
  };

  return (
    <div className="max-w-5xl mx-auto bg-slate-900/50 backdrop-blur-xl p-4 md:p-8 rounded-2xl shadow-2xl border border-white/20">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 border-b border-white/20 pb-6">
        <div>
            <h2 className="text-4xl md:text-5xl font-extrabold bg-gradient-to-r from-white to-cyan-300 text-transparent bg-clip-text">{plan.tripTitle}</h2>
            <p className="text-lg text-cyan-300 mt-2 flex items-center gap-2 font-semibold">
                <RupeeIcon className="w-6 h-6" />
                <span>Total Estimated Cost: {plan.totalEstimatedCost}</span>
            </p>
        </div>
        <button
            onClick={handlePrint}
            className="mt-4 md:mt-0 flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white font-semibold py-2 px-4 border border-white/30 rounded-lg transition-colors"
        >
            <PrintIcon className="w-5 h-5"/>
            Print Itinerary
        </button>
      </div>

      <div className="space-y-8">
        {plan.dailyPlan.map((day) => (
          <div key={day.day} className="bg-slate-800/40 p-6 rounded-xl border border-white/20 transition-all duration-300">
            <div className="flex flex-col sm:flex-row justify-between sm:items-center border-b border-white/20 pb-4 mb-6">
              <h3 className="text-2xl font-bold text-cyan-300">Day {day.day}: {day.title}</h3>
              <div className="flex items-center gap-4 text-gray-200 mt-2 sm:mt-0 text-sm">
                <span className="flex items-center gap-2"><CalendarIcon className="w-5 h-5"/> {day.date}</span>
                <span className="flex items-center gap-2">{getWeatherIcon(day.weather)} {day.weather}</span>
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
              <div>
                <h4 className="text-xl font-bold mb-4 text-white">Activities</h4>
                <div className="timeline">
                  {day.activities.map((activity, index) => (
                    <div key={index} className="timeline-item relative pb-6 last:pb-0">
                      <div className="pl-1">
                        <strong className="block text-cyan-400">{activity.time}</strong>
                        <p className="text-gray-200 mt-1">{activity.description}</p>
                        <p className="text-xs text-gray-400 mt-1">Est. Cost: {activity.estimatedCost}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-6">
                 {((Icon: React.FC<any>, title: string, content: string, cost?: string) => (
                    <div>
                        <h4 className="text-lg font-bold mb-2 text-white flex items-center gap-3">
                            <span className="bg-cyan-900/50 p-2 rounded-full"><Icon className="w-5 h-5 text-cyan-300"/></span>
                            <span>{title}</span>
                        </h4>
                        <p className="text-gray-300 pl-12">{content}</p>
                        {cost && <p className="text-xs text-gray-400 pl-12 mt-1">Est. Cost: {cost}</p>}
                    </div>
                ))(BusIcon, "Transportation", day.transportation)}

                {((Icon: React.FC<any>, title: string, content: string, cost?: string) => (
                    <div>
                        <h4 className="text-lg font-bold mb-2 text-white flex items-center gap-3">
                            <span className="bg-cyan-900/50 p-2 rounded-full"><Icon className="w-5 h-5 text-cyan-300"/></span>
                            <span>{title}</span>
                        </h4>
                        <p className="text-gray-300 pl-12">{content}</p>
                        {cost && <p className="text-xs text-gray-400 pl-12 mt-1">Est. Cost: {cost}</p>}
                    </div>
                ))(BedIcon, "Accommodation", day.accommodation.suggestion, day.accommodation.estimatedCost)}
              </div>
            </div>
          </div>
        ))}
      </div>

      {plan.packingSuggestions && plan.packingSuggestions.length > 0 && (
        <div className="mt-8 pt-6 border-t border-white/20">
            <h3 className="text-xl font-bold mb-4 text-white flex items-center gap-3">
                <span className="bg-cyan-900/50 p-2 rounded-full"><BriefcaseIcon className="w-5 h-5 text-cyan-300"/></span>
                <span>Packing Suggestions</span>
            </h3>
            <div className="flex flex-wrap gap-2">
                {plan.packingSuggestions.map((item, index) => (
                    <span key={index} className="bg-slate-700/50 text-gray-200 text-sm font-medium px-3 py-1.5 rounded-full border border-slate-600">{item}</span>
                ))}
            </div>
        </div>
      )}
      
      {sources.length > 0 && (
        <div className="mt-8 pt-6 border-t border-white/20">
            <h3 className="text-xl font-bold mb-4 text-white flex items-center gap-3">
                 <span className="bg-cyan-900/50 p-2 rounded-full"><LinkIcon className="w-5 h-5 text-cyan-300"/></span>
                <span>Sources</span>
            </h3>
            <ul className="space-y-2">
                {sources.map((source, index) => (
                   source.web && <li key={index} className="flex items-start gap-3">
                        <div className="w-1.5 h-1.5 bg-cyan-400 rounded-full mt-2 flex-shrink-0"></div>
                        <a href={source.web.uri} target="_blank" rel="noopener noreferrer" className="text-cyan-400 hover:underline break-all">
                            {source.web.title || new URL(source.web.uri).hostname}
                        </a>
                    </li>
                ))}
            </ul>
        </div>
      )}
    </div>
  );
};

export default ItineraryDisplay;