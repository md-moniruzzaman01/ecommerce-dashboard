const Timeline = () => {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden h-fit">
      <div className="p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          Order Timeline
        </h3>
        <div className="space-y-6">
          <div className="relative pl-6 border-l-2 border-blue-200">
            <div className="absolute w-4 h-4 rounded-full bg-blue-500 -left-[9px] top-0"></div>
            <p className="text-sm font-medium text-gray-900">Order Placed</p>
            <p className="text-sm text-gray-500">March 15, 2024 - 9:30 AM</p>
          </div>
          <div className="relative pl-6 border-l-2 border-blue-200">
            <div className="absolute w-4 h-4 rounded-full bg-blue-500 -left-[9px] top-0"></div>
            <p className="text-sm font-medium text-gray-900">
              Payment Confirmed
            </p>
            <p className="text-sm text-gray-500">March 15, 2024 - 9:35 AM</p>
          </div>
          <div className="relative pl-6 border-l-2 border-blue-200">
            <div className="absolute w-4 h-4 rounded-full bg-blue-500 -left-[9px] top-0"></div>
            <p className="text-sm font-medium text-gray-900">Processing</p>
            <p className="text-sm text-gray-500">March 15, 2024 - 2:00 PM</p>
          </div>
          <div className="relative pl-6">
            <div className="absolute w-4 h-4 rounded-full bg-blue-500 -left-[9px] top-0"></div>
            <p className="text-sm font-medium text-gray-900">In Transit</p>
            <p className="text-sm text-gray-500">March 16, 2024 - 10:15 AM</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Timeline;
