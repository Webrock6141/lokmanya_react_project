import { useState } from 'react';

const ChangePassword = () => {
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (newPassword !== confirmPassword) {
      alert("New passwords do not match");
      return;
    }

    // Call your API here to update password
    alert("Password changed successfully!");
  };

  return (
    <div className="max-w-md mx-auto mt-10 p-6 bg-white shadow border rounded">
      <h2 className="text-lg font-bold text-blue-900 border-b border-black pb-2 mb-4">Change Password</h2>
      <form onSubmit={handleSubmit} className="space-y-4 text-sm">
        <div>
          <label>Current Password</label>
          <input
            type="password"
            className="w-full border px-3 py-2"
            value={currentPassword}
            onChange={(e) => setCurrentPassword(e.target.value)}
            required
          />
        </div>
        <div>
          <label>New Password</label>
          <input
            type="password"
            className="w-full border px-3 py-2"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            required
          />
        </div>
        <div>
          <label>Confirm New Password</label>
          <input
            type="password"
            className="w-full border px-3 py-2"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            required
          />
        </div>
        <button
          type="submit"
          className="bg-blue-900 text-white px-6 py-2 rounded"
        >
          Change Password
        </button>
      </form>
    </div>
  );
};

export default ChangePassword;
