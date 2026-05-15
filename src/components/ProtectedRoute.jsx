import { Navigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";

export default function ProtectedRoute({ children, roles }) {
  const { currentUser, userProfile } = useAuth();

  if (!currentUser) {
    return <Navigate to="/login" />;
  }

  if (roles && !roles.includes(userProfile?.role)) {
    return <Navigate to="/login" />;
  }

  if (userProfile?.role === "formateur" && userProfile?.statut === "en_attente") {
    return (
      <div style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        height: "100vh",
        background: "#F9F9F9",
        fontFamily: "Georgia, serif",
        gap: "16px"
      }}>
        <div style={{
          background: "white",
          borderRadius: "16px",
          padding: "48px",
          maxWidth: "480px",
          textAlign: "center",
          boxShadow: "0 4px 24px rgba(171,53,0,0.08)"
        }}>
          <div style={{
            width: "64px",
            height: "64px",
            background: "#FFF3EE",
            borderRadius: "50%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            margin: "0 auto 24px",
            fontSize: "28px"
          }}>⏳</div>
          <h2 style={{ color: "#AB3500", marginBottom: "12px", fontSize: "22px" }}>
            Compte en attente de validation
          </h2>
          <p style={{ color: "#666", lineHeight: "1.6", marginBottom: "24px" }}>
            Votre dossier formateur est en cours d'examen par l'équipe SkillBadge. 
            Vous recevrez une notification dès que votre compte sera activé.
          </p>
          <button
            onClick={() => window.location.href = "/login"}
            style={{
              background: "#AB3500",
              color: "white",
              border: "none",
              borderRadius: "8px",
              padding: "12px 24px",
              cursor: "pointer",
              fontFamily: "Georgia, serif"
            }}
          >
            Retour à la connexion
          </button>
        </div>
      </div>
    );
  }

  return children;
}