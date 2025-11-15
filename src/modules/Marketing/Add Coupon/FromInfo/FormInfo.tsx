import { useState } from "react";
import InputField from "../../../../common/Input With Value";
import { coupon } from "./config/constants";

const FormInfo = () => {
  const [selectedType, setSelectedType] = useState("Fixed amount");

  return (
    <>
      <div>
        <div className="border-b mb-4">
          <h1 className="text-xl text-primary">Basic Information</h1>
          <h2 className="text-gray-400 mb-3">
            A voucher entitling the holder to a discount off a particular
            product.
          </h2>
        </div>

        {/* Type Selection */}

        {/* Input Fields */}
        <div className="grid grid-cols-2 gap-4">
          {coupon.map((input) => (
            <InputField key={input.name} {...input} />
          ))}
        </div>
        <div className="mb-4 mt-5">
          <h3 className="text-xl dark:text-white">Type</h3>
          <div className="flex flex-col space-y-2 mt-2 dark:text-white">
            {["Percentage", "Fixed amount", "Free shipping"].map((type) => (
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

export default FormInfo;
