export default function Hero() {
  return (
    <section className="hero" id="home">

      {/* Left Side */}
      <div className="hero-content">

        <div className="badge">
          <span className="pulse"></span>
          AI POWERED HAND TRACKING
        </div>

        <h1>
          Control the world
          <br />
          with your <span className="gradient-text">gestures.</span>
        </h1>

        <p className="hero-description">
          Experience the next generation of touchless interaction.
          Control your computer using intelligent hand gesture
          recognition powered by computer vision and AI.
        </p>

        <div className="hero-buttons">
          <button className="primary-btn">
            Get Started →
          </button>

          <button className="secondary-btn">
            Explore Gestures
          </button>
        </div>

        <div className="stats">

          <div className="stat">
            <h3>AI</h3>
            <p>Powered Detection</p>
          </div>

          <div className="stat">
            <h3>21</h3>
            <p>Hand Landmarks</p>
          </div>

          <div className="stat">
            <h3>Real-Time</h3>
            <p>Recognition</p>
          </div>

        </div>
      </div>

      {/* Right Side */}
      <div className="hero-visual">

        <div className="circle circle-outer"></div>
        <div className="circle circle-middle"></div>
        <div className="circle circle-inner"></div>

        <div className="hand-card">
          <div className="hand-emoji">✋</div>

          <div className="hand-label">
            <span className="live-dot"></span>
            LIVE GESTURE
          </div>

          <h2>Hand Tracking</h2>
          <p>AI Vision System</p>
        </div>

        <div className="floating-card card-top">
          <span className="mini-icon">⌖</span>

          <div>
            <small>Detection Status</small>
            <strong>Active</strong>
          </div>
        </div>

        <div className="floating-card card-bottom">
          <span className="mini-icon">✦</span>

          <div>
            <small>Recognition</small>
            <strong>High Accuracy</strong>
          </div>
        </div>

      </div>

    </section>
  );
}