import React, { useState,useEffect } from "react";

const ResendVerification = ({email: propsemail, clearServerMessage}) => {
    
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

   useEffect(() => {
    if (propsemail) {
      setEmail(propsemail);
    }
  }, [propsemail]);


  const handleResend = async () => {
      
  if (clearServerMessage) clearServerMessage(); 

    console.log("clicked")
    console.log(email);
    if (!email) {
      setMessage("Please enter your email.");
      return;
    }

    setLoading(true);
    setMessage("");

    try {
      const res = await fetch("https://qr-code-backend-b5c4.onrender.com/api/auth/user/email/resend-verification", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email }),
      });

      const data = await res.json();

      if (!res.ok) {
        setMessage(data.message || "Something went wrong.");
      } else {
        setMessage(data.message);
      }
    } catch (err) {
      setMessage("Failed to resend email. Try again later.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: 400, margin: "auto", padding: 5 }}>
     
      <button
      type="button"
        onClick={handleResend}
        disabled={loading}
        style={{ padding: "1px", width: "100%", cursor: "pointer" }}
      >
        {loading ? "Resending..." : "Resend Email"}
      </button>
      {message && <p >{message}</p>}
    </div>
  );
};

export default ResendVerification;
