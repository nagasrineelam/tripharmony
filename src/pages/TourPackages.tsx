
import React, { useEffect } from 'react';
import Navbar from '@/components/Navbar';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Calendar, Users, Clock, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from "@/components/ui/badge";
import { useNavigate } from 'react-router-dom';

const packagesData = [
  {
    id: 1,
    title: "European Discovery",
    price: "$2,499",
    duration: "12 days",
    location: "France, Italy, Switzerland",
    description: "Experience the best of Europe's iconic cities",
    includes: ["Hotels", "Guided tours", "Some meals", "Transport"],
    groupSize: "8-16 people",
    rating: 4.9,
    image: "/europetrip.jpg",
    discount: "15% off",
    isPopular: true
  },
  {
    id: 2,
    title: "Tropical Paradise",
    price: "$1,899",
    duration: "8 days",
    location: "Maldives",
    description: "Luxury beach vacation in the Maldives",
    includes: ["Resort stay", "Water activities", "All meals", "Transfers"],
    groupSize: "2-8 people",
    rating: 4.8,
    image: "/maldives.jpg",
    discount: null,
    isPopular: true
  },
  {
    id: 3,
    title: "African Safari",
    price: "$3,299",
    duration: "10 days",
    location: "Tanzania & Kenya",
    description: "Wildlife safari in East Africa",
    includes: ["Lodges", "Game drives", "Meals", "Guide"],
    groupSize: "6-12 people",
    rating: 4.9,
    image: "/safari.jpg",
    discount: "10% off",
    isPopular: true
  },
  {
    id: 4,
    title: "Japanese Culture Tour",
    price: "$2,799",
    duration: "9 days",
    location: "Japan",
    description: "Explore traditional and modern Japan",
    includes: ["Hotels", "Rail pass", "Tea ceremony", "Guide"],
    groupSize: "6-14 people",
    rating: 4.7,
    image: "/japan.jpg",
    discount: null,
    isPopular: false
  },
  {
    id: 5,
    title: "South American Adventure",
    price: "$2,999",
    duration: "14 days",
    location: "Peru & Bolivia",
    description: "Discover ancient ruins and natural wonders",
    includes: ["Hotels", "Tours", "Some meals", "Transport"],
    groupSize: "8-15 people",
    rating: 4.8,
    image: "/peru.jpg",
    discount: "12% off",
    isPopular: false
  },
  {
    id: 6,
    title: "Greek Island Hopping",
    price: "$1,999",
    duration: "10 days",
    location: "Greece",
    description: "Island adventure in the Mediterranean",
    includes: ["Hotels", "Ferries", "Some meals", "Guide"],
    groupSize: "6-12 people",
    rating: 4.6,
    image: "/greekislands.jpg",
    discount: null,
    isPopular: true
  },
  {
    id: 7,
    title: "Vietnam Explorer",
    price: "$1,699",
    duration: "11 days",
    location: "Vietnam",
    description: "From Hanoi to Ho Chi Minh City",
    includes: ["Hotels", "Tours", "Some meals", "Transport"],
    groupSize: "8-14 people",
    rating: 4.7,
    image: "/vietnam.jpg",
    discount: "8% off",
    isPopular: false
  },
  {
    id: 8,
    title: "Morocco Desert Adventure",
    price: "$1,899",
    duration: "8 days",
    location: "Morocco",
    description: "Sahara desert and ancient medinas",
    includes: ["Hotels", "Camping", "Most meals", "Transport"],
    groupSize: "6-12 people",
    rating: 4.8,
    image: "/morocco.jpg",
    discount: null,
    isPopular: false
  },
  {
    id: 9,
    title: "New Zealand Explorer",
    price: "$3,499",
    duration: "15 days",
    location: "New Zealand",
    description: "Adventure through North and South Islands",
    includes: ["Hotels", "Activities", "Some meals", "Transport"],
    groupSize: "8-16 people",
    rating: 4.9,
    image: "/newzealand.jpg",
    discount: "15% off",
    isPopular: true
  },
  {
    id: 10,
    title: "Iceland Northern Lights",
    price: "$2,699",
    duration: "7 days",
    location: "Iceland",
    description: "Chase the Aurora Borealis",
    includes: ["Hotels", "Tours", "Most meals", "Transport"],
    groupSize: "6-12 people",
    rating: 4.8,
    image: "/iceland.jpg",
    discount: null,
    isPopular: true
  }
];

const TourPackages = () => {
  const navigate = useNavigate();

  // Store packages data in localStorage when component mounts
  useEffect(() => {
    localStorage.setItem("packagesData", JSON.stringify(packagesData));
  }, []);

  const handleBook = (id: number) => {
    navigate(`/book-package/${id}`);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Tour Packages</h1>
          <p className="text-gray-600">Curated experiences for unforgettable journeys</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {packagesData.map((pkg) => (
            <Card key={pkg.id} className="hover:shadow-lg transition-shadow">
              <div className="relative">
                <img
                  src={pkg.image}
                  alt={pkg.title}
                  className="w-full h-56 object-cover"
                />
                {pkg.isPopular && (
                  <Badge className="absolute top-4 left-4 bg-travel-orange border-none">
                    Popular
                  </Badge>
                )}
                {pkg.discount && (
                  <Badge className="absolute top-4 right-4 bg-green-600 border-none">
                    {pkg.discount}
                  </Badge>
                )}
              </div>
              <CardHeader>
                <div className="flex justify-between items-start">
                  <div>
                    <CardTitle className="text-xl">{pkg.title}</CardTitle>
                    <CardDescription className="flex items-center gap-1">
                      <MapPin className="h-4 w-4" />
                      {pkg.location}
                    </CardDescription>
                  </div>
                  <div className="text-xl font-bold text-travel-teal">{pkg.price}</div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mb-4">{pkg.description}</p>
                <div className="grid grid-cols-2 gap-2 mb-4">
                  <div className="flex items-center text-gray-600">
                    <Clock className="h-4 w-4 mr-2" />
                    <span>{pkg.duration}</span>
                  </div>
                  <div className="flex items-center text-gray-600">
                    <Users className="h-4 w-4 mr-2" />
                    <span>{pkg.groupSize}</span>
                  </div>
                </div>
                <div className="space-y-4">
                  <div>
                    <h4 className="font-medium mb-2">Includes:</h4>
                    <div className="flex flex-wrap gap-2">
                      {pkg.includes.map((item, index) => (
                        <span
                          key={index}
                          className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                  <Button 
                    className="w-full"
                    onClick={() => handleBook(pkg.id)}
                  >
                    Book Now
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

export default TourPackages;