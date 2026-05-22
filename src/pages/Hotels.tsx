import React from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Search, MapPin } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

const hotelsData = [
  {
    id: 1,
    name: "Luxury Beach Resort & Spa",
    location: "Bali, Indonesia",
    price: "$299/night",
    rating: 4.8,
    amenities: ["Beach access", "Spa", "Pool", "Fine dining"],
    image: "/luxurybeach.jpg",
  },
  {
    id: 2,
    name: "Boutique Hotel Le Marais",
    location: "Paris, France",
    price: "$399/night",
    rating: 4.7,
    amenities: ["City view", "Restaurant", "Bar", "Fitness center"],
    image: "/marais.jpg",
  },
  {
    id: 3,
    name: "Modern Skyline Hotel",
    location: "Tokyo, Japan",
    price: "$259/night",
    rating: 4.9,
    amenities: ["City view", "Rooftop bar", "Spa", "Restaurant"],
    image: "/skyline.jpg",
  },
  {
    id: 3,
    name: "Modern Skyline Hotel",
    location: "Tokyo, Japan",
    price: "$259/night",
    rating: 4.9,
    amenities: ["City view", "Rooftop bar", "Spa", "Restaurant"],
    image: "/skyline.jpg",
  },
  {
    id: 4,
    name: "Mountain Retreat Lodge",
    location: "Swiss Alps, Switzerland",
    price: "$499/night",
    rating: 4.8,
    amenities: ["Mountain view", "Ski-in/Ski-out", "Spa", "Fine dining"],
    image: "/retreat.jpg",
  },
  {
    id: 5,
    name: "Desert Oasis Resort",
    location: "Dubai, UAE",
    price: "$349/night",
    rating: 4.7,
    amenities: ["Desert tours", "Infinity pool", "Luxury suites", "Fine dining"],
    image: "/desert.jpeg",
  },
  {
    id: 6,
    name: "Rainforest Eco Lodge",
    location: "Amazon Rainforest, Brazil",
    price: "$199/night",
    rating: 4.6,
    amenities: ["Nature tours", "Eco-friendly", "Wildlife spotting", "Local cuisine"],
    image: "/skyline2.jpg",
  },
  {
    id: 7,
    name: "Historic Castle Hotel",
    location: "Edinburgh, Scotland",
    price: "$399/night",
    rating: 4.9,
    amenities: ["Historic architecture", "Fine dining", "Guided tours", "Luxury rooms"],
    image: "/castle.jpg",
  },
  {
    id: 8,
    name: "Island Paradise Resort",
    location: "Maldives",
    price: "$599/night",
    rating: 4.9,
    amenities: ["Overwater villas", "Snorkeling", "Private beaches", "Spa"],
    image: "/island.jpg",
  },
  {
    id: 9,
    name: "Urban Luxury Hotel",
    location: "New York City, USA",
    price: "$459/night",
    rating: 4.8,
    amenities: ["City view", "Rooftop bar", "Fitness center", "Fine dining"],
    image: "/urban.jpeg",
  },
  {
    id: 10,
    name: "Safari Lodge",
    location: "Serengeti, Tanzania",
    price: "$299/night",
    rating: 4.7,
    amenities: ["Wildlife safaris", "Outdoor dining", "Luxury tents", "Guided tours"],
    image: "/saflodge.jpg",
  },
];

const Hotels = () => {
  const navigate = useNavigate();
  
  const handleBookNow = (hotelId: number) => {
    navigate(`/book-hotel/${hotelId}`);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Find Perfect Hotels</h1>
          <div className="relative w-full max-w-xl">
            <Input 
              type="search" 
              placeholder="Search hotels by location..." 
              className="pl-10"
            />
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {hotelsData.map((hotel) => (
            <Card key={hotel.id} className="overflow-hidden hover:shadow-lg transition-shadow">
              <div className="aspect-video relative overflow-hidden">
                <img
                  src={hotel.image}
                  alt={hotel.name}
                  className="object-cover w-full h-full transform hover:scale-105 transition-transform duration-300"
                />
              </div>
              <CardHeader>
                <div className="flex justify-between items-start">
                  <div>
                    <CardTitle>{hotel.name}</CardTitle>
                    <CardDescription className="flex items-center gap-1">
                      <MapPin className="h-4 w-4" />
                      {hotel.location}
                    </CardDescription>
                  </div>
                  <div className="text-travel-teal font-bold">{hotel.price}</div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-yellow-400">★</span>
                      <span>{hotel.rating}/5.0</span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {hotel.amenities.map((amenity, index) => (
                        <span
                          key={index}
                          className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full"
                        >
                          {amenity}
                        </span>
                      ))}
                    </div>
                  </div>
                  <Button 
                    className="w-full"
                    onClick={() => handleBookNow(hotel.id)}
                  >
                    Book Now
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </main>
    </div>
  );
};

export default Hotels;