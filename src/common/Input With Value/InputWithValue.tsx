interface InputFieldProps {
  label: string;
  name: string;
  type?: string;
  value?: string | number;
  placeholder?: string;
  required?: boolean;
  onChange?: (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => void;
  options?: { value: string; label: string }[]; // For dropdowns
}

const InputField: React.FC<InputFieldProps> = ({
  label,
  name,
  type = 'text',
  value,
  placeholder = '',
  required = false,
  onChange,
  options = [],
}) => {
  return (
    <div>
      <label htmlFor={name} className="block text-gray-700 dark:text-white">
        {label} {required && <span className="text-red-500">*</span>}
      </label>

      {type === 'select' ? (
        <select
          id={name}
          name={name}
          value={value}
           onChange={onChange}
          required={required}
          className="w-full px-3 py-2 border dark:border-gray-500 rounded-md focus:outline-blue-500 dark:bg-[#5f5f5f]"
        >
          {options.map(option => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      ) : (
        <input
          id={name}
          name={name}
          type={type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          required={required}
          className="w-full px-3 py-2 border dark:border-gray-500 rounded-md focus:outline-blue-500 dark:bg-[#5f5f5f]"
        />
      )}
    </div>
  );
};

export default InputField;
