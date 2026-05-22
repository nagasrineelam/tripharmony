
import React from 'react';
import { Plane, Calendar, Users, ArrowRight, RefreshCw, Search } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const FlightSearch = () => {
  return (
    <section id="flights" className="py-16 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="section-title">Find the Perfect Flight</h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Compare prices from hundreds of airlines and travel agencies to find the best deals.
          </p>
        </div>
        
        <div className="max-w-4xl mx-auto bg-white rounded-xl shadow-lg p-6">
          <Tabs defaultValue="roundtrip">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="roundtrip">Round Trip</TabsTrigger>
              <TabsTrigger value="oneway">One Way</TabsTrigger>
              <TabsTrigger value="multicity">Multi-City</TabsTrigger>
            </TabsList>
            
            <TabsContent value="roundtrip" className="space-y-4 pt-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="relative">
                  <Plane className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                  <Input 
                    type="text" 
                    placeholder="From (City or Airport)" 
                    className="pl-10"
                  />
                </div>
                
                <div className="relative">
                  <Plane className="absolute left-3 top-3 h-5 w-5 text-gray-400 transform rotate-90" />
                  <Input 
                    type="text" 
                    placeholder="To (City or Airport)" 
                    className="pl-10"
                  />
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="relative">
                  <Calendar className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                  <Input 
                    type="text" 
                    placeholder="Departure Date" 
                    className="pl-10"
                  />
                </div>
                
                <div className="relative">
                  <Calendar className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                  <Input 
                    type="text" 
                    placeholder="Return Date" 
                    className="pl-10"
                  />
                </div>
                
                <div className="relative">
                  <Users className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                  <Input 
                    type="text" 
                    placeholder="Passengers" 
                    className="pl-10"
                  />
                </div>
              </div>
              
              <Button className="w-full bg-travel-orange hover:bg-travel-orange/90">
                <Search className="mr-2 h-4 w-4" /> Search Flights
              </Button>
            </TabsContent>
            
            <TabsContent value="oneway" className="pt-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="relative">
                  <Plane className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                  <Input 
                    type="text" 
                    placeholder="From (City or Airport)" 
                    className="pl-10"
                  />
                </div>
                
                <div className="relative">
                  <Plane className="absolute left-3 top-3 h-5 w-5 text-gray-400 transform rotate-90" />
                  <Input 
                    type="text" 
                    placeholder="To (City or Airport)" 
                    className="pl-10"
                  />
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                <div className="relative">
                  <Calendar className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                  <Input 
                    type="text" 
                    placeholder="Departure Date" 
                    className="pl-10"
                  />
                </div>
                
                <div className="relative">
                  <Users className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                  <Input 
                    type="text" 
                    placeholder="Passengers" 
                    className="pl-10"
                  />
                </div>
              </div>
              
              <Button className="w-full mt-4 bg-travel-orange hover:bg-travel-orange/90">
                <Search className="mr-2 h-4 w-4" /> Search Flights
              </Button>
            </TabsContent>
            
            <TabsContent value="multicity" className="space-y-4 pt-6">
              {/* Route 1 */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="relative md:col-span-1">
                  <Plane className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                  <Input 
                    type="text" 
                    placeholder="From" 
                    className="pl-10"
                  />
                </div>
                
                <div className="relative md:col-span-1">
                  <Plane className="absolute left-3 top-3 h-5 w-5 text-gray-400 transform rotate-90" />
                  <Input 
                    type="text" 
                    placeholder="To" 
                    className="pl-10"
                  />
                </div>
                
                <div className="relative md:col-span-1">
                  <Calendar className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                  <Input 
                    type="text" 
                    placeholder="Date" 
                    className="pl-10"
                  />
                </div>
              </div>
              
              {/* Route 2 */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="relative md:col-span-1">
                  <Plane className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                  <Input 
                    type="text" 
                    placeholder="From" 
                    className="pl-10"
                  />
                </div>
                
                <div className="relative md:col-span-1">
                  <Plane className="absolute left-3 top-3 h-5 w-5 text-gray-400 transform rotate-90" />
                  <Input 
                    type="text" 
                    placeholder="To" 
                    className="pl-10"
                  />
                </div>
                
                <div className="relative md:col-span-1">
                  <Calendar className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                  <Input 
                    type="text" 
                    placeholder="Date" 
                    className="pl-10"
                  />
                </div>
              </div>
              
              <div className="flex justify-between items-center">
                <Button variant="outline" size="sm" className="flex items-center gap-1 text-travel-teal border-travel-teal">
                  <RefreshCw className="h-3 w-3" /> Add Another Flight
                </Button>
                
                <div className="relative">
                  <Users className="absolute left-3 top-2 h-4 w-4 text-gray-400" />
                  <Input 
                    type="text" 
                    placeholder="Passengers" 
                    className="pl-10 h-9 w-40"
                  />
                </div>
              </div>
              
              <Button className="w-full bg-travel-orange hover:bg-travel-orange/90">
                <Search className="mr-2 h-4 w-4" /> Search Flights
              </Button>
            </TabsContent>
          </Tabs>
          
          {/* Recent flight deals */}
          <div className="mt-8">
            <h3 className="font-bold text-lg text-gray-800 mb-4">Popular Flight Deals</h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="booking-card">
                <div className="flex justify-between items-center">
                  <div>
                    <span className="font-semibold text-gray-800">NYC</span>
                  </div>
                  <ArrowRight className="h-4 w-4 text-gray-400" />
                  <div>
                    <span className="font-semibold text-gray-800">LAX</span>
                  </div>
                </div>
                <div className="text-sm text-gray-500 mt-1">Nov 15 - Nov 22</div>
                <div className="mt-2">
                  <span className="text-travel-orange font-bold">$249</span>
                  <span className="text-sm text-gray-500 ml-1">roundtrip</span>
                </div>
              </div>
              
              <div className="booking-card">
                <div className="flex justify-between items-center">
                  <div>
                    <span className="font-semibold text-gray-800">LHR</span>
                  </div>
                  <ArrowRight className="h-4 w-4 text-gray-400" />
                  <div>
                    <span className="font-semibold text-gray-800">CDG</span>
                  </div>
                </div>
                <div className="text-sm text-gray-500 mt-1">Dec 10 - Dec 17</div>
                <div className="mt-2">
                  <span className="text-travel-orange font-bold">$189</span>
                  <span className="text-sm text-gray-500 ml-1">roundtrip</span>
                </div>
              </div>
              
              <div className="booking-card">
                <div className="flex justify-between items-center">
                  <div>
                    <span className="font-semibold text-gray-800">SIN</span>
                  </div>
                  <ArrowRight className="h-4 w-4 text-gray-400" />
                  <div>
                    <span className="font-semibold text-gray-800">HND</span>
                  </div>
                </div>
                <div className="text-sm text-gray-500 mt-1">Jan 5 - Jan 15</div>
                <div className="mt-2">
                  <span className="text-travel-orange font-bold">$425</span>
                  <span className="text-sm text-gray-500 ml-1">roundtrip</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FlightSearch;
