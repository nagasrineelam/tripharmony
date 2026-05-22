
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import Destinations from "./pages/Destinations";
import TravelGuides from "./pages/TravelGuides";
import TourPackages from "./pages/TourPackages";
import Hotels from "./pages/Hotels";
import Flights from "./pages/Flights";
import SignIn from "./pages/SignIn";
import SignUp from "./pages/SignUp";
import BookHotel from "./pages/BookHotel";
import BookingConfirmation from "./pages/BookingConfirmation";
import MyBookings from "./pages/MyBookings";
import BookDestination from "./pages/BookDestination";
import BookGuide from "./pages/BookGuide";
import BookPackage from "./pages/BookPackage";
import BookFlight from "./pages/BookFlight";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/destinations" element={<Destinations />} />
          <Route path="/guides" element={<TravelGuides />} />
          <Route path="/packages" element={<TourPackages />} />
          <Route path="/hotels" element={<Hotels />} />
          <Route path="/flights" element={<Flights />} />
          <Route path="/signin" element={<SignIn />} />
          <Route path="/signup" element={<SignUp />} />
          <Route path="/book-hotel/:id" element={<BookHotel />} />
          <Route path="/booking-confirmation" element={<BookingConfirmation />} />
          <Route path="/my-bookings" element={<MyBookings />} />
          <Route path="/book-destination/:id" element={<BookDestination />} />
          <Route path="/book-guide/:id" element={<BookGuide />} />
          <Route path="/book-package/:id" element={<BookPackage />} />
          <Route path="/book-flight/:id" element={<BookFlight />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;