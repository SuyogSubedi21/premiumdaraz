function Profile() {
  const stored = JSON.parse(localStorage.getItem("user") || "{}");
  const user = {
    name: `${stored.firstName || ""} ${stored.lastName || ""}`.trim(),
    username: stored.username,
    email: stored.email,
    image: stored.image,
  };

  return (
    <div className="profile-page">
      <div className="profile-card">
        <img src={user.image} alt={user.name} />

        <h1>{user.name}</h1>
        <p>@{user.username}</p>
        <p>{user.email}</p>
      </div>
    </div>
  );
}

export default Profile;