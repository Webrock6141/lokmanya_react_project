'use client';
import { useState } from 'react';

export default function GuardianDetails() {
  const [formData, setFormData] = useState({
    customerId: '',
    guardianName: '',
    guardianAddress: '',
    guardianGender: '',
    relationship: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSave = () => {
    const { customerId, guardianName, guardianAddress, guardianGender, relationship } = formData;
    if (!customerId || !guardianName || !guardianAddress || !guardianGender || !relationship) {
      alert('Please fill in all the required fields.');
      return;
    }
    alert('Form saved successfully!');
  };

  const handleNext = () => {
    alert('Proceeding to the next step...');
  };

  const resetForm = () => {
    setFormData({
      customerId: '',
      guardianName: '',
      guardianAddress: '',
      guardianGender: '',
      relationship: '',
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="p-6">
        <div className="bg-white border border-black rounded-sm shadow-sm">
          {/* Header with underline */}
          <div className="p-4 border-black">
            <h2 className="text-lg font-semibold text-blue-900">Guardian Details</h2>
            <hr className="border-t border-black mt-1" />
          </div>

          {/* Form Section */}
          <div className="max-h-[500px] overflow-y-auto p-6">
            <form className="grid grid-cols-3 gap-4 items-center">
              {/* Customer ID */}
              <label className="text-sm font-medium">Customer ID</label>
              <input
                type="text"
                name="customerId"
                value={formData.customerId}
                onChange={handleChange}
                className="border border-black px-2 py-1"
              />
              <button
                type="button"
                className="bg-blue-700 text-white text-xs px-4 py-1 rounded-sm h-[34px] w-full"
              >
                Photo / Signature
              </button>

              {/* Guardian Name */}
              <label className="text-sm font-medium">Guardian Name</label>
              <input
                type="text"
                name="guardianName"
                value={formData.guardianName}
                onChange={handleChange}
                className="border border-black px-2 py-1 col-span-2"
              />

              {/* Guardian Address */}
              <label className="text-sm font-medium">Guardian Address</label>
              <textarea
                name="guardianAddress"
                value={formData.guardianAddress}
                onChange={handleChange}
                className="border border-black px-2 py-1 col-span-2"
                rows={2}
              />

              {/* Guardian Gender */}
              <label className="text-sm font-medium">Guardian Gender</label>
              <select
                name="guardianGender"
                value={formData.guardianGender}
                onChange={handleChange}
                className="border border-black px-2 py-1"
              >
                <option value="">Select</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
              </select>
              <div /> {/* spacer */}

              {/* Relationship */}
              <label className="text-sm font-medium">Relationship with A/C Holder</label>
              <input
                type="text"
                name="relationship"
                value={formData.relationship}
                onChange={handleChange}
                className="border border-black px-2 py-1 col-span-2"
              />
            </form>
          </div>

          {/* Buttons inside the border box */}
          <div className="p-4 border-t border-black flex justify-start gap-4">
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
              onClick={resetForm}
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
