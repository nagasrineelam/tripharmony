
import React from 'react';
import { Clock, Star, Map } from 'lucide-react';
import { Button } from "@/components/ui/button";

const experiences = [
  {
    id: 1,
    image: 'https://images.unsplash.com/photo-1426604966848-d7adac402bff?auto=format&fit=crop&w=600&h=400',
    title: 'Street Food Tour in Bangkok',
    duration: '4 hours',
    rating: 4.9,
    reviews: 142,
    price: '$45',
    host: 'Local Expert: Sarah'
  },
  {
    id: 2,
    image: 'https://images.unsplash.com/photo-1482938289607-e9573fc25ebb?auto=format&fit=crop&w=600&h=400',
    title: 'Tuscan Vineyard Wine Tasting',
    duration: '6 hours',
    rating: 4.8,
    reviews: 89,
    price: '$79',
    host: 'Local Expert: Marco'
  },
  {
    id: 3,
    image: 'https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=600&h=400',
    title: 'Kyoto Traditional Tea Ceremony',
    duration: '2 hours',
    rating: 5.0,
    reviews: 56,
    price: '$60',
    host: 'Local Expert: Yuki'
  },
  {
    id: 4,
    image: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=600&h=400',
    title: 'Hiking Tour of Santorini',
    duration: '5 hours',
    rating: 4.7,
    reviews: 103,
    price: '$55',
    host: 'Local Expert: Nikos'
  }
];

const LocalExperiences = () => {
  return (
    <section className="py-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="section-title">Authentic Local Experiences</h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Connect with local guides for unique, immersive experiences that go beyond typical tourist attractions.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {experiences.map((exp) => (
            <div key={exp.id} className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow">
              <div className="relative">
                <img 
                  src={exp.image} 
                  alt={exp.title} 
                  className="w-full h-48 object-cover"
                />
                <div className="absolute top-3 right-3 bg-white rounded-full py-1 px-3 flex items-center shadow-md">
                  <Star className="h-4 w-4 text-travel-yellow mr-1" />
                  <span className="font-medium text-sm">{exp.rating}</span>
                </div>
              </div>
              
              <div className="p-4">
                <div className="flex items-center text-sm text-gray-500 mb-2">
                  <Clock className="h-4 w-4 mr-1" />
                  <span>{exp.duration}</span>
                  <span className="mx-2">•</span>
                  <span>{exp.reviews} reviews</span>
                </div>
                
                <h3 className="text-lg font-bold mb-2 text-gray-800">{exp.title}</h3>
                <p className="text-sm text-gray-600 mb-3">{exp.host}</p>
                
                <div className="flex justify-between items-center">
                  <span className="text-travel-teal font-bold text-lg">{exp.price}</span>
                  <span className="text-sm text-gray-500">per person</span>
                </div>
                
                <Button className="w-full mt-4 bg-travel-teal hover:bg-travel-teal/90">
                  Book Experience
                </Button>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-12 text-center">
          <Button className="bg-travel-orange hover:bg-travel-orange/90 text-white">
            Browse All Experiences
          </Button>
        </div>
      </div>
    </section>
  );
};

export default LocalExperiences;
