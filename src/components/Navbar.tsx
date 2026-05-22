
import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { MenuIcon, X, Search, Globe, User, LogOut } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { toast } from 'sonner';

interface UserData {
  email: string;
  fullName?: string;
  isLoggedIn: boolean;
  role: string;
}

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [user, setUser] = useState<UserData | null>(null);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    // Check if user is logged in
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  const handleSignOut = () => {
    localStorage.removeItem("user");
    setUser(null);
    setShowUserMenu(false);
    toast.success("Signed out successfully");
    navigate("/");
  };

  const toggleUserMenu = () => {
    setShowUserMenu(!showUserMenu);
  };

  return (
    <header className="bg-white/90 backdrop-blur-md sticky top-0 z-50 shadow-sm">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <Link to="/" className="flex items-center">
              <Globe className="h-8 w-8 text-travel-teal mr-2" />
              <span className="font-display font-bold text-xl sm:text-2xl text-travel-darkBlue">TripHarmony</span>
            </Link>
          </div>
          
          {/* Desktop Nav */}
          <nav className="hidden md:flex space-x-10">
            <Link to="/destinations" className="text-gray-700 hover:text-travel-teal font-medium">Destinations</Link>
            <Link to="/guides" className="text-gray-700 hover:text-travel-teal font-medium">Travel Guides</Link>
            <Link to="/packages" className="text-gray-700 hover:text-travel-teal font-medium">Tour Packages</Link>
            <Link to="/hotels" className="text-gray-700 hover:text-travel-teal font-medium">Hotels</Link>
            <Link to="/flights" className="text-gray-700 hover:text-travel-teal font-medium">Flights</Link>
          </nav>
          
          {/* Desktop Right Menu */}
          <div className="hidden md:flex items-center space-x-4">
            <Button variant="ghost" size="icon">
              <Search className="h-5 w-5" />
            </Button>
            
            {user && user.isLoggedIn ? (
              <div className="relative">
                <Button 
                  variant="outline" 
                  className="flex items-center gap-2"
                  onClick={toggleUserMenu}
                >
                  <User className="h-4 w-4" />
                  <span>{user.fullName || user.email.split('@')[0]}</span>
                </Button>
                
                {showUserMenu && (
                  <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 z-10 border">
                    <Link 
                      to="/my-bookings" 
                      className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                      onClick={() => setShowUserMenu(false)}
                    >
                      My Bookings
                    </Link>
                    <button 
                      onClick={handleSignOut}
                      className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                    >
                      <div className="flex items-center gap-2">
                        <LogOut className="h-4 w-4" />
                        <span>Sign Out</span>
                      </div>
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <Button 
                variant="outline" 
                className="flex items-center gap-2"
                onClick={() => navigate("/signin")}
              >
                <User className="h-4 w-4" />
                <span>Sign In</span>
              </Button>
            )}
          </div>
          
          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <Button variant="ghost" size="icon" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <X className="h-6 w-6" /> : <MenuIcon className="h-6 w-6" />}
            </Button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <div className={`md:hidden ${isMenuOpen ? 'block' : 'hidden'}`}>
        <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white shadow-md">
          <Link to="/destinations" className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-travel-teal hover:bg-gray-50">
            Destinations
          </Link>
          <Link to="/guides" className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-travel-teal hover:bg-gray-50">
            Travel Guides
          </Link>
          <Link to="/packages" className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-travel-teal hover:bg-gray-50">
            Tour Packages
          </Link>
          <Link to="/hotels" className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-travel-teal hover:bg-gray-50">
            Hotels
          </Link>
          <Link to="/flights" className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-travel-teal hover:bg-gray-50">
            Flights
          </Link>
          {user && user.isLoggedIn && (
            <Link to="/my-bookings" className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-travel-teal hover:bg-gray-50">
              My Bookings
            </Link>
          )}
          <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-200">
            <Button variant="ghost" size="sm" className="flex items-center gap-2">
              <Search className="h-4 w-4" />
              <span>Search</span>
            </Button>
            
            {user && user.isLoggedIn ? (
              <Button 
                variant="outline" 
                size="sm" 
                className="flex items-center gap-2"
                onClick={handleSignOut}
              >
                <LogOut className="h-4 w-4" />
                <span>Sign Out</span>
              </Button>
            ) : (
              <Button 
                variant="outline" 
                size="sm" 
                className="flex items-center gap-2"
                onClick={() => {
                  navigate("/signin");
                  setIsMenuOpen(false);
                }}
              >
                <User className="h-4 w-4" />
                <span>Sign In</span>
              </Button>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
