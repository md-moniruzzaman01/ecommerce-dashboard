import { useState } from 'react';
import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css';
import InputField from '../../../../common/Input With Value';
import { generalDetails } from './config/constants';

const GeneralDetails = () => {
  const [description, setDescription] = useState('');

  return (
    <>
      <div>
        <div className="border-b mb-4">
          <h1 className="text-xl text-primary">Product Information</h1>
          <h2 className="text-gray-400 mb-3">
            Product Information encompasses all data within an organization
            pertaining to the products it manufactures, procures, sells, or
            distributes.
          </h2>
        </div>
        <div className="grid grid-cols-2 gap-4">
          {generalDetails.map(input => (
            <InputField
              key={input.name}
              {...input}
              value={input.value || ''}
              onChange={e => console.log(e.target.value)} // Replace with actual onChange handler
            />
          ))}
        </div>

        <div className="mt-4">
          <label className="block text-gray-700 dark:text-white">
            Product Description
          </label>
          <ReactQuill
            theme="snow"
            value={description}
            onChange={setDescription}
            className="bg-white dark:bg-[#5f5f5f] mt-2 "
          />
        </div>
      </div>
    </>
  );
};

export default GeneralDetails;
