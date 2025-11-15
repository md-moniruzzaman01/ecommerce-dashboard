import Button from '../../../common/Button';
import InputField from '../../../common/Input With Value';
import { inputs } from './config/constants';

const AddCategory = () => {
  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-semibold text-primary"> Add Category</h2>
        <div className=" flex flex-row gap-4">
          <Button className="bg-primary text-secondary px-6 py-2 rounded-md">
            Create Category
          </Button>
          <Button className="bg-red-500 text-white px-6 py-2 rounded-md">
            Cancel
          </Button>
        </div>
      </div>

      <div className="col-span-2 bg-white dark:bg-secondary/70 border border-secondary dark:border-white/40 p-6 rounded-lg shadow-md">
        <div>
          <div className="border-b mb-4">
            <h1 className="text-xl text-primary">Category Information</h1>
            <h2 className="text-gray-400 mb-3">
              Add the category name for separating the product into different
              category
            </h2>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {inputs.map(input => (
              <InputField key={input.name} {...input} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddCategory;
