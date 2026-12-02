export default function Navbar() {
    return(
        <nav>
        <div className="logo">
          <span className="logo-icon">✋</span>
          <span>Gesture<span className="highlight">AI</span></span>
        </div>

        <div className="nav-links">
          <a href="#Home">Home</a>
          <a href="#Dashboard">Dashboard</a>
          <a href="#Gestures">Gestures</a>
          <a href="#About">About</a>
        </div>
        
        <button className="nav-button">Launch System ↗</button>
        
        </nav>
    );
}