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

      <div className="home-hero">
        <span className="home-kicker">Collection Manager</span>
        <h1>Mes Binders</h1>
        <p className="home-subtitle">Choisis une licence pour accéder à ta collection</p>
      </div>

      <div className="license-grid">
        {licenses.map(license => (
          <Link key={license.id} to={license.path} className="license-card">
            <span className="license-card-glyph" aria-hidden="true">{license.name.charAt(0)}</span>
            <h2>{license.name}</h2>
            <p>{license.description}</p>
            <span className="license-card-cta">Ouvrir <span aria-hidden="true">→</span></span>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default Home;