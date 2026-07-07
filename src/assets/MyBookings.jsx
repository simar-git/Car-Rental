import React from 'react';

export default function MyBookings({ bookings, onCancelBooking, onBrowseCars }) {
  const activeBookings = bookings.filter((b) => b.status === 'Active');

  const formatDate = (dateStr) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">

      <div className="mb-6 border-b border-gray-200 pb-4">
        <h1 className="text-2xl font-bold text-gray-900 mb-1">My Rentals</h1>
        <p className="text-xs text-gray-500">Review or cancel your upcoming reservations.</p>
      </div>

      {activeBookings.length === 0 ? (
        <div className="text-center py-16 border border-dashed border-gray-300 bg-gray-50 rounded-lg">
          <p className="text-sm text-gray-500 mb-4">You don't have any active bookings yet.</p>
          <button
            onClick={onBrowseCars}
            className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-xs font-bold text-white rounded cursor-pointer transition-colors"
          >
            Browse Available Cars
          </button>
        </div>
      ) : (
        <div className="space-y-8">
      
          <div>
            <h2 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-4">Upcoming Trips</h2>
            <div className="space-y-4">
              {activeBookings.map((booking) => (
                <div
                  key={booking.id}
                  className="border border-gray-200 rounded-lg p-5 bg-white flex flex-col md:flex-row justify-between items-center gap-4"
                >
                  <div className="flex gap-4 items-center w-full md:w-auto">
                    <div className="w-20 h-12 bg-gray-100 rounded overflow-hidden shrink-0">
                      <img src={booking.carImage} alt={booking.carName} className="w-full h-full object-cover" />
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-gray-900">{booking.carName}</h3>
                      <p className="text-xs text-gray-500 mt-1">
                        Dates: {formatDate(booking.startDate)} to {formatDate(booking.endDate)} ({booking.rentalDays} {booking.rentalDays === 1 ? 'day' : 'days'})
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between md:justify-end w-full md:w-auto border-t md:border-t-0 border-gray-100 pt-3 md:pt-0 gap-6">
                    <div className="text-left md:text-right">
                      <span className="text-[10px] text-gray-400 block font-bold uppercase tracking-wider">Total Price</span>
                      <strong className="text-lg font-bold text-blue-600">INR {booking.totalCost}</strong>
                    </div>
                    <button
                      onClick={() => onCancelBooking(booking.id)}
                      className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white font-bold text-xs rounded cursor-pointer transition-colors"
                    >
                      Cancel Booking
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
