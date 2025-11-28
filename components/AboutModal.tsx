import React from 'react';
import { PlaneIcon } from './Icons';

interface AboutModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const AboutModal: React.FC<AboutModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div 
        className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      ></div>
      <div className="relative bg-slate-900 border border-white/20 rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl animate-fade-in-up">
        <div className="p-6 md:p-8">
            <div className="flex justify-between items-start mb-6">
                <h2 className="text-3xl font-bold bg-gradient-to-r from-white to-cyan-300 text-transparent bg-clip-text flex items-center gap-3">
                    <PlaneIcon className="w-8 h-8 text-cyan-400" />
                    About This Project
                </h2>
                <button 
                    onClick={onClose}
                    className="text-gray-400 hover:text-white transition-colors p-1"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                </button>
            </div>

            <div className="space-y-4 text-gray-300 leading-relaxed text-sm md:text-base">
                <p>
                    The <strong>AI Travel Planner</strong> is a next-generation travel assistant powered by <strong>Google's Gemini 2.5 Flash</strong> model. It transforms vague travel ideas into concrete, actionable itineraries in seconds.
                </p>
                <p>
                    Unlike traditional planners, this application acts as an intelligent orchestrator. It doesn't just list places; it reasons about logistics, costs, and weather to create a cohesive trip plan tailored specifically to the user's budget and dates.
                </p>
                
                <h3 className="text-xl font-semibold text-white mt-6 border-b border-white/10 pb-2">Key Features</h3>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <li className="bg-white/5 p-3 rounded-lg border border-white/10">
                        <strong className="text-cyan-300 block mb-1">Smart Orchestration</strong>
                        Generates day-by-day plans with activities, transport, and hotels.
                    </li>
                    <li className="bg-white/5 p-3 rounded-lg border border-white/10">
                        <strong className="text-cyan-300 block mb-1">Google Search Grounding</strong>
                        Uses real-time data for up-to-date attraction info and prices.
                    </li>
                    <li className="bg-white/5 p-3 rounded-lg border border-white/10">
                        <strong className="text-cyan-300 block mb-1">Context Awareness</strong>
                        Factors in weather for packing lists and activity scheduling.
                    </li>
                     <li className="bg-white/5 p-3 rounded-lg border border-white/10">
                        <strong className="text-cyan-300 block mb-1">Geolocation</strong>
                        Detects user location to plan routes seamlessly from their doorstep.
                    </li>
                </ul>

                <h3 className="text-xl font-semibold text-white mt-6 border-b border-white/10 pb-2">Tech Stack</h3>
                <p>
                    Built to demonstrate the power of the Gemini API combined with modern web technologies:
                </p>
                 <div className="flex flex-wrap gap-2 mt-2">
                    {['Google Gemini API', 'React 19', 'TypeScript', 'Tailwind CSS', 'Vite'].map((tech) => (
                        <span key={tech} className="bg-slate-800 border border-slate-700 px-3 py-1 rounded-full text-xs font-mono text-cyan-200 shadow-sm">
                            {tech}
                        </span>
                    ))}
                </div>
            </div>

            <div className="mt-8 pt-6 border-t border-white/10 flex justify-end">
                <button 
                    onClick={onClose}
                    className="bg-white/10 hover:bg-white/20 text-white font-medium py-2 px-6 rounded-lg transition-colors border border-white/10"
                >
                    Close
                </button>
            </div>
        </div>
      </div>
      <style>{`
        @keyframes fade-in-up {
            from { opacity: 0; transform: translateY(20px) scale(0.95); }
            to { opacity: 1; transform: translateY(0) scale(1); }
        }
        .animate-fade-in-up {
            animation: fade-in-up 0.3s ease-out forwards;
        }
      `}</style>
    </div>
  );
};

export default AboutModal;