import React, { useRef, useState } from 'react';
import Webcam from "react-webcam";
import axios from 'axios';

const FaceCapture = () => {
  const webcamRef = useRef(null);
  const [emotion, setEmotion] = useState('');

  const capture = async () => {
    const imageSrc = webcamRef.current.getScreenshot();
    const base64Data = imageSrc.split(',')[1]; // Remove data:image/jpeg;base64,

    try {
      const response = await axios.post("http://localhost:5001/detect-emotion", formData, {
  headers: {
    "Content-Type": "multipart/form-data"
  }
});


      setEmotion(res.data.emotion);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div>
      <h2>Facial Emotion Detector</h2>
      <Webcam
        audio={false}
        ref={webcamRef}
        screenshotFormat="image/jpeg"
        width={320}
        height={240}
      />
      <br />
      <button onClick={capture}>Detect Emotion</button>
      {emotion && <p>Detected Emotion: <strong>{emotion}</strong></p>}
    </div>
  );
};

export default FaceCapture;
