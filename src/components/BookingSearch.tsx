
import React, { useState } from 'react';
import { Calendar, MapPin, Users, Search } from 'lucide-react';
import { useNavigate } from 'react-router-dom'; // Import useNavigate
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const BookingSearch = () => {
  const navigate = useNavigate(); // Initialize navigate

  const [selectedTab, setSelectedTab] = useState('hotels');
  
  return (
    <section id="hotels" className="py-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="section-title">Find Perfect Accommodations</h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Search and compare hotels, vacation rentals, and more to find the perfect place to stay for your next trip.
          </p>
        </div>
        
        <div className="max-w-4xl mx-auto bg-white rounded-xl shadow-lg p-6">
          <Tabs defaultValue="hotels" onValueChange={setSelectedTab}>
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="hotels">Hotels</TabsTrigger>
              <TabsTrigger value="rentals">Vacation Rentals</TabsTrigger>
            </TabsList>
            
            <div className="mt-6">
              <TabsContent value="hotels" className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="relative">
                    <MapPin className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                    <Input 
                      type="text" 
                      placeholder="Where are you going?" 
                      className="pl-10"
                    />
                  </div>
                  
                  <div className="relative">
                    <Calendar className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                    <Input 
                      type="text" 
                      placeholder="Check-in / Check-out" 
                      className="pl-10"
                    />
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="relative">
                    <Users className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                    <Input 
                      type="text" 
                      placeholder="2 Adults, 0 Children" 
                      className="pl-10"
                    />
                  </div>
                  
                  <Button className="h-full bg-travel-teal hover:bg-travel-teal/90" onClick={()=>navigate('/hotels')}>
                    <Search className="mr-2 h-4 w-4" /> Search Hotels
                  </Button>
                </div>
              </TabsContent>
              
              <TabsContent value="rentals" className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="relative">
                    <MapPin className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                    <Input 
                      type="text" 
                      placeholder="Destination or property" 
                      className="pl-10"
                    />
                  </div>
                  
                  <div className="relative">
                    <Calendar className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                    <Input 
                      type="text" 
                      placeholder="Check-in / Check-out" 
                      className="pl-10"
                    />
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="relative">
                    <Users className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                    <Input 
                      type="text" 
                      placeholder="2 Adults, 0 Children" 
                      className="pl-10"
                    />
                  </div>
                  
                  <Button className="h-full bg-travel-teal hover:bg-travel-teal/90">
                    <Search className="mr-2 h-4 w-4" /> Search Rentals
                  </Button>
                </div>
              </TabsContent>
            </div>
          </Tabs>
          
          {/* Featured hotel deals */}
          <div className="mt-8">
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-bold text-lg text-gray-800">
                {selectedTab === 'hotels' ? 'Popular Hotel Deals' : 'Top Rated Vacation Rentals'}
              </h3>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="booking-card">
                <h4 className="font-semibold text-gray-800">Luxury Resort</h4>
                <p className="text-gray-600 text-sm">Bali, Indonesia</p>
                <div className="flex justify-between items-center mt-2">
                  <span className="text-travel-teal font-bold">$120</span>
                  <span className="text-sm text-gray-500">per night</span>
                </div>
              </div>
              
              <div className="booking-card">
                <h4 className="font-semibold text-gray-800">Boutique Hotel</h4>
                <p className="text-gray-600 text-sm">Paris, France</p>
                <div className="flex justify-between items-center mt-2">
                  <span className="text-travel-teal font-bold">$210</span>
                  <span className="text-sm text-gray-500">per night</span>
                </div>
              </div>
              
              <div className="booking-card">
                <h4 className="font-semibold text-gray-800">Beachfront Villa</h4>
                <p className="text-gray-600 text-sm">Cancún, Mexico</p>
                <div className="flex justify-between items-center mt-2">
                  <span className="text-travel-teal font-bold">$185</span>
                  <span className="text-sm text-gray-500">per night</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BookingSearch;
