import React from "react";
import { useState } from "react";
import { GrView } from "react-icons/gr";
import { CiTimer } from "react-icons/ci";
import { MdAccessTime } from "react-icons/md";

const Courses = () => {
  const [link, setLink] = useState("");
  const [scanCount, setScanCount] = useState(null);
  const [error, setError] = useState("");
  const [insights, setInsights] = useState("0");
  const [created,setCreated] = useState("yyyy-mm-dd");

  const fetchAnalytics = async () => {
    try {
      setError("");
      setScanCount(null);

      // Extract qrId from full URL
      const qrId = link.trim().split("/").pop();
      console.log(qrId);

      const response = await fetch(
        `https://qr-code-backend-b5c4.onrender.com/api/qr/userentry/${qrId}`
      );
      if (!response.ok) throw new Error("QR not found");

      const data = await response.json();

      console.log(data.data);
     setCreated(data.data.createdAt);
      setInsights(data.data.totalScans);
      
    } catch (err) {
      setError("Invalid QR link or error fetching analytics");
      
    }
  };

  return (
    <>
      <div className="max-w-md mx-auto p-6 bg-white shadow rounded-md">
        <h2 className="text-2xl font-semibold mb-4">QR Analytics</h2>
        <input
          type="text"
          value={link}
          onChange={(e) => setLink(e.target.value)}
          placeholder="Paste QR link (e.g., https://yourdomain.com/qr/abc123)"
          className="w-full px-4 py-2 border rounded mb-3"
        />
        <button
          onClick={fetchAnalytics}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          Get Analytics
        </button>

        {scanCount !== null && (
          <p className="mt-4 text-green-700 text-lg">
            📊 This QR has been scanned <strong>{scanCount}</strong> times.
          </p>
        )}

        {error && <p className="mt-4 text-red-600 font-medium">{error}</p>}
      </div>
      <div className="max-w-md mx-auto p-6 bg-white shadow rounded-md mt-10">
        <div className="flex gap-5 items-center justify-start">
          <GrView />
          {insights && <h1>{insights}</h1>}
        </div>
         <div className="flex gap-5 items-center justify-start">
          <MdAccessTime />
          {insights && <h1>{created}</h1>}
        </div>
      </div>
    </>
  );
};

export default Courses;
