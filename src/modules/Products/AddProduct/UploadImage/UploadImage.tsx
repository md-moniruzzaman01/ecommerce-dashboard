import { useCallback, useState } from 'react';
import Button from '../../../../common/Button';
import { useDropzone } from 'react-dropzone';
import { Upload } from 'lucide-react';

const UploadImage = () => {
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
      <div className="border-b mb-4">
        <h1 className="text-xl text-primary">Upload Image</h1>
        <h2 className="text-gray-400 mb-3">
          You need at least 4 images. Pay attention to the quality of the
          pictures you add (important)
        </h2>
      </div>
      <div
        {...getRootProps()}
        className="border-2 border-dashed border-gray-300 p-10 flex flex-col items-center cursor-pointer"
      >
        <input {...getInputProps()} />
        <Upload className="dark:text-white h-60" />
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
    </div>
  );
};

export default UploadImage;
