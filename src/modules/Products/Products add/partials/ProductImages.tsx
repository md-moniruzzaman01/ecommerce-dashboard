// ProductImages.tsx
import { Upload } from 'lucide-react';
import { useState, useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import Button from '../../../../common/Button';

interface ProductImagesProps {
  setActiveTab: (tabIndex: number) => void;
}

const ProductImages: React.FC<ProductImagesProps> = ({ setActiveTab }) => {
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);

  const onDrop = useCallback(
    (acceptedFiles: File[]) => {
      setSelectedFiles([...selectedFiles, ...acceptedFiles]);
    },
    [selectedFiles]
  );

  const { getRootProps, getInputProps } = useDropzone({
    onDrop,
    // accept: 'image/*',
  });

  return (
    <div>
      <h2 className="text-lg font-semibold mb-4">Product Gallery</h2>
      <p className="text-gray-500 mb-4">Add Product Gallery Images.</p>
      <div
        {...getRootProps()}
        className="border-2 border-dashed border-gray-300 p-10 flex flex-col items-center cursor-pointer"
      >
        <input {...getInputProps()} />
        <Upload className="dark:text-white" />
        <p className="text-gray-500 mt-2">
          Drop files here or click to upload.
        </p>
      </div>
      {selectedFiles.length > 0 && (
        <div className="mt-4 grid grid-cols-4 gap-4">
          {selectedFiles.map((file, index) => (
            <div key={index} className="relative">
              <img
                src={URL.createObjectURL(file)}
                alt="Preview"
                className="h-24 w-full object-cover rounded-lg shadow-md"
              />
              <Button
                onClick={() =>
                  setSelectedFiles(selectedFiles.filter((_, i) => i !== index))
                }
                className="absolute top-0 right-0 bg-red-500 text-white p-1 rounded-full"
              >
                ✕
              </Button>
            </div>
          ))}
        </div>
      )}
      <div className="flex justify-between mt-6">
        <Button
          onClick={() => setActiveTab(0)}
          className="bg-primary text-secondary px-6 py-3 rounded-md"
        >
          ← Back to Previous
        </Button>
        <Button
          onClick={() => setActiveTab(2)}
          className="bg-primary text-secondary px-6 py-3 rounded-md"
        >
          Next Step →
        </Button>
      </div>
    </div>
  );
};

export default ProductImages;
