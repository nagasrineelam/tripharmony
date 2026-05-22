
import React from 'react';
import { Globe, Facebook, Instagram, Twitter, Youtube, Mail, Phone, MapPin } from 'lucide-react';
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

const Footer = () => {
  return (
    <footer className="bg-travel-darkBlue text-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* About */}
          <div>
            <div className="flex items-center mb-4">
              <Globe className="h-8 w-8 text-travel-teal mr-2" />
              <span className="font-display font-bold text-2xl">TripHarmony</span>
            </div>
            <p className="text-gray-300 mb-4">
              Discover the world with TripHarmony. We provide curated travel experiences, expert guides, and the best deals on flights and accommodations.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-300 hover:text-travel-teal">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-300 hover:text-travel-teal">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-300 hover:text-travel-teal">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-300 hover:text-travel-teal">
                <Youtube className="h-5 w-5" />
              </a>
            </div>
          </div>
          
          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-300 hover:text-travel-teal">About Us</a></li>
              <li><a href="#" className="text-gray-300 hover:text-travel-teal">Destinations</a></li>
              <li><a href="#" className="text-gray-300 hover:text-travel-teal">Tour Packages</a></li>
              <li><a href="#" className="text-gray-300 hover:text-travel-teal">Travel Guides</a></li>
              <li><a href="#" className="text-gray-300 hover:text-travel-teal">Book Flights</a></li>
              <li><a href="#" className="text-gray-300 hover:text-travel-teal">Book Hotels</a></li>
              <li><a href="#" className="text-gray-300 hover:text-travel-teal">Local Experiences</a></li>
            </ul>
          </div>
          
          {/* Contact */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact Info</h3>
            <ul className="space-y-3">
              <li className="flex items-start">
                <MapPin className="h-5 w-5 text-travel-teal mr-3 mt-1" />
                <span className="text-gray-300">123 Travel Street, TourCity, TC 12345</span>
              </li>
              <li className="flex items-center">
                <Phone className="h-5 w-5 text-travel-teal mr-3" />
                <span className="text-gray-300">+1 (555) 123-4567</span>
              </li>
              <li className="flex items-center">
                <Mail className="h-5 w-5 text-travel-teal mr-3" />
                <span className="text-gray-300">info@tripharmony.com</span>
              </li>
            </ul>
          </div>
          
          {/* Newsletter */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Subscribe to Our Newsletter</h3>
            <p className="text-gray-300 mb-4">
              Stay updated with our latest offers, travel tips, and destination guides.
            </p>
            <div className="flex">
              <Input 
                type="email" 
                placeholder="Your Email" 
                className="bg-travel-darkBlue/60 border-travel-teal/50 text-white focus:border-travel-teal"
              />
              <Button className="ml-2 bg-travel-teal hover:bg-travel-teal/90">
                Subscribe
              </Button>
            </div>
          </div>
        </div>
        
        <div className="border-t border-gray-700 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm">
            &copy; {new Date().getFullYear()} TripHarmony. All rights reserved.
          </p>
          <div className="mt-4 md:mt-0 flex space-x-6">
            <a href="#" className="text-gray-400 hover:text-travel-teal text-sm">Privacy Policy</a>
            <a href="#" className="text-gray-400 hover:text-travel-teal text-sm">Terms of Service</a>
            <a href="#" className="text-gray-400 hover:text-travel-teal text-sm">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
