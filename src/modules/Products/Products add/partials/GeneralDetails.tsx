import React, { useState } from 'react';
import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css';
import InputField from '../../../../common/Input With Value';

import Button from '../../../../common/Button';
import { generalDetails } from '../config/constants';

interface GeneralDetailsProps {
  setActiveTab: (tabIndex: number) => void;
}

const GeneralDetails: React.FC<GeneralDetailsProps> = ({ setActiveTab }) => {
  const [description, setDescription] = useState('');

  return (
    <>
      <div className="grid grid-cols-2 gap-4">
        {generalDetails.map(input => (
          <InputField key={input.name} {...input} />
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
          className="bg-white dark:bg-[#5f5f5f] dark:text-white"
        />
        <div className="flex justify-end mt-6">
          <Button
            onClick={() => setActiveTab(1)}
            className="bg-primary text-secondary px-6 py-3 rounded-md"
          >
            Next Step →
          </Button>
        </div>
      </div>
    </>
  );
};

export default GeneralDetails;
