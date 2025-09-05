import React, { useState, useRef, useEffect } from 'react';
import axios from 'axios';
import { Link, useLocation, Outlet } from "react-router-dom";

import "./UpdateForm.css"
const UpdateForm = ({ unique }) => {
  const [fields, setFields] = useState([]);
  const [images, setImages] = useState([]);
  const [imageDescriptions, setImageDescriptions] = useState([]);
  const [uniqueId, setUniqueId] = useState(null);
  const formRef = useRef(null);
  const [message,setMessage] = useState("")
  const [link , setLink] = useState("");

  // Auto-scroll to form on uniqueId change
  useEffect(() => {
    if (unique) {
      setUniqueId(unique);
      setTimeout(() => {
        formRef.current?.scrollIntoView({ behavior: 'smooth' });
      }, 200);
    }
  }, [unique]);

  const handleAddField = () => {
    setFields([...fields, { key: '', value: '' }]);
  };

  const handleFieldChange = (index, type, value) => {
    const newFields = [...fields];
    newFields[index][type] = value;
    setFields(newFields);
  };

  const handleAddImage = () => {
    setImages([...images, null]);
    setImageDescriptions([...imageDescriptions, '']);
  };

  const handleImageChange = (index, file) => {
    const newImages = [...images];
    newImages[index] = file;
    setImages(newImages);
  };

  const handleImageDescChange = (index, value) => {
    const newDescs = [...imageDescriptions];
    newDescs[index] = value;
    setImageDescriptions(newDescs);
  };

  const handleSubmit = async () => {
    if (!unique) return alert("Unique ID missing!");

   const userDataArray = fields
  .filter(f => f.key.trim())
  .map(f => ({ key: f.key.trim(), value: f.value.trim() }));

    const formData = new FormData();
    formData.append('uniqueId', unique);
    formData.append('userData', JSON.stringify(userDataArray));

    images.forEach((img, index) => {
      if (img) formData.append('images', img); // multiple files under same field
    });

    formData.append('imageDescription', JSON.stringify(imageDescriptions));

    try {
      const res = await axios.put('https://qr-code-backend-b5c4.onrender.com/api/qr/update', formData, {
        withCredentials: true,
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      setMessage("Update QR Data SUccessfull")
      console.log(res.data);
    } catch (err) {
      console.error(err);
      setMessage("Update Failed")
    }
  };

  return (
      <div ref={formRef} className="form-container">
       
      <h2 className="form-title">Update Entry: {uniqueId || 'No ID'}</h2>
         {message && (
          <div className='entry'><p>{message}</p></div>
        )}
      <div className="button-group">
        <button onClick={handleAddField}>Add Field</button>
        <button onClick={handleAddImage}>Add Image</button>
      </div>

      <div>
        <h3 className="section-title">Key-Value Fields</h3>
        {fields.map((field, i) => (
          <div key={i} className="field-row">
            <input
              type="text"
              placeholder="Key"
              value={field.key}
              onChange={(e) => handleFieldChange(i, 'key', e.target.value)}
            />
            <input
            
              type="text"
              placeholder="Value"
              value={field.value}
              onChange={(e) => handleFieldChange(i, 'value', e.target.value)}
            />
          </div>
        ))}
      </div>

      <div>
        <h3 className="section-title">Images</h3>
        {images.map((img, i) => (
          <div key={i} className="image-row">
            <input className='w-full'
              type="file"
              onChange={(e) => handleImageChange(i, e.target.files[0])}
            />
            <input
            className='w-full '
              type="text"
              placeholder="Image Description"
              value={imageDescriptions[i]}
              onChange={(e) => handleImageDescChange(i, e.target.value)}
            />
          </div>
        ))}
      </div>
          {message && (
            <div className='entry'>
              <Link to={`https://qr-code-backend-b5c4.onrender.com/api/qr/${uniqueId}`}>See the qr Data</Link>
            </div> 
          )}
      <div className="submit-container">
        <button onClick={handleSubmit} className="submit-button">
          Submit Update
        </button>
      </div>
    </div>
  );
};

export default UpdateForm;
