import { useState } from 'react';
import InputField from '../../../../common/Input With Value';
import { metaData } from '../config/constants';
import ReactQuill from 'react-quill';
import Button from '../../../../common/Button';

interface MetaDataProps {
  setActiveTab: (tabIndex: number) => void;
}

const MetaData: React.FC<MetaDataProps> = ({ setActiveTab }) => {
  const [description, setDescription] = useState('');

  return (
    <>
      <div className="grid grid-cols-2 gap-4">
        {metaData.map(input => (
          <InputField key={input.name} {...input} />
        ))}
      </div>
      <div className="mt-4">
        <label className="block text-gray-700 dark:text-white">
          Meta Description
        </label>
        <ReactQuill
          theme="snow"
          value={description}
          onChange={setDescription}
          className="bg-white dark:bg-[#5f5f5f] dark:text-white"
        />

        <div className="flex justify-between mt-6">
          <Button
            onClick={() => setActiveTab(1)}
            className="bg-primary text-secondary px-6 py-3 rounded-md"
          >
            ← Back to Previous
          </Button>
          <Button
            onClick={() => setActiveTab(3)}
            className="bg-primary text-secondary px-6 py-3 rounded-md"
          >
            Next Step →
          </Button>
        </div>
      </div>
    </>
  );
};

export default MetaData;
