import ProfileCard from "./components/ProfileCard";
import "../app.css"

export default function App() {
  return (
    <div className="app">
      <h1 className="app-title">Team Profiles</h1>
      <div className="card-container">
        <ProfileCard
          name="Ogbonna Miracle Marvel"
          image="https://via.placeholder.com/150"
          description="System Administrator with a passion for cloud solutions and enterprise apps."
        />
        <ProfileCard
          name="Ada Johnson"
          image="https://via.placeholder.com/150/4caf50/ffffff"
          description="Frontend Developer who loves crafting modern UI and engaging user experiences."
        />
        <ProfileCard
          name="Michael Smith"
          image="https://via.placeholder.com/150/2196f3/ffffff"
          description="Data Analyst skilled in turning raw data into actionable business insights."
        />
      </div>
    </div>
  );
}
