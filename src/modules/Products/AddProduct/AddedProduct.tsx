import Button from '../../../common/Button';
import GeneralDetails from './GeneralDetails/GeneralDetails';
import UploadImage from './UploadImage/UploadImage';

const AddedProduct = () => {
  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-semibold text-primary"> Add Products</h2>
        <div className=" flex flex-row gap-4">
          <Button className="bg-primary text-secondary px-6 py-2 rounded-md">
            Create Product
          </Button>
          <Button className="bg-red-500 text-white px-6 py-2 rounded-md">
            Cancel
          </Button>
        </div>
      </div>
      <div className="grid grid-cols-3 gap-7">
        <div className="col-span-2 bg-white dark:bg-secondary/70 border border-secondary dark:border-white/40 p-6 rounded-lg shadow-md">
          <GeneralDetails />
        </div>
        <div className="col-span-1 bg-white dark:bg-secondary/70 border border-secondary dark:border-white/40 p-6 rounded-lg shadow-md">
          <UploadImage />
        </div>
      </div>
    </div>
  );
};

export default AddedProduct;
