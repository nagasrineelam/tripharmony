import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { toast } from "sonner";

import Navbar from '@/components/Navbar';
import BookingForm from '@/components/BookingForm';

// Mock hotel data - in a real app, this would come from an API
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

const BookHotel = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const [hotel, setHotel] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);
  
  useEffect(() => {
    // Check if user is logged in
    const user = localStorage.getItem("user");
    if (!user) {
      toast.error("Please sign in to book a hotel");
      navigate("/signin", { state: { returnTo: `/book-hotel/${id}` } });
      return;
    }
    
    // Find hotel by id
    const hotelId = parseInt(id || "0");
    const foundHotel = hotelsData.find(h => h.id === hotelId);
    
    if (foundHotel) {
      setHotel(foundHotel);
    } else {
      toast.error("Hotel not found");
      navigate("/hotels");
    }
    
    setIsLoading(false);
  }, [id, navigate]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <main className="container mx-auto px-4 py-8">
          <div className="text-center">Loading...</div>
        </main>
      </div>
    );
  }

  if (!hotel) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <main className="container mx-auto px-4 py-8">
          <div className="text-center">Hotel not found</div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <main className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-4">Book Your Stay</h1>
            <div className="aspect-video relative overflow-hidden rounded-lg mb-6">
              <img
                src={hotel.image}
                alt={hotel.name}
                className="object-cover w-full h-full"
              />
            </div>
            
            <div className="bg-white rounded-lg shadow-md p-6 mb-6">
              <h2 className="text-xl font-bold mb-4">About this hotel</h2>
              <p className="text-gray-600 mb-4">{hotel.description}</p>
              
              <h3 className="text-lg font-semibold mb-2">Amenities</h3>
              <div className="flex flex-wrap gap-2 mb-4">
                {hotel.amenities.map((amenity: string, index: number) => (
                  <span
                    key={index}
                    className="px-3 py-1 bg-gray-100 text-gray-600 rounded-full text-sm"
                  >
                    {amenity}
                  </span>
                ))}
              </div>
              
              <div className="flex items-center gap-2">
                <span className="text-yellow-400">★</span>
                <span>{hotel.rating}/5.0</span>
              </div>
            </div>
          </div>
          
          <div>
            <BookingForm 
              hotelName={hotel.name} 
              hotelLocation={hotel.location} 
              pricePerNight={hotel.price} 
            />
          </div>
        </div>
      </main>
    </div>
  );
};

export default BookHotel;
