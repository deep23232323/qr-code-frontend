import React, { useState, useEffect, useRef } from "react";
import styles from "./dashboard.module.css";
import StatiDynamic from "../components/StatiDynamic";
import QRCode from "react-qr-code";
import axios from "axios";
import { FaExternalLinkAlt } from "react-icons/fa";
import { Link, useLocation, Outlet } from "react-router-dom";
import HowItWorks from "../components/HowToCreate";
import StyledQRCode from "../components/StyledQrCode";
import QRCodeStyling from "qr-code-styling";

const qrDesigns = {
  default: {
    dotsOptions: { type: "square", color: "#000000" },
    backgroundOptions: { color: "#ffffff" },
    cornersSquareOptions: { type: "square", color: "#000000" },
    cornersDotOptions: { type: "square", color: "#000000" },
  },
  classic: {
    dotsOptions: { type: "dots", color: "#000" },
    backgroundOptions: { color: "#fff" },
  },
  funky: {
    dotsOptions: { type: "rounded", color: "#1a237e" },
    backgroundOptions: { color: "#ffffff" },
    cornersSquareOptions: { type: "extra-rounded", color: "#1a237e" },
    cornersDotOptions: { type: "dot", color: "#1a237e" },
  },
  elegant: {
    dotsOptions: { type: "classy", color: "#3f51b5" },
    backgroundOptions: { color: "#f3e5f5" },
    cornersSquareOptions: { type: "dot", color: "#3f51b5" },
    cornersDotOptions: { type: "dot", color: "#3f51b5" },
  },

  sunset: {
    dotsOptions: {
      type: "rounded",
      color: "#ff5f6d",
      gradient: {
        type: "linear",
        rotation: 45,
        colorStops: [
          { offset: 0, color: "#ff5f6d" },
          { offset: 1, color: "#ff9966" }, // darker than #ffc371
        ],
      },
    },
    backgroundOptions: { color: "#ffffff" },
    cornersSquareOptions: { type: "dot", color: "#ff5f6d" },
    cornersDotOptions: { type: "dot", color: "#ff9966" },
  },

  // 🔥 Another design inspired by your sample
  modern: {
    dotsOptions: { type: "rounded", color: "#000000" },
    backgroundOptions: { color: "#ffffff" },
    cornersSquareOptions: { type: "extra-rounded", color: "#f4b400" },
    cornersDotOptions: { type: "dot", color: "#f4b400" },
    imageOptions: { crossOrigin: "anonymous", margin: 10 },
  },
};

const Dashboard = () => {
  const [qrData, setQrData] = useState("https://example.com");
  const [selectedDesign, setSelectedDesign] = useState("default");
  const [staticFlag, setStaticFlag] = useState(true);
  const [dynamicFlag, setDynamicFlag] = useState(false);
  const [inputText, setinputText] = useState("");
  const [qrType, setQrType] = useState("static");
  const [DynamicQR, setDynamicQR] = useState([]);
  const [qrValue, setQrValue] = useState("");
  const [imageInputs, setImageInputs] = useState([]);
  const [response, setResponse] = useState("");
  const [description, setDescription] = useState([]);
  const qrRef = useRef();
  const desktopQrRef = useRef(null);
  const mobileQrRef = useRef(null);

  const designKeys = Object.keys(qrDesigns);

  const styledQrRef = useRef(null);
  const staticBr = useRef(null);

  useEffect(() => {
    const containers = document.querySelectorAll(".preview-box");

    containers.forEach((container) => {
      const key = container.getAttribute("data-key");

      // Prevent re-rendering multiple times
      if (container.childNodes.length === 0 && qrDesigns[key]) {
        const qrCode = new QRCodeStyling({
          width: 80,
          height: 80,
          data: "https://example.com",
          ...qrDesigns[key],
        });

        qrCode.append(container);
      }
    });
  }, [qrDesigns, designKeys]);

  const handleDownload = () => {
    const mobileEl = document.querySelector(".qr-mobile");
    const desktopEl = document.querySelector(".qr-desktop");
    const styledEl = document.querySelector(".qr-styled");

    let activeQR = null;

    if (mobileEl && window.getComputedStyle(mobileEl).display !== "none") {
      activeQR = mobileQrRef.current;
    } else if (
      desktopEl &&
      window.getComputedStyle(desktopEl).display !== "none"
    ) {
      activeQR = desktopQrRef.current;
    } else if (
      styledEl &&
      window.getComputedStyle(styledEl).display !== "none"
    ) {
      activeQR = styledQrRef.current;
    }

    if (activeQR) {
      activeQR.download({
        name: "qr-code",
        extension: "png",
      });
    } else {
      alert("No visible QR code found to download.");
    }
  };

  const handleDescription = (index, value) => {
    const updated = [...description];
    updated[index] = value;
    setDescription(updated);
    console.log(updated);
  };

  const handleTypeQr = (event) => {
    if (event.target.innerHTML === "Dynamic QR") {
      setDynamicFlag(true);
      setStaticFlag(false);
      console.log("Dynamic selected", true);
      setQrType("dynamic");
      setinputText("");
    } else if (event.target.innerHTML === "Static QR") {
      setStaticFlag(true);
      setDynamicFlag(false);
      console.log("Static selected", true);
      setQrType("static");
      setQrValue("");
      setDynamicQR("");
    }
  };
  const imageAddBtn = () => {
    setImageInputs([...imageInputs, { img: "" }]);
    console.log(imageInputs.length);
  };
  const inputVal = (text) => {
    setinputText(text);
  };
  const handleDynamicInput = (DynamicInput) => {
    setDynamicQR(DynamicInput);
  };
  const handleDynamibbtn = () => {
    generateDynamicQR();
  };
  const generateDynamicQR = async () => {
    const randomNumber = Math.floor(Math.random() * 999999);
    const link = `https://qr-code-backend-b5c4.onrender.com/api/qr/${randomNumber}`;
    console.log(link);
    console.log("dynamic ", DynamicQR);
    setQrValue(link);
    console.log();
    if (DynamicQR.length < 1 || DynamicQR[0].key == "") {
      setResponse("please enter the data");
    } else {
      const formData = new FormData();

      formData.append("uniqueId", randomNumber);
      formData.append("userData", JSON.stringify(DynamicQR));
      formData.append("imageDescription", JSON.stringify(description)); // e.g., { name, age, branch }

      // Append each image file
      imageInputs.forEach((imgObj) => {
        if (imgObj && imgObj.file) {
          formData.append("images", imgObj.file);
        }
      });

      try {
        const res = await axios.post(
          "https://qr-code-backend-b5c4.onrender.com/api/qr",
          formData,
          {
            withCredentials: true,
            headers: {
              "Content-Type": "multipart/form-data",
            },
          }
        );
        console.log("✅ Upload Success:", res.data);
        setResponse("QR Generated Successfully");
      } catch (error) {
        console.error("❌ Upload Error:", error);

        if (error.response) {
          console.log(
            "📡 Server responded with status:",
            error.response.status
          );
          console.log("📨 Server response data:", error.response.data);
        } else if (error.request) {
          console.log(
            "📭 Request made but no response received:",
            error.request
          );
        } else {
          console.log("🧨 Error setting up request:", error.message);
        }

        alert("Failed to submit QR data.");
      }
    }
  };
  const handleImageChange = (index, file) => {
    const preview = URL.createObjectURL(file);
    const newImage = { file, preview };

    setImageInputs((prevImages) => {
      const updatedImages = [...prevImages];
      updatedImages[index] = newImage;
      return updatedImages;
    });
  };

  return (
    <div className="flex flex-col ">
      <div className={styles.container2}>
        <div className={styles.leftCont}>
          <StatiDynamic
            qrDesigns={qrDesigns}
            downloadQR={handleDownload}
            inputText={inputText}
            response={response}
            imageAddBtn={imageAddBtn}
            handleDynamicInput={handleDynamicInput}
            qrType={qrType}
            inputVal={inputVal}
            handleQrType={handleTypeQr}
          />
          {imageInputs && (
            <div className={styles.Imagei}>
              {imageInputs.map((input, index) => (
                <div>
                  <input
                    className={styles.imageInput}
                    key={index}
                    type="file"
                    accept="image/*"
                    onChange={(e) =>
                      handleImageChange(index, e.target.files[0])
                    }
                  />
                  <input
                    className={styles.imagedesc}
                    type="text"
                    placeholder={`${index + 1}. image description`}
                    value={description[index] || ""}
                    onChange={(event) =>
                      handleDescription(index, event.target.value)
                    }
                  />
                </div>
              ))}
            </div>
          )}
          {dynamicFlag && (
            <div>
              {qrValue && DynamicQR.length > 0 && (
                <div className="flex md:hidden flex-col justify-center items-center">
                  <div className="qr-desktop">
                    <StyledQRCode
                      key={selectedDesign}
                      data={qrValue}
                      styleConfig={qrDesigns[selectedDesign]}
                      qrRef={desktopQrRef}
                    />
                  </div>

                  <p style={{ marginTop: "10px", color: "#636e72" }}>Preview</p>
                  <div className={styles.qrLink}>
                    <FaExternalLinkAlt />

                    <Link to={qrValue}>See the qr Data</Link>
                  </div>

                  <div
                    className="flex gap-4 flex-wrap align-middle justify-center"
                    style={{ width: "400px" }}
                  >
                    {designKeys.map((key, index) => (
                      <div
                        key={key}
                        onClick={() => setSelectedDesign(key)}
                        className={`cursor-pointer border rounded-lg p-2 ${
                          selectedDesign?.key === key
                            ? "border-blue-500"
                            : "border-gray-300"
                        }`}
                      >
                        {/* Name */}
                        <h4 className="text-sm text-center mb-1">
                          {index + 1}. {key}
                        </h4>

                        {/* QR preview */}
                        <div
                          id={`preview-${key}`}
                          className="w-15 h-15 mx-auto"
                        ></div>
                      </div>
                    ))}
                  </div>
                  <button className={styles.buttonani} onClick={handleDownload}>
                    Download QR
                  </button>
                </div>
              )}

              <div className={styles.dunamibbtn}>
                <button type="button" onClick={handleDynamibbtn}>
                  Generate QR
                </button>
              </div>
            </div>
          )}
        </div>

        <div className={styles.rightCont}>
          <div className={styles.pre}>
            <h1>Preview</h1>
          </div>

          {inputText && (
            <div className="flex flex-col justify-center items-center">
              <div
                ref={qrRef}
                style={{
                  marginTop: "40px",
                  padding: "20px",
                  display: "flex",
                  flexDirection: "column",
                  borderRadius: "8px",
                  justifyContent: "center",
                  alignItems: "center",
                }}
              >
                <div className="qr-styled">
                  <StyledQRCode
                    key={selectedDesign}
                    data={inputText}
                    styleConfig={qrDesigns[selectedDesign]}
                    qrRef={styledQrRef}
                  />
                </div>
                <p style={{ marginTop: "10px", color: "#636e72" }}>Preview</p>

                <div className="flex gap-4 flex-wrap align-middle justify-center">
                  {designKeys.map((key, index) => (
                    <div
                      key={key}
                      onClick={() => setSelectedDesign(key)}
                      className={`cursor-pointer border rounded-lg p-2 ${
                        selectedDesign?.key === key
                          ? "border-blue-500"
                          : "border-gray-300"
                      }`}
                    >
                      {/* Name */}
                      <h4 className="text-sm text-center mb-1">
                        {index + 1}. {key}
                      </h4>

                      {/* QR preview (DOM target) */}
                      <div
                        className="preview-box w-20 h-20 mx-auto"
                        data-key={key}
                      ></div>
                    </div>
                  ))}
                </div>
              </div>

              <button className={styles.buttonani} onClick={handleDownload}>
                Download QR
              </button>
            </div>
          )}
          {DynamicQR && (
            <div className={styles.preview}>
              <ul>
                {DynamicQR.map((item, index) => (
                  <li key={index}>
                    <strong>{item.key}</strong>: {item.value}
                  </li>
                ))}
              </ul>
              {imageInputs.length > 0 && (
                <div className={styles.preview}>
                  <h3>Uploaded Images</h3>
                  <div
                    style={{
                      display: "flex",
                      flexWrap: "wrap",
                      gap: "10px",
                      justifyConten: "center",
                      alignItems: "center",
                    }}
                  >
                    {imageInputs.map((input, index) =>
                      input?.preview ? (
                        <div>
                          <img
                            key={index}
                            src={input.preview}
                            alt={`preview-${index}`}
                            style={{ maxHeight: "100px", borderRadius: "6px" }}
                          />
                        </div>
                      ) : null
                    )}
                  </div>
                </div>
              )}
            </div>
          )}

          {qrValue && DynamicQR.length > 0 && (
            <div
              style={{
                marginTop: "100px",
                padding: "20px",
                display: "flex",
                flexDirection: "column",
                borderRadius: "8px",
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              <div className="qr-mobile">
                <StyledQRCode
                  key={selectedDesign}
                  data={qrValue}
                  styleConfig={qrDesigns[selectedDesign]}
                  qrRef={mobileQrRef}
                />
              </div>
              <p style={{ marginTop: "10px", color: "#636e72" }}>Preview</p>
              <div className={styles.qrLink}>
                <FaExternalLinkAlt />

                <Link to={qrValue}>See the qr Data</Link>
              </div>
              <div>
                <div className="flex gap-4 flex-wrap">
                  {designKeys.map((key, index) => (
                    <div
                      key={key}
                      onClick={() => setSelectedDesign(key)}
                      className={`cursor-pointer border rounded-lg p-2 ${
                        selectedDesign?.key === key
                          ? "border-blue-500"
                          : "border-gray-300"
                      }`}
                    >
                      {/* Name */}
                      <h4 className="text-sm text-center mb-1">
                        {index + 1}. {key}
                      </h4>

                      {/* QR preview (DOM target) */}
                      <div
                        className="preview-box w-20 h-20 mx-auto"
                        data-key={key}
                      ></div>
                    </div>
                  ))}
                </div>
              </div>
              <button
                className={styles.buttonani}
                onClick={handleDownload}
                type="button"
              >
                Download QR
              </button>
            </div>
          )}
        </div>
      </div>
      <div>
        <HowItWorks />
      </div>
    </div>
  );
};

export default Dashboard;
