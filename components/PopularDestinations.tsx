import React from 'react';

interface PopularDestinationsProps {
    onDestinationSelect: (destination: string) => void;
}

const destinations = [
    { name: 'Agra, India', image: 'https://images.pexels.com/photos/161439/taj-mahal-agra-india-travel-161439.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1' },
    { name: 'Goa, India', image: 'https://images.pexels.com/photos/1078983/pexels-photo-1078983.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1' },
    { name: 'Varanasi, India', image: 'https://images.pexels.com/photos/3889742/pexels-photo-3889742.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1' },
    { name: 'Kerala, India', image: 'https://images.pexels.com/photos/1586331/pexels-photo-1586331.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1' },
    { name: 'Leh, Ladakh', image: 'https://images.pexels.com/photos/6797843/pexels-photo-6797843.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1' },
];

const PopularDestinations: React.FC<PopularDestinationsProps> = ({ onDestinationSelect }) => {
    return (
        <div className="max-w-6xl mx-auto mt-16">
            <h2 className="text-3xl font-bold text-center text-white mb-8 animate-fade-in">Get Inspired</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 md:gap-6">
                {destinations.map((dest, index) => (
                    <div 
                        key={dest.name} 
                        onClick={() => onDestinationSelect(dest.name)}
                        className="relative rounded-xl overflow-hidden cursor-pointer group shadow-lg border-2 border-transparent hover:border-cyan-400 transform hover:-translate-y-2 transition-all duration-300 hover:shadow-[0_0_20px_theme(colors.cyan.500/0.5)]"
                        style={{ animation: `fade-in-up 0.5s ${index * 0.1}s ease-out backwards` }}
                    >
                        <img src={dest.image} alt={dest.name} className="w-full h-48 object-cover transform group-hover:scale-110 transition-transform duration-500 ease-in-out" />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent transition-all duration-300"></div>
                        <h3 className="absolute bottom-0 left-0 p-4 text-white font-bold text-lg drop-shadow-md">{dest.name}</h3>
                    </div>
                ))}
            </div>
            <style>{`
                @keyframes fade-in {
                    from { opacity: 0; }
                    to { opacity: 1; }
                }
                @keyframes fade-in-up {
                    from { opacity: 0; transform: translateY(20px); }
                    to { opacity: 1; transform: translateY(0); }
                }
                .animate-fade-in {
                    animation: fade-in 0.8s ease-out;
                }
            `}</style>
        </div>
    );
};

export default PopularDestinations;