
import React from 'react';
import { Book, MapPin, Clock } from 'lucide-react';
import { Button } from "@/components/ui/button";

const guides = [
  {
    id: 1,
    image: 'https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=600&h=400',
    title: 'Ultimate Guide to Mediterranean Beaches',
    location: 'Mediterranean',
    readTime: '8 min read',
    excerpt: 'Discover the best beaches along the Mediterranean coast, from hidden coves to famous shores.'
  },
  {
    id: 2,
    image: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=600&h=400',
    title: 'Hiking the Alps: Routes for Every Level',
    location: 'Swiss Alps',
    readTime: '10 min read',
    excerpt: 'From beginner trails to challenging peaks, find the perfect Alpine hike for your adventure level.'
  },
  {
    id: 3,
    image: 'https://images.unsplash.com/photo-1433086966358-54859d0ed716?auto=format&fit=crop&w=600&h=400',
    title: 'Tokyo on a Budget: Local Tips & Tricks',
    location: 'Tokyo, Japan',
    readTime: '12 min read',
    excerpt: 'Experience the wonders of Tokyo without breaking the bank with these insider tips from locals.'
  }
];

const TravelGuides = () => {
  return (
    <section id="guides" className="py-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="section-title">Expert Travel Guides</h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Curated guides written by travel experts to help you plan the perfect trip with insider tips and local recommendations.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {guides.map((guide) => (
            <div key={guide.id} className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow">
              <div className="relative h-48 overflow-hidden">
                <img
                  src={guide.image}
                  alt={guide.title}
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                />
              </div>
              <div className="p-6">
                <div className="flex items-center text-sm text-gray-500 mb-3">
                  <MapPin className="h-4 w-4 mr-1 text-travel-teal" />
                  <span>{guide.location}</span>
                  <span className="mx-2">•</span>
                  <Clock className="h-4 w-4 mr-1 text-travel-teal" />
                  <span>{guide.readTime}</span>
                </div>
                <h3 className="text-xl font-bold mb-3 text-gray-800">{guide.title}</h3>
                <p className="text-gray-600 mb-4">{guide.excerpt}</p>
                <Button variant="outline" className="w-full flex items-center justify-center gap-2 border-travel-teal text-travel-teal hover:bg-travel-teal hover:text-white">
                  <Book className="h-4 w-4" />
                  <span>Read Guide</span>
                </Button>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-12 text-center">
          <Button className="btn-primary">Browse All Travel Guides</Button>
        </div>
      </div>
    </section>
  );
};

export default TravelGuides;
