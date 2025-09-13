import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function CustomerForm() {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        customerId: "",
        name: "",
        address: "",
        phone: "",
        occupation: "",
        gender: "",
        mobilizedBy: "",
        empName: "Not Applicable",
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const validate = () => {
        let missingFields = [];
        if (!formData.customerId) missingFields.push("Customer ID");
        if (!formData.name) missingFields.push("Name");
        if (!formData.address) missingFields.push("Address");
        if (!formData.phone) missingFields.push("Phone Number");
        if (!formData.occupation) missingFields.push("Occupation");
        if (!formData.gender) missingFields.push("Gender");

        return missingFields;
    };

    const handleSave = () => {
        const missingFields = validate();
        if (missingFields.length > 0) {
            alert(`Please fill in the required fields:\n\n${missingFields.join("\n")}`);
            return;
        }
        alert("Form saved!");
    };

    const resetForm = () => {
        setFormData({
            customerId: "",
            name: "",
            address: "",
            phone: "",
            occupation: "",
            gender: "",
            mobilizedBy: "",
            empName: "Not Applicable",
        });
    };

    return (
      <div className="bg-background min-h-screen px-6 py-4 overflow-x-auto">
        <div className="bg-white border-[3px] border-gray-500 rounded-md shadow-md p-6 w-full">
          <div className=" pb-2 mb-6">
            <h2 className="text-xl font-semibold text-blue-900 border-b border-black pb-2 mb-4">
              Operators Details
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            <div className="border border-gray-400 p-4 rounded shadow-sm">
              <label className="block text-sm text-gray-700">
                <input
                  type="radio"
                  name="entryMode"
                  className="accent-blue-600 mr-2"
                />
                With Customer ID
              </label>
            </div>
            <div className="border border-gray-400 p-4 rounded shadow-sm">
              <label className="block text-sm text-gray-700">
                <input
                  type="radio"
                  name="entryMode"
                  className="accent-blue-600 mr-2"
                />
                Without Customer ID
              </label>
            </div>
          </div>

          {/* Form Fields */}
          <div className="space-y-4">
            <div className="grid grid-cols-12 items-center gap-4">
              <label className="col-span-2 text-sm font-semibold text-gray-700">
                Customer ID
              </label>
              <input
                name="customerId"
                value={formData.customerId}
                onChange={handleChange}
                className="col-span-3 border border-gray-400 rounded px-3 py-2 text-sm"
              />
              <button className="col-span-2 border border-gray-500 bg-blue-700 hover:bg-blue-800 text-white text-sm rounded py-2">
                Photo / Signature
              </button>
              <select className="col-span-5 border border-gray-400 rounded px-2 py-2 text-sm">
                <option>Select</option>
              </select>
            </div>

            <div className="grid grid-cols-12 gap-4 items-center">
              <label className="col-span-2 text-sm font-semibold text-gray-700">
                Name
              </label>
              <input
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="col-span-10 border border-gray-400 rounded px-3 py-2 text-sm"
              />
            </div>

            <div className="grid grid-cols-12 gap-4">
              <label className="col-span-2 pt-2 text-sm font-semibold text-gray-700">
                Address
              </label>
              <textarea
                name="address"
                value={formData.address}
                onChange={handleChange}
                className="col-span-10 border border-gray-400 rounded px-3 py-2 text-sm h-24 resize-none"
              />
            </div>

            <div className="grid grid-cols-12 gap-4 items-center">
              <label className="col-span-2 text-sm font-semibold text-gray-700">
                Phone Number
              </label>
              <input
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                className="col-span-10 border border-gray-400 rounded px-3 py-2 text-sm"
              />
            </div>

            <div className="grid grid-cols-12 gap-4 items-center">
              <label className="col-span-2 text-sm font-semibold text-gray-700">
                Occupation
              </label>
              <input
                name="occupation"
                value={formData.occupation}
                onChange={handleChange}
                className="col-span-10 border border-gray-400 rounded px-3 py-2 text-sm"
              />
            </div>

            <div className="grid grid-cols-12 gap-4 items-center">
              <label className="col-span-2 text-sm font-semibold text-gray-700">
                Gender
              </label>
              <select
                name="gender"
                value={formData.gender}
                onChange={handleChange}
                className="col-span-10 border border-gray-400 rounded px-3 py-2 text-sm"
              >
                <option value="">Select</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
              </select>
            </div>

            <div className="grid grid-cols-12 gap-4 items-center">
              <label className="col-span-2 text-sm font-semibold text-gray-700">
                Deposit Mobilized By
              </label>
              <input
                name="mobilizedBy"
                value={formData.mobilizedBy}
                onChange={handleChange}
                className="col-span-3 border border-gray-400 rounded px-3 py-2 text-sm"
              />
              <span className="col-span-2 text-sm text-gray-600">Emp.Name</span>
              <input
                name="empName"
                value={formData.empName}
                onChange={handleChange}
                className="col-span-5 border border-gray-400 rounded px-3 py-2 text-sm"
              />
            </div>
          </div>
        </div>

        <div className="mt-8 flex justify-start gap-4">
          <button
            type="button"
            className="bg-blue-900 text-white px-6 py-2 rounded"
            onClick={handleSave}
          >
            Save
          </button>

          <button
            type="button"
            className="bg-green-600 text-white px-6 py-2 rounded"
            onClick={() => {
              const missingFields = validate();
              if (missingFields.length > 0) {
                alert(
                  `Please fill in the required fields:\n\n${missingFields.join(
                    "\n"
                  )}`
                );
                return;
              }
              alert("Form submitted successfully!");
            }}
          >
            Submit
          </button>

          <button
            type="button"
            className="bg-gray-300 px-6 py-2 rounded"
            onClick={resetForm}
          >
            Cancel
          </button>
        </div>
      </div>
    );
}
