
import React from 'react';
import { MapPin } from 'lucide-react';

interface DestinationCardProps {
  image: string;
  title: string;
  location: string;
  rating: number;
  price?: string;
}

const DestinationCard = ({ image, title, location, rating, price }: DestinationCardProps) => {
  return (
    <div className="destination-card">
      <img src={image} alt={title} className="w-full h-60 object-cover" />
      <div className="content p-4">
        <h3 className="text-lg font-bold text-white">{title}</h3>
        <div className="flex items-center mt-1">
          <MapPin className="h-4 w-4 text-travel-orange mr-1" />
          <span className="text-sm text-white/90">{location}</span>
        </div>
        <div className="flex justify-between items-center mt-2">
          <div className="flex items-center">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <svg
                  key={i}
                  className={`w-4 h-4 ${i < Math.floor(rating) ? 'text-travel-yellow' : 'text-gray-400'}`}
                  fill="currentColor"
                  viewBox="0 0 20 20"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
            </div>
            <span className="ml-1 text-sm text-white">{rating.toFixed(1)}</span>
          </div>
          {price && <span className="text-sm font-medium text-white">{price}</span>}
        </div>
      </div>
    </div>
  );
};

export default DestinationCard;
