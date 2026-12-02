
const gestures = [
  {
    icon: "✋",
    name: "Open Palm",
    description: "Show your open hand to pause the system.",
    action: "Pause System",
  },
  {
    icon: "✊",
    name: "Fist",
    description: "Make a fist to stop the current action.",
    action: "Stop Action",
  },
  {
    icon: "👍",
    name: "Thumb Up",
    description: "Show thumbs up to confirm an action.",
    action: "Confirm",
  },
  {
    icon: "✌️",
    name: "Peace Sign",
    description: "Show two fingers to perform the next action.",
    action: "Next Action",
  },
  {
    icon: "☝️",
    name: "Pointing Finger",
    description: "Point your finger to control the cursor.",
    action: "Move Cursor",
  },
  {
    icon: "🤘",
    name: "Rock Sign",
    description: "Use this gesture for a special action.",
    action: "Special Action",
  },
];

export default function gesture() {
  return (
    <section className="Gesture" id="Gesture">

      <div className="Gesture-haeder">

        <div className="Gesture-right">✋</div>

        <div className="Gestuer-left">
          <span>
            <h1>Supported Gestures</h1>
          </span>

          <span>
            Here are the hand gestures you can use:
          </span>
        </div>

      </div>

      <div className="Gesture-card">

        {gestures.map((item, index) => (
          <div className="Gesture-item" key={index}>

            <div className="Gesture-icon">
              {item.icon}
            </div>

            <h2>{item.name}</h2>

            <p>{item.description}</p>

            <div className="Gesture-action">
              <span>Action</span>
              <strong>{item.action}</strong>
            </div>

          </div>
        ))}

      </div>

    </section>
  );
}
