import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function NomineeForm() {
  const [formData, setFormData] = useState({
    customerId: "",
    name: "",
    address: "",
    phoneNumber: "",
    age: "",
    gender: "",
    relationship: "",
  });

  const [hasCustomerId, setHasCustomerId] = useState(true);
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const validate = () => {
    const newErrors = {};
    if (hasCustomerId && !formData.customerId?.trim())
      newErrors.customerId = "Customer ID is required.";
    if (!formData.name?.trim()) newErrors.name = "Name is required.";
    if (!formData.address?.trim()) newErrors.address = "Address is required.";
    if (!formData.phoneNumber?.trim())
      newErrors.phoneNumber = "Phone number is required.";
    if (!formData.age?.trim()) newErrors.age = "Age is required.";
    if (!formData.gender) newErrors.gender = "Gender is required.";
    if (!formData.relationship?.trim())
      newErrors.relationship = "Relationship is required.";

    if (Object.keys(newErrors).length > 0) {
      alert(
        "Please fill in all required fields:\n" +
          Object.values(newErrors).join("\n")
      );
      return false;
    }

    return true;
  };

  const handleSave = () => {
    if (validate()) {
      console.log("Form saved:", formData);
      alert("Form saved successfully!");
    }
  };

  const handleNext = () => {
    if (validate()) {
      navigate("/next-step");
    }
  };

  return (
    <div className="w-full px-4 py-6 bg-white">
      <div className="max-w-6xl mx-auto border border-black p-6 rounded-lg shadow-md bg-white">
        <h2 className="text-2xl font-bold mb-6 text-blue-900 border-b pb-2 border-black">
          Nominee Details
        </h2>

        {/* Customer Type Selection */}
        <div className="flex justify-center mb-6 text-sm gap-8">
          <label className="flex items-center gap-2">
            <input
              type="radio"
              name="customerType"
              checked={hasCustomerId}
              onChange={() => setHasCustomerId(true)}
            />
            With Customer ID
          </label>
          <label className="flex items-center gap-2">
            <input
              type="radio"
              name="customerType"
              checked={!hasCustomerId}
              onChange={() => setHasCustomerId(false)}
            />
            Without Customer ID
          </label>
        </div>

        {/* Form Grid */}
        <form className="grid grid-cols-12 gap-4 text-sm">
          {hasCustomerId && (
            <>
              <label className="col-span-2 text-right pt-2">Customer ID</label>
              <input
                type="text"
                name="customerId"
                value={formData.customerId}
                onChange={handleChange}
                className="col-span-4 border px-2 py-1 h-8"
              />
              <div className="col-span-6 flex items-center">
                <button
                  type="button"
                  className="bg-blue-800 text-white px-4 py-1 h-8 rounded"
                >
                  Photo/Signature
                </button>
              </div>
            </>
          )}

          <label className="col-span-2 text-right pt-2">Name</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            className="col-span-10 border px-2 py-1 h-8"
          />

          <label className="col-span-2 text-right pt-2">Address</label>
          <textarea
            name="address"
            value={formData.address}
            onChange={handleChange}
            className="col-span-10 border px-2 py-1"
            rows={2}
          />

          <label className="col-span-2 text-right pt-2">Phone Number</label>
          <input
            type="text"
            name="phoneNumber"
            value={formData.phoneNumber}
            onChange={handleChange}
            className="col-span-10 border px-2 py-1 h-8"
          />

          <label className="col-span-2 text-right pt-2">Age</label>
          <input
            type="text"
            name="age"
            value={formData.age}
            onChange={handleChange}
            className="col-span-10 border px-2 py-1 h-8"
          />

          <label className="col-span-2 text-right pt-2">Gender</label>
          <select
            name="gender"
            value={formData.gender}
            onChange={handleChange}
            className="col-span-10 border px-2 py-1 h-8"
          >
            <option value="">Select</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
            <option value="Other">Other</option>
          </select>

          <label className="col-span-2 text-right pt-2">
            Relationship with A/C Holder
          </label>
          <input
            type="text"
            name="relationship"
            value={formData.relationship}
            onChange={handleChange}
            className="col-span-10 border px-2 py-1 h-8"
          />
        </form>

        {/* Buttons */}
        <div className="mt-8 flex justify-start gap-4 pl-[16.666%]">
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
            onClick={handleNext}
          >
            Next
          </button>
          <button
            type="button"
            className="bg-gray-300 px-6 py-2 rounded"
            onClick={() => navigate("/joint-holder-details")}
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}
