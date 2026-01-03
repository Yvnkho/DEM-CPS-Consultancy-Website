import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';

const ClientSlider = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const clients = [
    { name: 'ABC Manufacturing Ltd', count: '50+' },
    { name: 'Malawi Investment Group', count: '25+' },
    { name: 'Green Valley Farms', count: '30+' },
    { name: 'Tech Solutions MW', count: '15+' },
    { name: 'Sunrise Trading Co', count: '40+' },
    { name: 'Capital Finance Bank', count: '20+' },
    { name: 'Heritage Hotels', count: '35+' },
    { name: 'Modern Construction', count: '45+' }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % Math.ceil(clients.length / 4));
    }, 3000);

    return () => clearInterval(timer);
  }, [clients.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % Math.ceil(clients.length / 4));
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + Math.ceil(clients.length / 4)) % Math.ceil(clients.length / 4));
  };

  const getVisibleClients = () => {
    const startIndex = currentSlide * 4;
    return clients.slice(startIndex, startIndex + 4);
  };

  return (
    <div className="relative">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-2xl font-bold text-gray-900">Our Satisfied Clients</h3>
        <div className="flex space-x-2">
          <button
            onClick={prevSlide}
            className="p-2 rounded-full bg-gray-200 hover:bg-gray-300 transition-colors duration-200"
          >
            <ChevronLeft size={20} />
          </button>
          <button
            onClick={nextSlide}
            className="p-2 rounded-full bg-gray-200 hover:bg-gray-300 transition-colors duration-200"
          >
            <ChevronRight size={20} />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {getVisibleClients().map((client, index) => (
          <div
            key={`${currentSlide}-${index}`}
            className="bg-white p-6 rounded-lg shadow-md text-center transform transition-all duration-500 hover:scale-105 animate-fadeIn"
          >
            <div className="text-3xl font-bold text-blue-900 mb-2">{client.count}</div>
            <div className="text-sm text-gray-600 mb-3">{client.name}</div>
            <div className="flex justify-center space-x-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={16} className="text-yellow-400 fill-current" />
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="flex justify-center mt-6 space-x-2">
        {Array.from({ length: Math.ceil(clients.length / 4) }).map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-3 h-3 rounded-full transition-colors duration-200 ${
              currentSlide === index ? 'bg-blue-900' : 'bg-gray-300'
            }`}
          />
        ))}
      </div>
    </div>
  );
};

export default ClientSlider;