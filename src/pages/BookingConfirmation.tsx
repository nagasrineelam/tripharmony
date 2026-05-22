
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CalendarDays, MapPin, Check, Calendar, User } from "lucide-react";
import { toast } from "sonner";

import Navbar from '@/components/Navbar';
import { Button } from "@/components/ui/button";

interface BookingDetails {
  bookingId: string;
  bookingDate: string;
  hotelName: string;
  hotelLocation: string;
  pricePerNight: string;
  fullName: string;
  email: string;
  phone: string;
  checkIn: string;
  checkOut: string;
  guests: string;
  specialRequests?: string;
}

const formatDate = (dateString: string) => {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
};

const BookingConfirmation = () => {
  const navigate = useNavigate();
  const [booking, setBooking] = useState<BookingDetails | null>(null);
  
  useEffect(() => {
    // Check if user is logged in
    const user = localStorage.getItem("user");
    if (!user) {
      toast.error("Please sign in to view your booking");
      navigate("/signin");
      return;
    }

    // Get booking details from localStorage
    const bookingDetails = localStorage.getItem("bookingDetails");
    if (bookingDetails) {
      setBooking(JSON.parse(bookingDetails));
    } else {
      toast.error("Booking information not found");
      navigate("/hotels");
    }
  }, [navigate]);

  const handleViewAllBookings = () => {
    navigate("/my-bookings");
  };

  const handleBookAnother = () => {
    navigate("/hotels");
  };

  if (!booking) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <main className="container mx-auto px-4 py-8">
          <div className="text-center">Loading booking details...</div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-3xl mx-auto bg-white rounded-lg shadow-md overflow-hidden">
          <div className="bg-travel-teal p-6 text-white">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="bg-white rounded-full p-2">
                  <Check className="h-6 w-6 text-travel-teal" />
                </div>
                <h1 className="text-2xl font-bold">Booking Confirmed!</h1>
              </div>
              <div className="text-right">
                <p className="text-sm opacity-80">Booking ID</p>
                <p className="font-bold">{booking.bookingId}</p>
              </div>
            </div>
          </div>
          
          <div className="p-6">
            <div className="border-b pb-6 mb-6">
              <h2 className="text-xl font-bold text-gray-900 mb-2">{booking.hotelName}</h2>
              <p className="text-gray-600 flex items-center gap-1">
                <MapPin className="h-4 w-4" />
                {booking.hotelLocation}
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div>
                <h3 className="text-lg font-semibold mb-3">Reservation Details</h3>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <CalendarDays className="h-5 w-5 text-travel-teal mt-0.5" />
                    <div>
                      <p className="font-medium">Check-in</p>
                      <p className="text-gray-600">{booking.checkIn}</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <Calendar className="h-5 w-5 text-travel-teal mt-0.5" />
                    <div>
                      <p className="font-medium">Check-out</p>
                      <p className="text-gray-600">{booking.checkOut}</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <User className="h-5 w-5 text-travel-teal mt-0.5" />
                    <div>
                      <p className="font-medium">Guests</p>
                      <p className="text-gray-600">{booking.guests} {parseInt(booking.guests) === 1 ? 'person' : 'people'}</p>
                    </div>
                  </li>
                </ul>
              </div>
              
              <div>
                <h3 className="text-lg font-semibold mb-3">Guest Information</h3>
                <ul className="space-y-3">
                  <li>
                    <p className="font-medium">Name</p>
                    <p className="text-gray-600">{booking.fullName}</p>
                  </li>
                  <li>
                    <p className="font-medium">Email</p>
                    <p className="text-gray-600">{booking.email}</p>
                  </li>
                  <li>
                    <p className="font-medium">Phone</p>
                    <p className="text-gray-600">{booking.phone}</p>
                  </li>
                </ul>
              </div>
            </div>
            
            <div className="bg-gray-50 p-4 rounded-lg mb-6">
              <div className="flex justify-between items-center">
                <div>
                  <p className="text-gray-600">Price per night</p>
                  <p className="font-bold text-travel-teal">{booking.pricePerNight}</p>
                </div>
                <div>
                  <p className="text-right text-gray-600">Booking date</p>
                  <p className="text-right font-medium">{formatDate(booking.bookingDate)}</p>
                </div>
              </div>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="outline" onClick={handleViewAllBookings}>
                View All Bookings
              </Button>
              <Button onClick={handleBookAnother}>
                Book Another Hotel
              </Button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default BookingConfirmation;
