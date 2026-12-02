
import React from "react";
import "./About.css";

export default function About() {
  return (
    <section className="About" id="About">

      {/* HEADER */}

      <div className="About-header">

        <span className="About-tag">ABOUT OUR PROJECT</span>

        <h1>About GestureAI</h1>

        <p>
          Making human-computer interaction smarter,
          easier and more natural with AI-powered hand gestures.
        </p>

      </div>

      {/* ABOUT CONTENT */}

      <div className="About-container">

        <div className="About-content">

          <h2>What is GestureAI?</h2>

          <p>
            GestureAI is an AI-powered hand gesture detection
            system that allows users to control computer
            functions using simple hand movements.
          </p>

          <p>
            It uses computer vision and hand tracking technology
            to recognize different hand gestures through a webcam
            and provide touchless interaction.
          </p>

          <p>
            Our goal is to make computer interaction more
            accessible, interactive and user-friendly.
          </p>

        </div>

        <div className="About-visual">
          <div className="About-hand">🖐️</div>
          <h2>GestureAI</h2>
          <p>Control the world with your gestures</p>
          <span>AI POWERED HAND TRACKING</span>
        </div>

      </div>

      {/* FEATURES */}

      <div className="About-features">

        <div className="About-feature-card">
          <div>🤖</div>
          <h3>Artificial Intelligence</h3>
          <p>
            Uses AI-based technology to recognize
            hand gestures.
          </p>
        </div>

        <div className="About-feature-card">
          <div>👁️</div>
          <h3>Computer Vision</h3>
          <p>
            Detects and tracks hand movements
            through a webcam.
          </p>
        </div>

        <div className="About-feature-card">
          <div>⚡</div>
          <h3>Real-Time Detection</h3>
          <p>
            Identifies hand gestures and provides
            quick responses.
          </p>
        </div>

      </div>

      {/* TECHNOLOGY */}

      <div className="About-technology">

        <h2>Technologies We Use</h2>

        <div className="technology-list">
          <span>React.js</span>
          <span>JavaScript</span>
          <span>CSS3</span>
          <span>HTML5</span>
          <span>MediaPipe</span>
          <span>Computer Vision</span>
        </div>

      </div>

    </section>
  );
}
