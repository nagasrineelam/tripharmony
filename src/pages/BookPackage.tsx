
import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { toast } from "sonner";
import Navbar from '@/components/Navbar';
import GenericBookingForm from '@/components/GenericBookingForm';

const BookPackage = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const [tourPackage, setTourPackage] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);
  
  useEffect(() => {
    const user = localStorage.getItem("user");
    if (!user) {
      toast.error("Please sign in to book a package");
      navigate("/signin", { state: { returnTo: `/book-package/${id}` } });
      return;
    }
    
    // In a real app, this would be an API call
    const packagesData = JSON.parse(localStorage.getItem("packagesData") || "[]");
    const found = packagesData.find((p: any) => p.id === parseInt(id || "0"));
    
    if (found) {
      setTourPackage(found);
    } else {
      toast.error("Package not found");
      navigate("/packages");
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

  if (!tourPackage) return null;

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <main className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-4">Book Your Package</h1>
            <div className="aspect-video relative overflow-hidden rounded-lg mb-6">
              <img
                src={tourPackage.image}
                alt={tourPackage.title}
                className="object-cover w-full h-full"
              />
            </div>
            
            <div className="bg-white rounded-lg shadow-md p-6 mb-6">
              <h2 className="text-xl font-bold mb-4">{tourPackage.title}</h2>
              <p className="text-gray-600 mb-4">{tourPackage.description}</p>
              
              <h3 className="text-lg font-semibold mb-2">Includes:</h3>
              <div className="flex flex-wrap gap-2 mb-4">
                {tourPackage.includes.map((item: string, index: number) => (
                  <span
                    key={index}
                    className="px-3 py-1 bg-gray-100 text-gray-600 rounded-full text-sm"
                  >
                    {item}
                  </span>
                ))}
              </div>
              
              <div className="text-sm text-gray-500">
                <p>Duration: {tourPackage.duration}</p>
                <p>Group Size: {tourPackage.groupSize}</p>
              </div>
            </div>
          </div>
          
          <div>
            <GenericBookingForm 
              itemName={tourPackage.title}
              itemLocation={tourPackage.location}
              price={tourPackage.price}
              type="package"
            />
          </div>
        </div>
      </main>
    </div>
  );
};

export default BookPackage;