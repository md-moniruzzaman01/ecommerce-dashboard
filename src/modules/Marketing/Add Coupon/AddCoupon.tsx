import Button from "../../../common/Button";

import FormInfo from "./FromInfo/FormInfo";
import Schedule from "./Schedule/Schedule";
import Status from "./Status/Status";

const AddCoupon = () => {
  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-semibold text-primary"> Add Coupons</h2>
        <div className=" flex flex-row gap-4">
          <Button className="bg-primary text-secondary px-6 py-2 rounded-md">
            Create Coupons
          </Button>
          <Button className="bg-red-500 text-white px-6 py-2 rounded-md">
            Cancel
          </Button>
        </div>
      </div>
      <div className="grid grid-cols-3 gap-10">
        <div className="col-span-2 bg-white dark:bg-secondary/70 border border-secondary dark:border-white/40 p-6 rounded-lg shadow-md">
          <FormInfo />
        </div>
        <div className="col-span-1 ">
          <div className=" flex flex-col gap-10 ">
            <div className="bg-white dark:bg-secondary/70 border border-secondary dark:border-white/40 p-6 rounded-lg shadow-md">
              <Status />
            </div>
            <div className="bg-white dark:bg-secondary/70 border border-secondary dark:border-white/40 p-6 rounded-lg shadow-md">
              <Schedule />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddCoupon;
