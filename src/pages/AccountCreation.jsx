'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';


export default function AccountCreationForm() {
  const { register, handleSubmit } = useForm();
  const [photo, setPhoto] = useState(null);
  const [signature, setSignature] = useState(null);
  const navigate = useNavigate();

  const onSubmit = (data) => {
  const requiredFields = [
    'accountOpening',
    'accountStatus',
    'customerStatus',
    'formId',
    'customerId',
    'type',
    'depositAmount',
    'donateNgo',
    'transactionMode',
    'receiptNo'
  ];

  const missingFields = requiredFields.filter((field) => !data[field]);

  if (missingFields.length > 0) {
    alert(`Please fill in all the required fields:\n- ${missingFields.join('\n- ')}`);
    return;
  }

  console.log('Form Data:', data);
  console.log('Photo:', photo);
  console.log('Signature:', signature);
  alert('Form submitted successfully!');
};


  return (
    <div className="min-h-screen p-4 bg-white flex justify-center items-start">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="w-full max-w-[1600px] border border-black rounded-lg p-6 text-xs"
      >
        <div className="grid grid-cols-6 gap-3">
          {/* Row 1 */}
          <div className="col-span-1">
            <label className="block text-sm font-medium mb-1">
              *A/c Opening
            </label>
            <select
              {...register("accountOpening")}
              className="w-full border border-black px-2 py-1"
            >
              <option value="" disabled>
                Select Account Type
              </option>
              <option value="Savings">Savings Account</option>
              <option value="Current">Current Account</option>
              <option value="Recurring">Recurring Deposit</option>
              <option value="Fixed">Fixed Deposit</option>
            </select>
          </div>

          <div className="col-span-2 flex items-center gap-2">
            <label>Fresh</label>
            <input type="radio" {...register("accountType")} value="Fresh" />
            <label>Renew</label>
            <input type="radio" {...register("accountType")} value="Renew" />
            <label>Others</label>
            <input type="radio" {...register("accountType")} value="Others" />
          </div>

          <div className="col-span-1">
            <label>*A/c Status</label>
            <select
              {...register("accountStatus")}
              className="w-full border border-black"
            />
          </div>

          <div className="col-span-1 flex items-center gap-1">
            <label>Interest on Maturity</label>
            <input type="checkbox" {...register("interestOnMaturity")} />
          </div>

          <div className="max-w-[360px] mx-auto col-span-6">
            <div className="grid grid-cols-5 border border-gray-300 rounded-md text-center text-xs">
              {[
                "Senior Citizen",
                "Bulk Deposit",
                "Scheme",
                "Non-callable",
                "Defence",
              ].map((label, i) => (
                <div
                  key={i}
                  className="flex flex-col items-center justify-between border-r border-gray-300 last:border-r-0 px-1 py-2"
                >
                  <div className="leading-snug h-[36px] flex items-center justify-center text-[10px] px-1 text-center break-words">
                    {label}
                  </div>
                  <input
                    type="checkbox"
                    className="mt-1"
                    {...register(`checkbox_${label}`)}
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Next Rows (Form Fields) */}
          <div>
            <label>Refer. FDtype</label>
            <select
              {...register("refFDType")}
              className="w-full border border-black"
            />
          </div>
          <div>
            <label>Refer. No</label>
            <input
              {...register("referNo")}
              className="w-full border border-black h-5"
            />
          </div>
          <div>
            <label>Opening Date</label>
            <input
              type="date"
              {...register("openingDate")}
              className="w-full border border-black"
            />
          </div>
          <div>
            <label>*Customer Status</label>
            <select
              {...register("customerStatus")}
              className="w-full border border-black h-5"
            />
          </div>
          <div>
            <label>DMA</label>
            <select
              {...register("dma")}
              className="w-full border border-black h-5"
            />
          </div>
          <div>
            <label>Executive</label>
            <input
              {...register("executive")}
              className="w-full border border-black h-5"
            />
          </div>

          <div>
            <label>Int. Transfer A/C type & No.</label>
            <select
              {...register("transferType")}
              className="w-full border border-black h-5"
            />
          </div>
          <div>
            <label>Account No</label>
            <input
              {...register("transferAccNo")}
              className="w-full border border-black h-5"
            />
          </div>
          <div>
            <label>Account Holder Name</label>
            <input
              {...register("transferAccName")}
              className="w-full border border-black h-5"
            />
          </div>

          <div>
            <label>Share Type</label>
            <select
              {...register("shareType")}
              className="w-full border border-black h-5"
            />
          </div>
          <div>
            <label>Name</label>
            <input
              {...register("name")}
              className="w-full border border-black h-5"
            />
          </div>
          <div>
            <label>PAN Number</label>
            <input
              {...register("pan")}
              className="w-full border border-black h-5"
            />
          </div>
          <div>
            <label>Share A/c No</label>
            <input
              value="990002252416"
              readOnly
              className="w-full border border-black bg-gray-200 h-5"
            />
          </div>
          <div>
            <label>Address</label>
            <textarea
              {...register("address")}
              className="w-full border border-black h-5"
            />
          </div>
          <div>
            <label>Adhaar Number</label>
            <input
              {...register("aadhaar")}
              className="w-full border border-black h-5"
            />
          </div>

          <div>
            <label>*Form ID</label>
            <input
              {...register("formId")}
              className="w-full border border-black h-5"
            />
          </div>
          <div>
            <label>*Customer ID</label>
            <input
              {...register("customerId")}
              className="w-full border border-black h-5"
            />
          </div>
          <div>
            <label>Phone</label>
            <input
              {...register("phone")}
              className="w-full border border-black h-5"
            />
          </div>
          <div>
            <label>Date of Birth</label>
            <input
              type="date"
              {...register("dob")}
              className="w-full border border-black"
            />
          </div>
          <div>
            <label>Gender</label>
            <input
              {...register("gender")}
              className="w-full border border-black"
            />
          </div>
          <div>
            <label>Age</label>
            <input
              {...register("age")}
              className="w-full border border-black h-5"
            />
          </div>

          <div>
            <label>Major/Minor</label>
            <input
              {...register("majorMinor")}
              className="w-full border border-black h-5"
            />
          </div>
          <div>
            <label>*Type</label>
            <select
              {...register("type")}
              className="w-full border border-black h-5"
            />
          </div>

          {/* Deposit Period (Aligned 3 Boxes) */}
          <div className="col-span-2">
            <label className="block text-sm">*Deposit Period (YY/MM/DD)</label>
            <div className="flex gap-2">
              <input
                {...register("depositYear")}
                placeholder="YY"
                className="w-10 h-10 border border-gray-400 text-center rounded-sm text-xs"
              />
              <input
                {...register("depositMonth")}
                placeholder="MM"
                className="w-10 h-10 border border-gray-400 text-center rounded-sm text-xs"
              />
              <input
                {...register("depositDay")}
                placeholder="DD"
                className="w-10 h-10 border border-gray-400 text-center rounded-sm text-xs"
              />
            </div>
          </div>

          <div>
            <label>Rate of Interest</label>
            <input
              {...register("interestRate")}
              className="w-full border border-black h-5"
            />
          </div>

          <div>
            <label>*Deposit Amount</label>
            <input
              {...register("depositAmount")}
              className="w-full border border-black h-5"
            />
          </div>
          <div>
            <label>Interest Amount</label>
            <input
              {...register("interestAmount")}
              className="w-full border border-black h-5"
            />
          </div>
          <div>
            <label>Maturity Amount</label>
            <input
              {...register("maturityAmount")}
              className="w-full border border-black h-5"
            />
          </div>
          <div>
            <label>Int. Calculation Type</label>
            <input
              {...register("intCalcType")}
              className="w-full border border-black h-5"
            />
          </div>
          <div>
            <label>Maturity Date</label>
            <input
              type="date"
              {...register("maturityDate")}
              className="w-full border border-black h-5"
            />
          </div>
          <div>
            <label>Scroll Date</label>
            <input
              type="date"
              {...register("scrollDate")}
              className="w-full border border-black h-5"
            />
          </div>

          <div>
            <label>Maturity Alert</label>
            <select
              {...register("maturityAlert")}
              className="w-full border border-black h-5"
            />
          </div>
          <div>
            <label>Auto Renewal</label>
            <select
              {...register("autoRenewal")}
              className="w-full border border-black h-5"
            />
          </div>
          <div>
            <label>*Donate to NGO</label>
            <select
              {...register("donateNgo")}
              className="w-full border border-black h-5"
            />
          </div>
          <div>
            <label>*Mode of Transaction</label>
            <select
              {...register("transactionMode")}
              className="w-full border border-black h-5"
            />
          </div>
          <div>
            <label>Transaction Number</label>
            <input
              {...register("txnNo")}
              className="w-full border border-black h-5"
            />
          </div>
          <div>
            <label>Special Interest</label>
            <input
              {...register("specialInterest")}
              className="w-full border border-black h-5"
            />
          </div>

          <div>
            <label>Particular</label>
            <input
              {...register("particular")}
              className="w-full border border-black h-5"
            />
          </div>
          <div>
            <label>*Receipt Number</label>
            <input
              {...register("receiptNo")}
              className="w-full border border-black h-5"
            />
          </div>
          <div>
            <label>Photo</label>
            <input type="file" onChange={(e) => setPhoto(e.target.files[0])} />
          </div>
          <div>
            <label>Signature</label>
            <input
              type="file"
              onChange={(e) => setSignature(e.target.files[0])}
            />
          </div>
        </div>
        {/* Buttons */}
        <div className="mt-6 flex justify-start gap-4">
          <button
            type="submit"
            className="bg-blue-900 text-white px-4 py-2 rounded"
          >
            Save
          </button>
          <button
            type="submit"
            className="bg-green-600 text-white px-4 py-2 rounded"
            onClick={() => navigate("/nominee-details")}
          >
            Next
          </button>
          <button type="button" className="bg-gray-300 px-4 py-2 rounded">
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}
