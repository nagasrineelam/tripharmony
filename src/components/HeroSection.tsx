
import React from 'react';
import { Search } from 'lucide-react';
import { Button } from "@/components/ui/button";
import Destinations from '@/pages/Destinations';
import { useNavigate } from 'react-router-dom';
const HeroSection = () => {
  const navigate = useNavigate();

  return (
    <div className="relative h-[80vh] min-h-[600px] bg-hero-pattern bg-cover bg-center">
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/40"></div>
      
      {/* Content */}
      <div className="relative h-full flex flex-col items-center justify-center text-center px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white max-w-4xl animate-fade-in">
          Discover Your Perfect Destination
        </h1>
        <p className="mt-6 text-xl text-white max-w-2xl animate-slide-up">
          Explore curated travel guides, exclusive tour packages, and insider tips for your next adventure.
        </p>
        
   
        
        {/* Quick Links */}
        <div className="mt-10 flex flex-wrap justify-center gap-4 animate-slide-up">
          <Button variant="outline" className="bg-white/10 backdrop-blur-sm border-white/20 text-white hover:bg-white/20" onClick={()=>navigate('/destinations')}>
            Popular Destinations
          </Button>
          <Button variant="outline" className="bg-white/10 backdrop-blur-sm border-white/20 text-white hover:bg-white/20" onClick={()=>navigate('/guides')}>
            Summer Getaways
          </Button>
          <Button variant="outline" className="bg-white/10 backdrop-blur-sm border-white/20 text-white hover:bg-white/20" onClick={()=>navigate('/packages')}>
            Adventure Tours
          </Button>
          <Button variant="outline" className="bg-white/10 backdrop-blur-sm border-white/20 text-white hover:bg-white/20" onClick={()=>navigate('/flights')}>
            Budget Trips
          </Button>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
