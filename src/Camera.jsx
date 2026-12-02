import { useRef, useState } from "react";

export default function Camera() {
  const videoRef = useRef(null);
  const streamRef = useRef(null);
  const [cameraOn, setCameraOn] = useState(false);
  const [error, setError] = useState("");

  async function startCamera() {
    setError("");

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: true,
        audio: false
      });

      streamRef.current = stream;
      videoRef.current.srcObject = stream;
      await videoRef.current.play();

      setCameraOn(true);
    } catch (err) {
      setError("Camera access denied or camera is unavailable.");
      console.error(err);
    }
  }

  function stopCamera() {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }

    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }

    setCameraOn(false);
  }

  return (
    <div className="camera-box">

      <div className="camera-header">
        <h3>Live Camera Feed</h3>

        <span className={cameraOn ? "camera-active" : "camera-inactive"}>
          {cameraOn ? "● Camera Active" : "● Camera Offline"}
        </span>
      </div>

      <div className="camera-view">
        <video
          ref={videoRef}
          autoPlay
          playsInline
          muted
        />

        {!cameraOn && (
          <div className="camera-placeholder">
            <span>✋</span>
            <p>Camera preview will appear here</p>
          </div>
        )}
      </div>

      <div className="camera-controls">
        {!cameraOn ? (
          <button className="camera-button" onClick={startCamera}>
            ▶ Start Camera
          </button>
        ) : (
          <button className="camera-button stop" onClick={stopCamera}>
            ■ Stop Camera
          </button>
        )}
      </div>

      {error && <p className="camera-error">{error}</p>}

    </div>
  );
}