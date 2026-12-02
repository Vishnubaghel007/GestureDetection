import { useRef, useState, useEffect } from "react";

export default function Dashboard() {
  const videoRef = useRef(null);
  const streamRef = useRef(null);

  const [cameraOn, setCameraOn] = useState(false);
  const [error, setError] = useState("");

  // START CAMERA
  async function startCamera() {
    setError("");

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: true,
        audio: false,
      });

      streamRef.current = stream;
      videoRef.current.srcObject = stream;

      await videoRef.current.play();
      setCameraOn(true);
    } catch (err) {
      console.error(err);
      setError("Unable to access camera. Please allow camera permission.");
    }
  }

  // STOP CAMERA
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

  // CLEANUP WHEN COMPONENT CLOSES
  useEffect(() => {
    return () => {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((track) => track.stop());
      }
    };
  }, []);

  return (
    <section className="dashboard" id="dashboard">



      <div className="section-heading">
        <span className="section-tag">SYSTEM OVERVIEW</span>

        <h2>Dashboard</h2>

        <p>
          Monitor your hand detection system
          and camera activity.
        </p>
      </div>

      <div className="dashboard-grid">

        <div className="dashboard-card">
          <div className="dashboard-card-top">
            <span>System Status</span>
            <span className="dashboard-icon green">●</span>
          </div>

          <h3>{cameraOn ? "Active" : "Ready"}</h3>

          <p>{cameraOn ? "Camera is running" : "System is ready"}</p>
        </div>


        <div className="dashboard-card">
          <div className="dashboard-card-top">
            <span>Camera</span>
            <span className="dashboard-icon purple">✋</span>
          </div>

          <h3>{cameraOn ? "Connected" : "Offline"}</h3>

          <p>Camera connection status</p>
        </div>


        <div className="dashboard-card">
          <div className="dashboard-card-top">
            <span>Gestures</span>
            <span className="dashboard-icon blue">✦</span>
          </div>

          <h3>5 Gestures</h3>

          <p>Supported gesture types</p>
        </div>


        <div className="dashboard-card">
          <div className="dashboard-card-top">
            <span>Detection</span>
            <span className="dashboard-icon pink">⌘</span>
          </div>

          <h3>{cameraOn ? "Running" : "Waiting"}</h3>

          <p>Detection status</p>
        </div>

      </div>

      <div className="camera-box">

        <div className="camera-header">

          <h3>📷 Live Camera Feed</h3>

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
              <p>Your webcam preview will appear here</p>
            </div>
          )}

        </div>

        <div className="camera-controls">

          {!cameraOn ? (
            <button
              className="camera-button"
              onClick={startCamera}
            >
              ▶ Start Camera
            </button>
          ) : (
            <button
              className="camera-button stop"
              onClick={stopCamera}
            >
              ■ Stop Camera
            </button>
          )}

        </div>


        {error && (
          <p className="camera-error">{error}</p>
        )}

      </div>

      <div className="activity-panel">

        <div className="activity-header">
          <h3>System Activity</h3>

          <span className="activity-badge">
            ● Monitor
          </span>
        </div>

        <div className="activity-item">
          <span className="activity-dot"></span>

          <p>GestureAI interface loaded successfully</p>

          <span className="activity-time">Ready</span>
        </div>

        <div className="activity-item">
          <span className="activity-dot"></span>

          <p>
            {cameraOn
              ? "Webcam connected successfully"
              : "Waiting for camera connection"}
          </p>

          <span className="activity-time">Status</span>
        </div>

        <div className="activity-item">
          <span className="activity-dot"></span>

          <p>
            {cameraOn
              ? "Camera feed is running"
              : "System is ready"}
          </p>

          <span className="activity-time">System</span>
        </div>

      </div>

    </section>
  );
}