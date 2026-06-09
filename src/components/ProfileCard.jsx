export default ProfileCard;
function ProfileCard({
  name = "Guest",
  role = "Member",
  city = "Unknown"
}) {
  return (
    <div className="card">
      <h2>{name}</h2>
      <p>{role}</p>
      <p> {city}</p>
    </div>
  );
}
