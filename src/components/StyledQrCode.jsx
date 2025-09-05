// StyledQRCode.js
import React, { useEffect, useRef } from "react";
import QRCodeStyling from "qr-code-styling";

const StyledQRCode = ({ data, styleConfig, qrRef: externalQrRef }) => {
  const containerRef = useRef(null);
  const qrCode = useRef(null); // Will be re-created on every change

  useEffect(() => {
    // Clean up previous QR code
    if (containerRef.current) {
      containerRef.current.innerHTML = "";
    }

    // Create a new QR code instance
    qrCode.current = new QRCodeStyling({
      width: 200,
      height: 200,
      type: "canvas",
      data,
      ...styleConfig
    });

    // Append to DOM
    qrCode.current.append(containerRef.current);

    // Assign to external ref if provided
    if (externalQrRef) {
      externalQrRef.current = qrCode.current;
    }

    // Cleanup on unmount
    return () => {
      if (containerRef.current) {
        containerRef.current.innerHTML = "";
      }
    };
  }, [data, styleConfig, externalQrRef]);

  return <div ref={containerRef} />;
};

export default StyledQRCode;
