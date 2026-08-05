import { Link } from "react-router-dom";
import { supabase } from "../supabaseClient";

const licenses = [
  {
    id: "riftbound",
    name: "Riftbound",
    description: "TCG League of Legends by Riot Games",
    path: "/riftbound",
  },
  {
    id: "solo-leveling",
    name: "Solo Leveling",
    description: "TCG Mapuniverse",
    path: "/solo-leveling",
  },
];

function Home() {
  async function handleLogout() {
    await supabase.auth.signOut();
  }

  return (
    <div className="home">
      <button className="logout-button" onClick={handleLogout}>Se déconnecter</button>

      <h1>Mes Binders</h1>
      <p className="home-subtitle">Choisis une licence pour accéder à ta collection</p>

      <div className="license-grid">
        {licenses.map(license => (
          <Link key={license.id} to={license.path} className="license-card">
            <h2>{license.name}</h2>
            <p>{license.description}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default Home;