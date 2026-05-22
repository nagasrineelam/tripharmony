
import React from 'react';
import { Calendar, Users, Clock, Tag } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const packages = [
  {
    id: 1,
    image: 'https://images.unsplash.com/photo-1426604966848-d7adac402bff?auto=format&fit=crop&w=600&h=400',
    title: 'Island Hopping in Greece',
    duration: '8 days',
    groupSize: '4-12 people',
    price: '$1,299',
    discount: '15% off',
    rating: 4.9,
    isPopular: true
  },
  {
    id: 2,
    image: 'https://images.unsplash.com/photo-1482938289607-e9573fc25ebb?auto=format&fit=crop&w=600&h=400',
    title: 'Cultural Tour of Japan',
    duration: '10 days',
    groupSize: '6-15 people',
    price: '$2,199',
    discount: null,
    rating: 4.8,
    isPopular: false
  },
  {
    id: 3,
    image: 'https://images.unsplash.com/photo-1433086966358-54859d0ed716?auto=format&fit=crop&w=600&h=400',
    title: 'Tropical Adventure in Bali',
    duration: '7 days',
    groupSize: '2-8 people',
    price: '$999',
    discount: '10% off',
    rating: 4.7,
    isPopular: true
  }
];

const TourPackages = () => {
  return (
    <section id="packages" className="py-16 bg-travel-teal/5">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="section-title">Popular Tour Packages</h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            All-inclusive packages with expert guides, comfortable accommodations, and unforgettable experiences.
          </p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {packages.map((pkg) => (
            <div key={pkg.id} className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-all">
              <div className="relative">
                <img
                  src={pkg.image}
                  alt={pkg.title}
                  className="w-full h-56 object-cover"
                />
                {pkg.isPopular && (
                  <Badge className="absolute top-4 left-4 bg-travel-orange border-none">Popular</Badge>
                )}
                {pkg.discount && (
                  <Badge className="absolute top-4 right-4 bg-green-600 border-none">{pkg.discount}</Badge>
                )}
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold mb-3 text-gray-800">{pkg.title}</h3>
                
                <div className="flex flex-wrap gap-y-2">
                  <div className="w-1/2 flex items-center text-gray-600">
                    <Clock className="h-4 w-4 mr-2 text-travel-teal" />
                    <span>{pkg.duration}</span>
                  </div>
                  <div className="w-1/2 flex items-center text-gray-600">
                    <Users className="h-4 w-4 mr-2 text-travel-teal" />
                    <span>{pkg.groupSize}</span>
                  </div>
                </div>
                
                <div className="flex items-center justify-between mt-6">
                  <div className="flex items-center">
                    <span className="text-2xl font-bold text-travel-teal">{pkg.price}</span>
                    <span className="text-sm text-gray-500 ml-1">per person</span>
                  </div>
                  <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <svg 
                        key={i}
                        className={`w-4 h-4 ${i < Math.floor(pkg.rating) ? 'text-travel-yellow' : 'text-gray-300'}`} 
                        fill="currentColor" 
                        viewBox="0 0 20 20"
                      >
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                    <span className="ml-1 text-sm text-gray-600">{pkg.rating}</span>
                  </div>
                </div>
                
                <div className="mt-6">
                  <Button className="w-full bg-travel-teal hover:bg-travel-teal/90">View Details</Button>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-12 text-center">
          <Button variant="outline" className="border-travel-teal text-travel-teal hover:bg-travel-teal hover:text-white">
            View All Packages
          </Button>
        </div>
      </div>
    </section>
  );
};

export default TourPackages;
