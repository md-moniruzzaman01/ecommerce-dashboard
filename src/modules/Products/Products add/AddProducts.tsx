import { useState } from "react";
import Button from "../../../common/Button";
import HeaderWithCrossBtn from "../../../common/HeaderWithCrossBtn/HeaderWithCrossBtn";
import InputWithValue from "../../../common/Input With Value";
import { generalDetails } from "./config/constants";


const AddProducts = () => {
  const [selectedImage, setSelectedImage] = useState<
    string | ArrayBuffer | null
  >(null);

  const handleImageChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files && event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setSelectedImage(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="flex items-center h-full">
      <div className="w-3/4 h-full mx-auto bg-white dark:bg-secondary/80 border border-white rounded-md p-8 mt-10">
        <HeaderWithCrossBtn name="Add New Products" />
        <div className="grid grid-cols-2 gap-4 py-5">
          {generalDetails?.map((item:any, index:number) => (
            <InputWithValue
              key={index}
              label={item?.label}
              name={item?.name}
              required={item?.required}
            />
          ))}
        </div>

        {/* Image Upload Section */}
        <div className="py-4">
          <label className="block text-lg font-medium text-shadeOfGray dark:text-white">
            Upload Product Image
          </label>
          <input
            type="file"
            accept="image/*"
            onChange={handleImageChange}
            className="mt-2 border-2 w-full rounded-lg py-2 pl-2 text-black bg-white bg-opacity-25"
          />
          {selectedImage && (
            <div className="mt-4 flex justify-center">
              <img
                src={
                  typeof selectedImage === "string" ? selectedImage : undefined
                }
                alt="Uploaded Preview"
                className="w-32 h-32 object-cover rounded-md shadow-md"
              />
            </div>
          )}
        </div>

        <div className="flex justify-center gap-20 items-center pt-8">
          <Button primary sizeClass="px-8 py-2" className=" rounded-lg">
            Cancel
          </Button>
          <Button
            secondary
            sizeClass="px-8 py-2"
            className=" text-secondary dark:text-primary dark:border dark:border-primary"
          >
            Submit
          </Button>
        </div>
      </div>
    </div>
  );
};

export default AddProducts;
