import React, { useState, useMemo } from "react";
import CarCard from "./CarCard";

export default function CarList({ cars, onBook }) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [maxPrice, setMaxPrice] = useState(5000);

  const categories = useMemo(() => {
    const types = new Set(cars.map((car) => car.type));
    return ["All", ...Array.from(types)];
  }, [cars]);

  const filteredCars = useMemo(() => {
    return cars.filter((car) => {
      const matchesSearch =
        car.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        car.brand.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory =
        selectedCategory === "All" || car.type === selectedCategory;
      const matchesPrice = car.price <= maxPrice;

      return matchesSearch && matchesCategory && matchesPrice;
    });
  }, [cars, searchQuery, selectedCategory, maxPrice]);

  const handleReset = () => {
    setSearchQuery("");
    setSelectedCategory("All");
    setMaxPrice(5000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900 mb-1">
          Search Rental Cars
        </h1>
        <p className="text-xs text-gray-500">
          Find and book a car in three simple steps.
        </p>
      </div>

      <div className="border border-gray-200 rounded-lg p-5 bg-white mb-6">
        <div className="flex flex-wrap gap-5 items-end">
          <div className="flex-1 min-w-[200px]">
            <label className="block text-xs font-bold text-gray-700 mb-1.5">
              Search by Name/Brand
            </label>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="e.g. Tesla, Mustang..."
              className="w-full px-3 py-2 border border-gray-300 rounded text-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none"
            />
          </div>

          <div className="w-[220px]">
            <div className="flex justify-between text-xs font-bold text-gray-700 mb-1.5">
              <span>Max Price</span>
              <span className="text-blue-600">INR {maxPrice} / day</span>
            </div>
            <input
              type="range"
              min="1000"
              max="5000"
              step="500"
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="w-full h-1 bg-gray-200 rounded-lg cursor-pointer accent-blue-600 outline-none"
            />
          </div>

          <button
            onClick={handleReset}
            className="px-4 py-2 text-xs font-semibold bg-white border border-gray-300 hover:border-gray-400 hover:bg-gray-50 rounded cursor-pointer transition-colors"
          >
            Reset Filters
          </button>
        </div>

        <div className="border-t border-gray-100 mt-5 pt-4">
          <span className="block text-xs font-bold text-gray-700 mb-2">
            Filter by Type:
          </span>
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-3 py-1 text-xs font-bold rounded-full border cursor-pointer transition-colors ${
                  selectedCategory === category
                    ? "bg-blue-600 border-blue-600 text-white shadow-sm"
                    : "bg-gray-100 border-gray-200 text-gray-600 hover:bg-gray-200"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </div>

      {filteredCars.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {filteredCars.map((car) => (
            <CarCard key={car.id} car={car} onBook={onBook} />
          ))}
        </div>
      ) : (
        <div className="text-center py-12 border border-dashed border-gray-300 bg-gray-50 rounded-lg">
          <p className="text-sm text-gray-500 mb-4">
            No cars match your search filters.
          </p>
          <button
            onClick={handleReset}
            className="px-4 py-2 text-xs font-bold bg-blue-600 hover:bg-blue-700 text-white rounded cursor-pointer transition-colors"
          >
            Clear Filters
          </button>
        </div>
      )}
    </div>
  );
}
