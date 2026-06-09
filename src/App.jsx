import ProfileCard from "./components/ProfileCard";
import "./App.css";

function App() {
  return (
    <div className="container">
      <h1>Employee Profiles</h1>

      <ProfileCard
        name="John Doe"
        role="Frontend Developer"
        city="Hyderabad"
      />

      <ProfileCard
        name="Priya Sharma"
        role="React Developer"
        city="Bangalore"
      />

      <ProfileCard
        name="Arjun Kumar"
        role="Backend Developer"
        city="Chennai"
      />

      <ProfileCard />
    </div>
  );
}

export default App;