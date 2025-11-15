import { useState } from "react";

const Status = () => {
  const [selectedType, setSelectedType] = useState("Enabled");

  return (
    <>
      <div>
        <div className="mb-4 mt-5">
          <h3 className=" text-xl dark:text-white">Status</h3>
          <div className="flex flex-col space-y-2 mt-2 dark:text-white">
            {["Enabled", "Disable"].map((type) => (
              <label
                key={type}
                className="flex items-center space-x-2 cursor-pointer dark:text-white"
              >
                <input
                  type="radio"
                  name="discountType"
                  value={type}
                  checked={selectedType === type}
                  onChange={() => setSelectedType(type)}
                  className="hidden peer dark:text-white "
                />
                <div
                  className={`w-4 h-4 rounded-full border-2 ${
                    selectedType === type
                      ? "bg-primary border-primary"
                      : "border-gray-400"
                  }`}
                />
                <span className="text-gray-700 dark:text-white">{type}</span>
              </label>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default Status;
