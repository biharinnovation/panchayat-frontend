import React, { useState } from "react";

const StaffLogin = () => {
  const [loginId, setLoginId] = useState("");
  const [password, setPassword] = useState("");
  const [type, setType] = useState("");
  const [captcha, setCaptcha] = useState("");
  const [generatedCaptcha, setGeneratedCaptcha] = useState(generateCaptcha());

  function generateCaptcha() {
    return Math.random().toString(36).substring(2, 8).toUpperCase();
  }

  const handleLogin = () => {
    if (captcha !== generatedCaptcha) {
      alert("Invalid CAPTCHA code");
      setGeneratedCaptcha(generateCaptcha());
      return;
    }
    alert("Login successful!");
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
      <div className="bg-white p-6 rounded-2xl shadow-lg w-96">
        <h2 className="text-green-700 text-2xl font-bold text-center">Staff LogIn</h2>
        <div className="mt-4">
          <label className="block text-sm font-semibold">Login ID</label>
          <input
            type="text"
            className="w-full p-2 border rounded mt-1"
            value={loginId}
            onChange={(e) => setLoginId(e.target.value)}
          />
        </div>
        <div className="mt-3">
          <label className="block text-sm font-semibold text-red-600">Password</label>
          <input
            type="password"
            className="w-full p-2 border rounded mt-1"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>
        <div className="mt-3">
          <label className="block text-sm font-semibold">Type</label>
          <select
            className="w-full p-2 border rounded mt-1"
            value={type}
            onChange={(e) => setType(e.target.value)}
          >
            <option value="">Select...</option>
            <option value="admin">Admin</option>
            <option value="staff">Staff</option>
          </select>
        </div>
        <div className="mt-3">
          <label className="block text-sm font-semibold">Captcha Code</label>
          <div className="flex items-center">
            <div className="bg-gray-200 px-4 py-2 text-lg font-bold tracking-wider">{generatedCaptcha}</div>
            <button
              className="ml-2 px-2 py-1 text-sm bg-gray-300 rounded"
              onClick={() => setGeneratedCaptcha(generateCaptcha())}
            >
              Refresh
            </button>
          </div>
          <input
            type="text"
            className="w-full p-2 border rounded mt-1"
            placeholder="Enter captcha code"
            value={captcha}
            onChange={(e) => setCaptcha(e.target.value)}
          />
        </div>
        <div className="mt-4 flex gap-2">
          <button
            className="w-full bg-green-600 text-white py-2 rounded"
            onClick={handleLogin}
          >
            Login
          </button>
          <button className="w-full bg-red-600 text-white py-2 rounded">Cancel</button>
        </div>
      </div>
    </div>
  );
};

export default StaffLogin;
