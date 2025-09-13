
export const Textarea = ({ label, id, value, onChange, placeholder, rows = 4, required = false }) => {
  return (
    <div className="flex flex-col mb-4">
      {label && (
        <label htmlFor={id} className="mb-1 font-medium text-sm text-gray-700">
          {label} {required && <span className="text-red-500">*</span>}
        </label>
      )}
      <textarea
        id={id}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        rows={rows}
        required={required}
        className="border border-gray-300 rounded-md px-3 py-2 text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
      />
    </div>
  );
};
