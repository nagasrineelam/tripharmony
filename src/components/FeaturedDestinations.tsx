
import React from 'react';
import { ArrowRight } from 'lucide-react';
import DestinationCard from './DestinationCard';
import { Button } from "@/components/ui/button";

const destinations = [
  {
    id: 1,
    image: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=600&h=400',
    title: 'Swiss Alps',
    location: 'Switzerland',
    rating: 4.8,
  },
  {
    id: 2,
    image: 'https://images.unsplash.com/photo-1433086966358-54859d0ed716?auto=format&fit=crop&w=600&h=400',
    title: 'Kyoto Gardens',
    location: 'Japan',
    rating: 4.9,
  },
  {
    id: 3,
    image: 'https://images.unsplash.com/photo-1482938289607-e9573fc25ebb?auto=format&fit=crop&w=600&h=400',
    title: 'Santorini Island',
    location: 'Greece',
    rating: 4.7,
  },
  {
    id: 4,
    image: 'https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=600&h=400',
    title: 'Amalfi Coast',
    location: 'Italy',
    rating: 4.8,
  }
];

const FeaturedDestinations = () => {
  return (
    <section id="destinations" className="py-16 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center mb-10">
          <h2 className="section-title">Featured Destinations</h2>
          <Button variant="outline" className="hidden sm:flex items-center gap-2 border-travel-teal text-travel-teal hover:bg-travel-teal hover:text-white">
            View All <ArrowRight className="h-4 w-4" />
          </Button>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {destinations.map((destination) => (
            <DestinationCard
              key={destination.id}
              image={destination.image}
              title={destination.title}
              location={destination.location}
              rating={destination.rating}
            />
          ))}
        </div>
        
        <div className="mt-10 text-center sm:hidden">
          <Button variant="outline" className="inline-flex items-center gap-2 border-travel-teal text-travel-teal hover:bg-travel-teal hover:text-white">
            View All Destinations <ArrowRight className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </section>
  );
};

export default FeaturedDestinations;
