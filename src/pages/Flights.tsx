
import React, { useEffect } from 'react';
import Navbar from '@/components/Navbar';
import { Card, CardContent } from "@/components/ui/card";
import { Search, Plane } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';

const flightsData = [
  {
    id: 1,
    from: "New York (JFK)",
    to: "London (LHR)",
    airline: "British Airways",
    departure: "09:00 AM",
    arrival: "09:30 PM",
    price: "$549",
    duration: "7h 30m",
    stops: "Non-stop",
    availableSeats: 12
  },
  {
    id: 2,
    from: "Los Angeles (LAX)",
    to: "Tokyo (NRT)",
    airline: "Japan Airlines",
    departure: "11:30 AM",
    arrival: "04:45 PM",
    price: "$899",
    duration: "11h 15m",
    stops: "1 stop",
    availableSeats: 8
  },
  {
    id: 3,
    from: "Dubai (DXB)",
    to: "Singapore (SIN)",
    airline: "Emirates",
    departure: "02:15 AM",
    arrival: "02:45 PM",
    price: "$679",
    duration: "7h 30m",
    stops: "Non-stop",
    availableSeats: 15
  },
  {
    id: 4,
    from: "Paris (CDG)",
    to: "Miami (MIA)",
    airline: "Air France",
    departure: "10:45 AM",
    arrival: "02:30 PM",
    price: "$629",
    duration: "9h 45m",
    stops: "Non-stop",
    availableSeats: 6
  },
  {
    id: 5,
    from: "Sydney (SYD)",
    to: "Hong Kong (HKG)",
    airline: "Cathay Pacific",
    departure: "08:20 PM",
    arrival: "03:45 AM",
    price: "$759",
    duration: "9h 25m",
    stops: "Non-stop",
    availableSeats: 10
  },
  {
    id: 6,
    from: "Amsterdam (AMS)",
    to: "Barcelona (BCN)",
    airline: "KLM",
    departure: "07:30 AM",
    arrival: "09:45 AM",
    price: "$189",
    duration: "2h 15m",
    stops: "Non-stop",
    availableSeats: 20
  },
  {
    id: 7,
    from: "San Francisco (SFO)",
    to: "Seoul (ICN)",
    airline: "Korean Air",
    departure: "01:15 PM",
    arrival: "06:30 PM",
    price: "$829",
    duration: "13h 15m",
    stops: "1 stop",
    availableSeats: 9
  },
  {
    id: 8,
    from: "Mumbai (BOM)",
    to: "Bangkok (BKK)",
    airline: "Thai Airways",
    departure: "11:00 PM",
    arrival: "05:15 AM",
    price: "$439",
    duration: "4h 15m",
    stops: "Non-stop",
    availableSeats: 14
  },
  {
    id: 9,
    from: "Berlin (BER)",
    to: "Istanbul (IST)",
    airline: "Turkish Airlines",
    departure: "03:45 PM",
    arrival: "08:00 PM",
    price: "$299",
    duration: "3h 15m",
    stops: "Non-stop",
    availableSeats: 16
  },
  {
    id: 10,
    from: "Toronto (YYZ)",
    to: "Vancouver (YVR)",
    airline: "Air Canada",
    departure: "06:30 AM",
    arrival: "09:15 AM",
    price: "$349",
    duration: "5h 45m",
    stops: "Non-stop",
    availableSeats: 18
  }
];

const Flights = () => {
  const navigate = useNavigate();
  
  // Store flights data in localStorage when component mounts
  useEffect(() => {
    localStorage.setItem("flightsData", JSON.stringify(flightsData));
  }, []);
  
  const handleBook = (id: number) => {
    navigate(`/book-flight/${id}`);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Find Flights</h1>
          <div className="relative w-full max-w-xl">
            <Input 
              type="search" 
              placeholder="Search flights..." 
              className="pl-10"
            />
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
          </div>
        </div>

        <div className="space-y-4">
          {flightsData.map((flight) => (
            <Card key={flight.id} className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-5 gap-4 items-center">
                  <div>
                    <h3 className="font-medium text-lg mb-1">{flight.airline}</h3>
                    <span className="text-sm text-gray-500">{flight.stops}</span>
                  </div>
                  
                  <div className="text-center">
                    <div className="font-medium">{flight.departure}</div>
                    <div className="text-sm text-gray-500">{flight.from}</div>
                  </div>
                  
                  <div className="text-center flex flex-col items-center">
                    <Plane className="h-4 w-4 text-travel-teal mb-1" />
                    <div className="text-sm text-gray-500">{flight.duration}</div>
                  </div>
                  
                  <div className="text-center">
                    <div className="font-medium">{flight.arrival}</div>
                    <div className="text-sm text-gray-500">{flight.to}</div>
                  </div>
                  
                  <div className="flex items-center justify-between md:justify-end gap-4">
                    <div>
                      <div className="text-xl font-bold text-travel-teal">{flight.price}</div>
                      <div className="text-sm text-gray-500">{flight.availableSeats} seats left</div>
                    </div>
                    <Button onClick={() => handleBook(flight.id)}>Book Now</Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </main>
    </div>
  );
};

export default Flights;