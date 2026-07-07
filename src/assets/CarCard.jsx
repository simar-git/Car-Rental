import React from "react";

export default function CarCard({ car, onBook }) {
  const {
    name,
    brand,
    type,
    price,
    image,
    seats,
    transmission,
    fuel,
    available,
  } = car;

  return (
    <div className="border border-gray-200 rounded-lg p-4 bg-white flex flex-col justify-between">
      <div>
        <div className="w-full h-40 bg-gray-100 rounded overflow-hidden mb-3">
          <img
            src={image}
            alt={name}
            className="w-full h-full object-cover"
            onError={(e) => {
              e.target.src =
                "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=800&q=80";
            }}
          />
        </div>

        <div className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">
          {brand}
        </div>
        <h3 className="text-base font-bold text-gray-900 mt-0.5 mb-2">
          {name}
        </h3>

        <div className="text-xs text-gray-600 space-y-1 mb-4 leading-relaxed">
          <div>
            <strong>Type:</strong> {type}
          </div>
          <div>
            <strong>Specs:</strong> {seats} Seats | {transmission} | {fuel}
          </div>
        </div>
      </div>

      <div className="flex justify-between items-center border-t border-gray-100 pt-3">
        <div>
          <span className="text-base font-bold text-gray-900">INR {price}</span>
          <span className="text-[10px] text-gray-500">/day</span>
        </div>

        <button
          onClick={() => onBook(car)}
          disabled={!available}
          className={`px-4 py-2 text-xs font-bold rounded cursor-pointer transition-colors ${
            available
              ? "bg-blue-600 hover:bg-blue-700 text-white"
              : "bg-gray-100 text-gray-400 cursor-not-allowed border border-gray-200"
          }`}
        >
          {available ? "Book Now" : "Rented Out"}
        </button>
      </div>
    </div>
  );
}
