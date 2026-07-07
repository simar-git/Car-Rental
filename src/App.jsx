import React, { useState, useEffect } from "react";
import Navbar from "./assets/Navbar";
import Auth from "./assets/Auth";
import CarList from "./assets/CarList";
import MyBookings from "./assets/MyBookings";


import teslaImg from "./assets/images/tesla.png";
import bmwImg from "./assets/images/bmw_x5.png";
import mustangImg from "./assets/images/mustang.png";
import porscheImg from "./assets/images/porsche.png";


const INITIAL_CARS = [
  {
    id: "car-1",
    brand: "Tesla",
    name: "Model 3 Dual Motor",
    type: "Electric",
    price: 1000,
    image: teslaImg,
    seats: 5,
    transmission: "Automatic",
    fuel: "Electric",
    rating: 4.9,
    reviews: 142,
    available: true,
  },
  {
    id: "car-2",
    brand: "BMW",
    name: "X5 xDrive40i",
    type: "SUV",
    price: 2000,
    image: bmwImg,
    seats: 7,
    transmission: "Automatic",
    fuel: "Hybrid",
    rating: 4.8,
    reviews: 98,
    available: true,
  },
  {
    id: "car-3",
    brand: "Ford",
    name: "Mustang Shelby GT350",
    type: "Sports",
    price: 3000,
    image: mustangImg,
    seats: 4,
    transmission: "Manual",
    fuel: "Gasoline",
    rating: 4.7,
    reviews: 85,
    available: true,
  },
  {
    id: "car-4",
    brand: "Porsche",
    name: "911 Carrera S",
    type: "Sports",
    price: 4000,
    image: porscheImg,
    seats: 2,
    transmission: "Automatic",
    fuel: "Gasoline",
    rating: 4.9,
    reviews: 64,
    available: true,
  },
];

export default function App() {
  const [user, setUser] = useState(null);
  const [activeTab, setActiveTab] = useState("browse"); 
  const [bookings, setBookings] = useState([]);


  useEffect(() => {
    const loggedInUser = localStorage.getItem("veloce_current_user");
    if (loggedInUser) {
      const parsedUser = JSON.parse(loggedInUser);
      setUser(parsedUser);


      const savedBookings = localStorage.getItem(
        `veloce_bookings_${parsedUser.email}`,
      );
      if (savedBookings) {
        setBookings(JSON.parse(savedBookings));
      }
    }
  }, []);


  const handleLogin = (userData) => {
    setUser(userData);
    localStorage.setItem("veloce_current_user", JSON.stringify(userData));


    const savedBookings = localStorage.getItem(
      `veloce_bookings_${userData.email}`,
    );
    if (savedBookings) {
      setBookings(JSON.parse(savedBookings));
    } else {
      setBookings([]);
    }
    setActiveTab("browse");
  };


  const handleLogout = () => {
    setUser(null);
    setBookings([]);
    localStorage.removeItem("veloce_current_user");
    setActiveTab("browse");
  };


  const handleBookCar = (car) => {
    const confirmed = window.confirm(
      `Confirm booking for ${car.brand} ${car.name} at INR ${car.price}/day.`,
    );
    if (!confirmed) return;

    const todayStr = new Date().toISOString().split("T")[0];
    const tomorrowStr = new Date(Date.now() + 24 * 60 * 60 * 1000)
      .toISOString()
      .split("T")[0];

    const newBooking = {
      id: `booking-${Date.now()}`,
      carId: car.id,
      carName: `${car.brand} ${car.name}`,
      carImage: car.image,
      startDate: todayStr,
      endDate: tomorrowStr,
      rentalDays: 1,
      totalCost: car.price,
      status: "Active",
    };

    const updatedBookings = [newBooking, ...bookings];
    setBookings(updatedBookings);


    if (user) {
      localStorage.setItem(
        `veloce_bookings_${user.email}`,
        JSON.stringify(updatedBookings),
      );
    }

    setActiveTab("bookings");
  };


  const handleCancelBooking = (bookingId) => {
    const updatedBookings = bookings.map((b) => {
      if (b.id === bookingId) {
        return { ...b, status: "Cancelled" };
      }
      return b;
    });

    setBookings(updatedBookings);
    if (user) {
      localStorage.setItem(
        `veloce_bookings_${user.email}`,
        JSON.stringify(updatedBookings),
      );
    }
  };


  const processedCars = INITIAL_CARS.map((car) => {
    const isCurrentlyRented = bookings.some(
      (b) => b.carId === car.id && b.status === "Active",
    );
    return {
      ...car,
      available: car.available && !isCurrentlyRented,
    };
  });

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800 flex flex-col">

      <Navbar
        user={user}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onLogout={handleLogout}
      />


      <main className="flex-1 w-full max-w-7xl mx-auto">
        {!user ? (
   
          <Auth onLoginSuccess={handleLogin} />
        ) : activeTab === "browse" ? (
  
          <CarList cars={processedCars} onBook={handleBookCar} />
        ) : (
       
          <MyBookings
            bookings={bookings}
            onCancelBooking={handleCancelBooking}
            onBrowseCars={() => setActiveTab("browse")}
          />
        )}
      </main>

  
      <footer className="border-t border-gray-200 bg-white py-6 text-center text-xs text-gray-500 mt-auto">
        <p>© 2026 Simar Car Rental's. </p>
      </footer>
    </div>
  );
}
