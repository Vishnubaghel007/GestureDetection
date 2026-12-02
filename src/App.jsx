import "./App.css";
import "./Hero.css";
import "./Dashboard.css";
import "./Gestures.css";
import "./Setting.css";
import "./About.css";
import "./Features.css";
import "./OurTeam.css";
import Navbar from "./navbar";
import Hero from "./hero";
import Dashboard from "./Dashboard";
import Gestures from "./Gestures";
import "./Navbar.css";
import Setting from "./Setting";
import About from "./About";
import Features from "./Features";
import OurTeam from "./OurTeam";

function App() {
  return (
    <>
    <Navbar />
    <Hero />
    <Dashboard />
    <Gestures />
    <Setting />
    <About />
    <Features />
    <OurTeam />
    </>
  );
}

export default App;