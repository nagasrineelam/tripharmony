
import React, { useEffect } from 'react';
import Navbar from '@/components/Navbar';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Book, MapPin, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';

const guidesData = [
  {
    id: 1,
    title: "Ultimate Guide to Paris",
    author: "Emma Wilson",
    description: "A complete guide to exploring the City of Light",
    location: "Paris, France",
    category: "City Guides",
    readTime: "15 min read",
    image: "/paris.jpg"
  },
  {
    id: 2,
    title: "Backpacking Southeast Asia",
    author: "Mike Chen",
    description: "Essential tips for backpacking through Southeast Asia",
    location: "Southeast Asia",
    category: "Adventure Travel",
    readTime: "20 min read",
    image: "/southasia.jpg"
  },
  {
    id: 3,
    title: "African Safari Guide",
    author: "Sarah Johnson",
    description: "Planning the perfect African safari adventure",
    location: "Africa",
    category: "Wildlife",
    readTime: "18 min read",
    image: "/africa.jpg"
  },
  {
    id: 4,
    title: "Hidden Gems of Italy",
    author: "Marco Rossi",
    description: "Discover Italy's lesser-known treasures",
    location: "Italy",
    category: "Off the Beaten Path",
    readTime: "12 min read",
    image: "/italy.jpg"
  },
  {
    id: 5,
    title: "New Zealand Adventure Guide",
    author: "Tom Baker",
    description: "Ultimate guide to exploring New Zealand",
    location: "New Zealand",
    category: "Adventure Travel",
    readTime: "25 min read",
    image: "/newzealand.jpg"
  },
  {
    id: 6,
    title: "Tokyo Food Guide",
    author: "Yuki Tanaka",
    description: "Best food experiences in Tokyo",
    location: "Tokyo, Japan",
    category: "Food & Culture",
    readTime: "16 min read",
    image: "/tokyo.jpg"
  },
  {
    id: 7,
    title: "Greek Islands Hopping",
    author: "Alex Papadopoulos",
    description: "Island hopping guide in the Greek archipelago",
    location: "Greece",
    category: "Island Life",
    readTime: "14 min read",
    image: "/greekislands.jpg"
  },
  {
    id: 8,
    title: "Hiking the Inca Trail",
    author: "Carlos Mendoza",
    description: "Complete guide to hiking the Inca Trail",
    location: "Peru",
    category: "Hiking",
    readTime: "22 min read",
    image: "/IncaTrail.jpg"
  },
  {
    id: 9,
    title: "Northern Lights Chase",
    author: "Erik Larsson",
    description: "How to see the Aurora Borealis",
    location: "Scandinavia",
    category: "Nature",
    readTime: "13 min read",
    image: "/northlights.jpg"
  },
  {
    id: 10,
    title: "Australian Road Trip",
    author: "James Cooper",
    description: "Ultimate Australian road trip guide",
    location: "Australia",
    category: "Road Trips",
    readTime: "19 min read",
    image: "/australia.jpg"
  }
];

const TravelGuides = () => {
  const navigate = useNavigate();

  // Store guides data in localStorage when component mounts
  useEffect(() => {
    localStorage.setItem("guidesData", JSON.stringify(guidesData));
  }, []);

  const handleBook = (id: number) => {
    navigate(`/book-guide/${id}`);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Travel Guides</h1>
          <p className="text-gray-600">Expert advice for your next adventure</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {guidesData.map((guide) => (
            <Card key={guide.id} className="hover:shadow-lg transition-shadow">
              <div className="relative h-48 overflow-hidden">
                <img
                  src={guide.image}
                  alt={guide.title}
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                />
              </div>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="text-xl">{guide.title}</CardTitle>
                    <CardDescription className="flex items-center gap-2">
                      <MapPin className="h-4 w-4" />
                      {guide.location}
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mb-4">{guide.description}</p>
                <div className="flex justify-between items-center text-sm text-gray-500 mb-4">
                  <span>{guide.category}</span>
                  <span className="flex items-center gap-1">
                    <Clock className="h-4 w-4" />
                    {guide.readTime}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-500">By {guide.author}</span>
                  <Button 
                    variant="outline" 
                    className="flex items-center gap-2"
                    onClick={() => handleBook(guide.id)}
                  >
                    <Book className="h-4 w-4" />
                    Book Guide
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </main>
    </div>
  );
};

export default TravelGuides;