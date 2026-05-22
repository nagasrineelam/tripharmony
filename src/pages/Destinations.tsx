
import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Search, MapPin, Star } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

const destinationsData = [
  {
    id: 1,
    name: "Santorini, Greece",
    description: "Iconic white-washed buildings and stunning sunsets over the Aegean Sea",
    image: "/santorini.jpeg",
    rating: 4.9,
    activities: ["Island Hopping", "Wine Tasting", "Sunset Viewing"],
  },
  {
    id: 2,
    name: "Machu Picchu, Peru",
    description: "Ancient Incan citadel set high in the Andes Mountains",
    image: "/machu.jpg",
    rating: 4.8,
    activities: ["Hiking", "Archaeological Tours", "Photography"],
  },
  {
    id: 3,
    name: "Kyoto, Japan",
    description: "Traditional Japanese culture with beautiful temples and gardens",
    image: "/kyoto.jpeg",
    rating: 4.7,
    activities: ["Temple Visits", "Tea Ceremonies", "Garden Tours"],
  },
  {
    id: 4,
    name: "Maldives",
    description: "Paradise islands with crystal clear waters and luxury resorts",
    image: "/maldives.jpeg",
    rating: 4.9,
    activities: ["Snorkeling", "Beach Relaxation", "Water Sports"],
  },
  {
    id: 5,
    name: "Swiss Alps",
    description: "Breathtaking mountain scenery and world-class skiing",
    image: "/swiss.jpg",
    rating: 4.8,
    activities: ["Skiing", "Hiking", "Mountain Biking"],
  },
  {
    id: 6,
    name: "Great Barrier Reef, Australia",
    description: "World's largest coral reef system with incredible marine life",
    image: "/barrier.jpeg",
    rating: 4.7,
    activities: ["Diving", "Snorkeling", "Boat Tours"],
  },
  {
    id: 7,
    name: "Venice, Italy",
    description: "Romantic city of canals, art, and historic architecture",
    image: "/venice.jpg",
    rating: 4.6,
    activities: ["Gondola Rides", "Art Museums", "Historic Tours"],
  },
  {
    id: 8,
    name: "Safari, Tanzania",
    description: "Ultimate wildlife experience in the Serengeti",
    image: "/safari.jpg",
    rating: 4.9,
    activities: ["Wildlife Safari", "Hot Air Balloon", "Photography"],
  },
  {
    id: 9,
    name: "Northern Lights, Iceland",
    description: "Natural light show in the Arctic sky",
    image: "/iceland.jpg",
    rating: 4.8,
    activities: ["Aurora Viewing", "Ice Cave Tours", "Hot Springs"],
  },
  {
    id: 10,
    name: "Petra, Jordan",
    description: "Ancient city carved into rose-colored rock",
    image: "/petra.jpg",
    rating: 4.7,
    activities: ["Archaeological Tours", "Desert Camping", "Night Tours"],
  }
];

const Destinations = () => {
  const navigate = useNavigate();

  const handleBook = (id: number) => {
    navigate(`/book-destination/${id}`);
  };

  useEffect(() => {
      localStorage.setItem("destinationData", JSON.stringify(destinationsData));
    }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Popular Destinations</h1>
          <div className="relative w-full max-w-xl">
            <Input 
              type="search" 
              placeholder="Search destinations..." 
              className="pl-10"
            />
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {destinationsData.map((destination) => (
            <Card key={destination.id} className="overflow-hidden hover:shadow-lg transition-shadow">
              <div className="aspect-video relative overflow-hidden">
                <img
                  src={destination.image}
                  alt={destination.name}
                  className="object-cover w-full h-full transform hover:scale-105 transition-transform duration-300"
                />
              </div>
              <CardHeader>
                <div className="flex justify-between items-start">
                  <div>
                    <CardTitle>{destination.name}</CardTitle>
                    <CardDescription className="flex items-center gap-1">
                      <MapPin className="h-4 w-4" />
                      <span className="flex items-center gap-1">
                        <Star className="h-4 w-4 text-yellow-400" />
                        {destination.rating}
                      </span>
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mb-4">{destination.description}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {destination.activities.map((activity, index) => (
                    <span
                      key={index}
                      className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full"
                    >
                      {activity}
                    </span>
                  ))}
                </div>
                <Button 
                  className="w-full"
                  onClick={() => handleBook(destination.id)}
                >
                  Book Now
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </main>
    </div>
  );
};

export default Destinations;