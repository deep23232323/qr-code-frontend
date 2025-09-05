import React from "react";
import { useState,useRef,useEffect } from "react";
import { FaImage } from "react-icons/fa";
import QRCode from "react-qr-code";
import StyledQRCode from "./StyledQrCode";
import QRCodeStyling from "qr-code-styling";




import styles from "../pages/dashboard.module.css";
const StatiDynamic = ({
  inputText,
  response,
  imageAddBtn,
  qrType,
  handleQrType,
  inputVal,
  handleDynamicInput,
  qrDesigns,
}) => {
  const [selectedDesign, setSelectedDesign] = useState("default");

  const [text, setText] = useState("");
  const [qrValue, setQrValue] = useState("");
  const [inputs, setInputs] = useState([]);
   const qrInstanceRef = useRef(null);
   const styledQrRef = useRef(null);
 const designKeys = Object.keys(qrDesigns);
    useEffect(() => {
       designKeys.forEach((key) => {
         const qrCode = new QRCodeStyling({
           width: 50,
           height: 50,
           data: "https://example.com", // sample data for preview
           ...qrDesigns[key],
         });
   
         const container = document.getElementById(`preview-${key}`);
         if (container && container.childNodes.length === 0) {
           qrCode.append(container);
         }
       });
     }, [designKeys, qrDesigns]);
   

     const handleDownload = () => {
    if (styledQrRef.current) {
      styledQrRef.current.download({
        name: "qr-code",
        extension: "png", // because you're using canvas
      });
    } else {
      alert("QR code is not ready.");
    }
  };
  const generateQR = (e) => {
    e.preventDefault();
    if (text.trim() !== "") {
      setQrValue(text);
    }

    inputVal(text);
  };
  
  const handleAddInput = () => {
    setInputs([...inputs, { key: "", value: "" }]);
  };
  const handleInputChange = (index, field, value) => {
    const newInputs = [...inputs];
    newInputs[index][field] = value;
    setInputs(newInputs);
    handleDynamicInput(newInputs);
  };
  return (
    <div>
      <div className={styles.buttons}>
        <button
          type="button"
          onClick={handleQrType}
          className={styles.Staticbtn}
        >
          Static QR
        </button>
        <button
          type="button"
          onClick={handleQrType}
          className={styles.Dynamicbtn}
        >
          Dynamic QR
        </button>
      </div>

      <div style={{ marginTop: "40px" }}>
        {qrType === "static" && (
          <div className={styles.container}>
            <div className={styles.card}>
              <h1 className={styles.title}>Generate Static QR</h1>

              <input
                type="text"
                className={styles.input}
                placeholder="Enter any URL or text"
                value={text}
                onChange={(e) => setText(e.target.value)}
              />
              {inputText && (
                <div className=" md:hidden">
                  <div className="flex md:hidden flex-col justify-center items-center">
                    
                     <StyledQRCode className="qr-svg" data={inputText} styleConfig={qrDesigns[selectedDesign]}
                      qrRef={styledQrRef} />
                    <p style={{ marginTop: "10px", color: "#636e72" }}>
                      Preview
                    </p>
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

                        {/* QR preview */}
                        <div style={{marginBottom: "30px"}}
                          id={`preview-${key}`}
                          className="w-15 h-15 mx-auto "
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
              <button
                type="button"
                className={styles.button}
                onClick={generateQR}
              >
                Generate QR
              </button>
            </div>
          </div>
        )}
        {qrType === "dynamic" && (
          <div>
            {response && <div className={styles.message}>{response}</div>}
            <div className={styles.Addbtn}>
              <button onClick={handleAddInput} className={styles.addd}>
                + Add Key-Value Pair
              </button>
              <div className={styles.addd} onClick={imageAddBtn}>
                <FaImage />
                <button type="button">Add Img Input</button>
              </div>
            </div>

            {inputs.map((input, index) => (
              <div key={index} className={styles.inputPair}>
                <input
                  type="text"
                  placeholder="Key"
                  value={input.key}
                  onChange={(e) =>
                    handleInputChange(index, "key", e.target.value)
                  }
                  className={styles.inputleft}
                />

                <input
                  type="text"
                  placeholder="Value"
                  value={input.value}
                  onChange={(e) =>
                    handleInputChange(index, "value", e.target.value)
                  }
                  className={styles.inputright}
                />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default StatiDynamic;
