// History.jsx
import React, { useEffect, useState, useRef } from "react";
import styles from "../pages/dashboard.module.css";
import QRCode from "react-qr-code";
import { GrView } from "react-icons/gr";
import { FaEdit } from "react-icons/fa";
import { Link, useLocation, Outlet } from "react-router-dom";
import { FaExternalLinkAlt } from "react-icons/fa";

import StatiDynamic from "../components/StatiDynamic";
import UpdateForm from "../components/UpdateForm";
const History = () => {
    
  const [entries, setEntries] = useState([]);
  const [update, setUpdate] = useState("");
  const formRef = useRef(null);

  useEffect(() => {
    fetch("https://qr-code-backend-b5c4.onrender.com/api/qr/user/userentries/all", {
      credentials: "include", // needed for cookies if using JWT in cookie
    })
      .then((res) => res.json())
      .then((data) => {
        console.log("Fetched entries:", data.allEntries);
        setEntries(data.allEntries || []); // FIXED LINE
      })
      .catch((err) => console.error("Error fetching entries:", err));
  }, []);
  const handleEditBtn = (id) => {
    setUpdate(id);

    setTimeout(() => {
      formRef.current?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  };
  return (
    <div className={styles.updateset}>
      <div className={styles.list}>
        {entries.map((entry, index) => (
          <div className={styles.singleEntry}>
            <div className={styles.upperPart}>
              {entries && (
                <div>
                  <QRCode
                    value={`https://qr-code-backend-b5c4.onrender.com/api/qr/${entry.uniqueId}`}
                    size={100}
                  />
                </div>
              )}
            <div className="flex justify-center items-center gap-1 mt-2">
              <FaExternalLinkAlt className={styles.link} />
              <Link className={styles.link} to={`https://qr-code-backend-b5c4.onrender.com/api/qr/${entry.uniqueId}`}>See the qr Data</Link>
              
            </div>
            </div>
            <div className={styles.lowerPart}>
              <h1 className={styles.CreatedAt}>
                Created At :<br />
                {new Date(entry.createdAt).toLocaleString("en-IN", {
                  timeZone: "Asia/Kolkata",
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                  hour: "numeric",
                  minute: "2-digit",
                  hour12: true,
                })}
              </h1>
              <div className="flex gap-2 items-center justify-start">
                <GrView /> <h1>{entry.visitedHistory.length}</h1>
              </div>
            </div>
            <div className={styles.editBtn}>
              <FaEdit />
              <button
                className={styles.edit}
                onClick={() => handleEditBtn(entry.uniqueId)}
              >
                Edit
              </button>
            </div>
          </div>
        ))}
      </div>
      {update && (
        <div ref={formRef}>
          
          <div><UpdateForm unique={update}/></div>
        </div>
      )}
    </div>
  );
};

export default History;
