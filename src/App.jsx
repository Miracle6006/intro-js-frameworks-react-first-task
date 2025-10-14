import ProfileCard from "./components/ProfileCard";
import "./app.css"

import OgbonnaImg from "./assets/Ogbonna.jpg"
import AdaImg from "./assets/ada.jpg.png"  
import SarahImg from "./assets/Sarah.jpg"

export default function App() {
  return (
    <div className="app">
      <h1 className="app-title">Team Profiles</h1>
      <div className="card-container">
        <ProfileCard
          name="Ogbonna Miracle Marvel"
          image={OgbonnaImg}
          description="System Administrator with a passion for cloud solutions and enterprise apps."
        />
        <ProfileCard
          name="Ada Johnson"
          image={AdaImg}
          description="Frontend Developer who loves crafting modern UI and engaging user experiences."
        />
        <ProfileCard
          name="Sarah Smith"
          image={SarahImg}
          description="Data Analyst skilled in turning raw data into actionable business insights."
        />
      </div>
    </div>
  );
}
