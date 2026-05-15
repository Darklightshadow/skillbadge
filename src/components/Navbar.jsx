import { useAuth } from "../contexts/AuthContext";
import { useNavigate } from "react-router-dom";

export default function Navbar() {
  const { currentUser, userProfile, deconnexion } = useAuth();
  const navigate = useNavigate();

  async function handleDeconnexion() {
    await deconnexion();
    navigate("/login");
  }

  return (
    <nav style={{
      background: "white",
      borderBottom: "1px solid #F0E8E4",
      padding: "0 32px",
      height: "64px",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      position: "sticky",
      top: 0,
      zIndex: 100,
      boxShadow: "0 2px 12px rgba(171,53,0,0.06)"
    }}>
      <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
        <div style={{
          width: "36px",
          height: "36px",
          background: "#AB3500",
          borderRadius: "8px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
            <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z"
              fill="white" />
          </svg>
        </div>
        <span style={{
          fontFamily: "Georgia, serif",
          fontWeight: "bold",
          fontSize: "18px",
          color: "#AB3500",
          letterSpacing: "-0.3px"
        }}>
          SkillBadge
        </span>
      </div>

      {currentUser && userProfile && (
        <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
          <div style={{ textAlign: "right" }}>
            <div style={{
              fontSize: "14px",
              fontWeight: "600",
              color: "#1a1a1a",
              fontFamily: "Georgia, serif"
            }}>
              {userProfile.prenom} {userProfile.nom}
            </div>
            <div style={{
              fontSize: "12px",
              color: "#AB3500",
              textTransform: "capitalize",
              fontFamily: "Georgia, serif"
            }}>
              {userProfile.role === "admin" ? "Administrateur SkillBadge" : userProfile.role}
            </div>
          </div>
          <button
            onClick={handleDeconnexion}
            style={{
              background: "#FFF3EE",
              color: "#AB3500",
              border: "1px solid #F0C4B0",
              borderRadius: "8px",
              padding: "8px 16px",
              cursor: "pointer",
              fontFamily: "Georgia, serif",
              fontSize: "13px",
              fontWeight: "600",
              transition: "all 0.2s"
            }}
            onMouseOver={e => e.target.style.background = "#AB3500" || (e.target.style.color = "white")}
            onMouseOut={e => e.target.style.background = "#FFF3EE" || (e.target.style.color = "#AB3500")}
          >
            Déconnexion
          </button>
        </div>
      )}
    </nav>
  );
}