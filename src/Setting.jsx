
import React, { useState } from "react";

export default function Setting() {

  const [settings, setSettings] = useState({
    camera: true,
    sound: true,
    detection: true,
    mirror: false,
    notifications: true,
  });

  const handleToggle = (name) => {
    setSettings((prev) => ({
      ...prev,
      [name]: !prev[name],
    }));
  };

  return (
    <section className="Settings" id="Settings">

      {/* HEADER */}

      <div className="Settings-header">

        <div className="Settings-icon">
          ⚙️
        </div>

        <div className="Settings-title">
          <h1>System Settings</h1>
          <p>Customize your gesture detection experience.</p>
        </div>

      </div>

      {/* SETTINGS CONTAINER */}

      <div className="Settings-container">

        {/* CAMERA SETTINGS */}

        <div className="Settings-card">

          <h2>📷 Camera Settings</h2>

          <div className="Settings-option">
            <div>
              <h3>Camera Access</h3>
              <p>Enable or disable camera access.</p>
            </div>

            <input
              type="checkbox"
              checked={settings.camera}
              onChange={() => handleToggle("camera")}
            />
          </div>

          <div className="Settings-option">
            <div>
              <h3>Mirror Camera</h3>
              <p>Flip the camera preview horizontally.</p>
            </div>

            <input
              type="checkbox"
              checked={settings.mirror}
              onChange={() => handleToggle("mirror")}
            />
          </div>

        </div>

        {/* DETECTION SETTINGS */}

        <div className="Settings-card">

          <h2>🖐️ Detection Settings</h2>

          <div className="Settings-option">
            <div>
              <h3>Hand Detection</h3>
              <p>Enable hand gesture recognition.</p>
            </div>

            <input
              type="checkbox"
              checked={settings.detection}
              onChange={() => handleToggle("detection")}
            />
          </div>

          <div className="Settings-option">
            <div>
              <h3>Sound Effects</h3>
              <p>Play sound when a gesture is detected.</p>
            </div>

            <input
              type="checkbox"
              checked={settings.sound}
              onChange={() => handleToggle("sound")}
            />
          </div>

        </div>

        {/* DISPLAY SETTINGS */}

        <div className="Settings-card">

          <h2>🖥️ Display Settings</h2>

          <div className="Settings-option">
            <div>
              <h3>Notifications</h3>
              <p>Show gesture detection notifications.</p>
            </div>

            <input
              type="checkbox"
              checked={settings.notifications}
              onChange={() => handleToggle("notifications")}
            />
          </div>

        </div>

        {/* SYSTEM INFORMATION */}

        <div className="Settings-card system-info">

          <h2>⚡ System Information</h2>

          <div className="info-row">
            <span>Application</span>
            <strong>GestureAI</strong>
          </div>

          <div className="info-row">
            <span>Version</span>
            <strong>1.0.0</strong>
          </div>

          <div className="info-row">
            <span>Technology</span>
            <strong>React + AI</strong>
          </div>

          <div className="info-row">
            <span>Status</span>
            <strong className="system-status">
              Ready
            </strong>
          </div>

        </div>

      </div>

    </section>
  );
}
