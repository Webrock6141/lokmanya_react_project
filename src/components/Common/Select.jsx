export const Select = ({ children }) => <div>{children}</div>;
export const SelectTrigger = ({ children }) => <div className="border px-4 py-2">{children}</div>;
export const SelectValue = ({ placeholder }) => <span className="text-gray-500">{placeholder}</span>;
export const SelectContent = ({ children }) => <div className="mt-1">{children}</div>;
export const SelectItem = ({ value, children }) => <div className="p-2 hover:bg-gray-100 cursor-pointer">{children}</div>;
