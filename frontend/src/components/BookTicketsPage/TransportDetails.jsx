const TransportDetails = ({ transport }) => {
  return (
    <div className="bg-base-200 p-6 rounded-lg mb-8">
      <h2 className="font-semibold text-2xl mb-3">{transport.operator_name}</h2>
      <p className="text-gray-600 mb-4">
        {transport.from_location} → {transport.to_location}
      </p>
      <div className="flex justify-between items-center flex-wrap gap-4">
        <div>
          <span className="text-sm text-gray-500">Type</span>
          <p className="font-semibold">{transport.type}</p>
        </div>
        <div>
          <span className="text-sm text-gray-500">Departure</span>
          <p className="font-semibold">{transport.departure_time} AM</p>
        </div>
        <div>
          <span className="text-sm text-gray-500">Arrival</span>
          <p className="font-semibold">{transport.arrival_time} PM</p>
        </div>
        <div>
          <span className="text-sm text-gray-500">Total Seats</span>
          <p className="font-semibold">{transport.total_seats}</p>
        </div>
        <div>
          <span className="text-sm text-gray-500">Price per seat</span>
          <p className="text-2xl font-bold text-secondary">
            ৳{transport.price}
          </p>
        </div>
      </div>
    </div>
  );
};

export default TransportDetails;
