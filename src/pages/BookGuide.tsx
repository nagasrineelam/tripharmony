
import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { toast } from "sonner";
import Navbar from '@/components/Navbar';
import GenericBookingForm from '@/components/GenericBookingForm';

const BookGuide = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const [guide, setGuide] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);
  
  useEffect(() => {
    const user = localStorage.getItem("user");
    if (!user) {
      toast.error("Please sign in to book a guide");
      navigate("/signin", { state: { returnTo: `/book-guide/${id}` } });
      return;
    }
    
    // In a real app, this would be an API call
    const guidesData = JSON.parse(localStorage.getItem("guidesData") || "[]");
    const found = guidesData.find((g: any) => g.id === parseInt(id || "0"));
    
    if (found) {
      setGuide(found);
    } else {
      toast.error("Guide not found");
      navigate("/guides");
    }
    
    setIsLoading(false);
  }, [id, navigate]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <main className="container mx-auto px-4 py-8">
          <div className="text-center">Loading...</div>
        </main>
      </div>
    );
  }

  if (!guide) return null;

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <main className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-4">Book Your Guide</h1>
            <div className="aspect-video relative overflow-hidden rounded-lg mb-6">
              <img
                src={guide.image}
                alt={guide.title}
                className="object-cover w-full h-full"
              />
            </div>
            
            <div className="bg-white rounded-lg shadow-md p-6 mb-6">
              <h2 className="text-xl font-bold mb-4">{guide.title}</h2>
              <p className="text-gray-600 mb-4">{guide.description}</p>
              <p className="text-sm text-gray-500">By {guide.author}</p>
              <p className="text-sm text-gray-500">{guide.readTime}</p>
            </div>
          </div>
          
          <div>
            <GenericBookingForm 
              itemName={guide.title}
              itemLocation={guide.location}
              price="$299"
              type="guide"
            />
          </div>
        </div>
      </main>
    </div>
  );
};

export default BookGuide;