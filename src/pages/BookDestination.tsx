
import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { toast } from "sonner";
import Navbar from '@/components/Navbar';
import GenericBookingForm from '@/components/GenericBookingForm';

const BookDestination = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const [destination, setDestination] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);
  
  useEffect(() => {
    const user = localStorage.getItem("user");
    if (!user) {
      toast.error("Please sign in to book a destination");
      navigate("/signin", { state: { returnTo: `/book-destination/${id}` } });
      return;
    }
    
    // In a real app, this would be an API call
    const destinationsData = JSON.parse(localStorage.getItem("destinationData") || "[]");
    const found = destinationsData.find((d: any) => d.id === parseInt(id || "0"));
    
    if (found) {
      setDestination(found);
    } else {
      toast.error("Destination not found");
      navigate("/destinations");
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

  if (!destination) return null;

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <main className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-4">Book Your Trip</h1>
            <div className="aspect-video relative overflow-hidden rounded-lg mb-6">
              <img
                src={destination.image}
                alt={destination.name}
                className="object-cover w-full h-full"
              />
            </div>
            
            <div className="bg-white rounded-lg shadow-md p-6 mb-6">
              <h2 className="text-xl font-bold mb-4">About this destination</h2>
              <p className="text-gray-600 mb-4">{destination.description}</p>
              
              <h3 className="text-lg font-semibold mb-2">Activities</h3>
              <div className="flex flex-wrap gap-2">
                {destination.activities.map((activity: string, index: number) => (
                  <span
                    key={index}
                    className="px-3 py-1 bg-gray-100 text-gray-600 rounded-full text-sm"
                  >
                    {activity}
                  </span>
                ))}
              </div>
            </div>
          </div>
          
          <div>
            <GenericBookingForm 
              itemName={destination.name}
              itemLocation={destination.location}
              price="$999"
              type="destination"
            />
          </div>
        </div>
      </main>
    </div>
  );
};

export default BookDestination;