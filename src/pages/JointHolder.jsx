'use client';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function JointHolderDetails() {
  const [formData, setFormData] = useState({
    customerId: '',
    customerName: '',
    address: '',
    phoneNo: '',
    emailId: '',
    occupation: '',
    dob: '',
    gender: '',
  });

  const [jointHolders, setJointHolders] = useState([]);
  const [editIndex, setEditIndex] = useState(null);
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const validateForm = () => {
    const requiredFields = ['customerId', 'customerName', 'address', 'phoneNo', 'emailId', 'occupation', 'dob', 'gender'];
    for (let field of requiredFields) {
      if (!formData[field]) {
        alert(`Please fill out the ${field} field`);
        return false;
      }
    }
    return true;
  };

  const handleAdd = () => {
    if (!validateForm()) return;

    if (editIndex !== null) {
      const updated = [...jointHolders];
      updated[editIndex] = formData;
      setJointHolders(updated);
      setEditIndex(null);
    } else {
      setJointHolders([...jointHolders, formData]);
    }
    resetForm();
  };

  const handleModify = (index) => {
    setFormData(jointHolders[index]);
    setEditIndex(index);
  };

  const handleRemove = (index) => {
    const updated = [...jointHolders];
    updated.splice(index, 1);
    setJointHolders(updated);
    if (editIndex === index) {
      resetForm();
      setEditIndex(null);
    }
  };

  const handleSave = () => {
    if (!validateForm()) return;
    alert("Data saved successfully!");
  };

  const handleNext = () => {
    if (!validateForm()) return;
    navigate('/next-page');
  };

  const resetForm = () => {
    setFormData({
      customerId: '',
      customerName: '',
      address: '',
      phoneNo: '',
      emailId: '',
      occupation: '',
      dob: '',
      gender: '',
    });
  };

  return (
    <div className="p-4 bg-white shadow border rounded-md">
      <h2 className="text-xl font-semibold text-blue-900 border-b border-black pb-2 mb-4">
        Joint Holder Details
      </h2>

      <div className="grid grid-cols-4 gap-4 text-sm">
        {[
          "customerId",
          "customerName",
          "address",
          "phoneNo",
          "emailId",
          "occupation",
        ].map((field) => (
          <div key={field}>
            <label className="capitalize">
              {field.replace(/([A-Z])/g, " $1")}
            </label>
            <input
              name={field}
              value={formData[field]}
              onChange={handleChange}
              className="w-full border h-8 px-2 border-black"
              required
            />
          </div>
        ))}
        <div>
          <label>Date of Birth</label>
          <input
            type="date"
            name="dob"
            value={formData.dob}
            onChange={handleChange}
            className="w-full border h-8 px-2 border-black"
            required
          />
        </div>

        <div>
          <label>Gender</label>
          <select
            name="gender"
            value={formData.gender}
            onChange={handleChange}
            className="w-full border h-8 px-2 border-black"
            required
          >
            <option value="">Select</option>
            <option>Male</option>
            <option>Female</option>
            <option>Other</option>
          </select>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex gap-2 mt-4">
        <button
          onClick={handleAdd}
          className="bg-blue-900 text-white px-4 py-1 rounded"
        >
          {editIndex !== null ? "Update" : "Add"}
        </button>
        <button
          onClick={resetForm}
          className="bg-gray-500 text-white px-4 py-1 rounded"
        >
          Clear
        </button>
      </div>

      {/* Table */}
      <div className="mt-6 overflow-x-auto">
        <table className="min-w-full border text-sm">
          <thead>
            <tr className="bg-gray-700 text-white">
              {[
                "Customer ID",
                "Customer Name",
                "Address",
                "Phone No",
                "Email-Id",
                "Occupation",
                "Date of Birth",
                "Gender",
                "Actions",
              ].map((header) => (
                <th key={header} className="border px-2 py-1">
                  {header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {jointHolders.map((holder, index) => (
              <tr key={index} className="text-center">
                {Object.keys(holder).map((key) => (
                  <td key={key} className="border px-2 py-1">
                    {holder[key]}
                  </td>
                ))}
                <td className="border px-2 py-1 space-x-1">
                  <button
                    onClick={() => handleModify(index)}
                    className="bg-yellow-500 text-white px-2 py-0.5 rounded text-xs"
                  >
                    Modify
                  </button>
                  <button
                    onClick={() => handleRemove(index)}
                    className="bg-red-600 text-white px-2 py-0.5 rounded text-xs"
                  >
                    Remove
                  </button>
                </td>
              </tr>
            ))}
            {jointHolders.length === 0 && (
              <tr>
                <td colSpan={9} className="text-center py-2 text-gray-500">
                  No joint holders added.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Final Buttons */}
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
          onClick={handleNext}
        >
          Next
        </button>
        <button
          type="button"
          className="bg-gray-300 px-6 py-2 rounded"
          onClick={() => navigate("/introduced-by")}
        >
          Cancel
        </button>
      </div>
    </div>
  );
}
