
import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { toast } from "sonner";
import Navbar from '@/components/Navbar';
import GenericBookingForm from '@/components/GenericBookingForm';
import Plane from '@/components/ui/Plane';

const BookFlight = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const [flight, setFlight] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);
  
  useEffect(() => {
    const user = localStorage.getItem("user");
    if (!user) {
      toast.error("Please sign in to book a flight");
      navigate("/signin", { state: { returnTo: `/book-flight/${id}` } });
      return;
    }
    
    // In a real app, this would be an API call
    const flightsData = JSON.parse(localStorage.getItem("flightsData") || "[]");
    const found = flightsData.find((f: any) => f.id === parseInt(id || "0"));
    
    if (found) {
      setFlight(found);
    } else {
      toast.error("Flight not found");
      navigate("/flights");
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

  if (!flight) return null;

  const location = `${flight.from} to ${flight.to}`;

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <main className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-4">Book Your Flight</h1>
            
            <div className="bg-white rounded-lg shadow-md p-6 mb-6">
              <h2 className="text-xl font-bold mb-4">{flight.airline}</h2>
              <div className="flex justify-between items-center mb-6">
                <div className="text-center">
                  <div className="text-xl font-bold">{flight.departure}</div>
                  <div className="text-gray-600">{flight.from}</div>
                </div>
                
                <div className="flex-1 mx-4 flex items-center justify-center">
                  <div className="h-px bg-gray-300 flex-1"></div>
                  <Plane className="mx-2 text-travel-teal" />
                  <div className="h-px bg-gray-300 flex-1"></div>
                </div>
                
                <div className="text-center">
                  <div className="text-xl font-bold">{flight.arrival}</div>
                  <div className="text-gray-600">{flight.to}</div>
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div>
                  <span className="text-sm text-gray-500">Duration</span>
                  <p className="font-medium">{flight.duration}</p>
                </div>
                <div>
                  <span className="text-sm text-gray-500">Stops</span>
                  <p className="font-medium">{flight.stops}</p>
                </div>
                <div>
                  <span className="text-sm text-gray-500">Available Seats</span>
                  <p className="font-medium">{flight.availableSeats}</p>
                </div>
              </div>
            </div>
          </div>
          
          <div>
            <GenericBookingForm 
              itemName={flight.airline}
              itemLocation={location}
              price={flight.price}
              type="flight"
            />
          </div>
        </div>
      </main>
    </div>
  );
};

export default BookFlight;