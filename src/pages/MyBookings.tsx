
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Calendar, MapPin, Book, Plane } from "lucide-react";
import { toast } from "sonner";

import Navbar from '@/components/Navbar';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const MyBookings = () => {
  const navigate = useNavigate();
  const [bookings, setBookings] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  
  useEffect(() => {
    const user = localStorage.getItem("user");
    if (!user) {
      toast.error("Please sign in to view your bookings");
      navigate("/signin");
      return;
    }
    
    const allBookings = JSON.parse(localStorage.getItem("allBookings") || "[]");
    setBookings(allBookings);
    setIsLoading(false);
  }, [navigate]);

  const getBookingIcon = (type: string) => {
    switch (type) {
      case 'destination':
        return <MapPin className="h-4 w-4 text-travel-teal" />;
      case 'guide':
        return <Book className="h-4 w-4 text-travel-teal" />;
      case 'package':
        return <Calendar className="h-4 w-4 text-travel-teal" />;
      case 'flight':
        return <Plane className="h-4 w-4 text-travel-teal" />;
      default:
        return <Calendar className="h-4 w-4 text-travel-teal" />;
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <main className="container mx-auto px-4 py-8">
          <div className="text-center">Loading bookings...</div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-6">My Bookings</h1>
        
        {bookings.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-lg shadow">
            <h2 className="text-xl font-medium text-gray-600 mb-4">You don't have any bookings yet</h2>
            <p className="text-gray-500 mb-6">Start planning your next adventure today!</p>
            <Button 
              onClick={() => navigate("/destinations")}
              className="bg-travel-teal text-white px-6 py-2 rounded-md hover:bg-opacity-90 transition-colors"
            >
              Browse Destinations
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {bookings.map((booking, index) => (
              <Card key={index} className="overflow-hidden hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle className="flex items-center gap-2">
                        {getBookingIcon(booking.type)}
                        {booking.itemName}
                      </CardTitle>
                      <CardDescription className="flex items-center gap-1">
                        <MapPin className="h-4 w-4" />
                        {booking.itemLocation}
                      </CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <p className="text-sm text-gray-500 mb-1">Booking ID</p>
                      <p className="font-medium">{booking.bookingId}</p>
                    </div>
                    
                    <div className="flex items-center gap-4 text-sm">
                      <div className="flex items-center gap-1">
                        <Calendar className="h-4 w-4 text-travel-teal" />
                        <span>{booking.type === 'flight' ? 'Departure:' : 'Start:'} {booking.startDate}</span>
                      </div>
                      {booking.type !== 'flight' && (
                        <div className="flex items-center gap-1">
                          <Calendar className="h-4 w-4 text-travel-teal" />
                          <span>End: {booking.endDate}</span>
                        </div>
                      )}
                    </div>
                    
                    <div>
                      <p className="text-sm text-gray-500 mb-1">Price</p>
                      <p className="font-bold text-travel-teal">{booking.price}</p>
                    </div>
                    
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-500">Status</span>
                      <span className="text-sm px-2 py-1 bg-green-100 text-green-800 rounded-full">
                        Confirmed
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

export default MyBookings;