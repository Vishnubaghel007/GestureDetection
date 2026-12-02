
import "./Features.css";

export default function Features() {
  const features = [
    {
      icon: "⚡",
      title: "Real-Time Detection",
      desc: "Detect hand movements instantly using computer vision."
    },
    {
      icon: "✋",
      title: "Hand Landmark Tracking",
      desc: "Track hand landmarks and finger positions accurately."
    },
    {
      icon: "🎯",
      title: "Gesture to Action Mapping",
      desc: "Convert recognized hand gestures into computer commands."
    },
    {
      icon: "💻",
      title: "User-Friendly Interface",
      desc: "Simple and interactive interface for smooth user experience."
    }
  ];

  return (
    <section className="features" id="features">

      <div className="section-heading">
        <span className="section-tag">OUR TECHNOLOGY</span>
        <h2>Powerful Features</h2>
        <p>
          Discover the smart technology behind
          our AI-powered Gesture Detection System.
        </p>
      </div>

      <div className="feature-grid">
        {features.map((feature, index) => (
          <div className="feature-card" key={index}>

            <div className="feature-icon">
              {feature.icon}
            </div>

            <h3>{feature.title}</h3>

            <p>{feature.desc}</p>

          </div>
        ))}
      </div>

    </section>
  );
}
