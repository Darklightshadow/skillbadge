import { useState } from "react";
import { useAuth } from "../contexts/AuthContext";
import { useNavigate, Link } from "react-router-dom";

export default function Login() {
  const { connexion, userProfile } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [erreur, setErreur] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setErreur("");
    setLoading(true);
    try {
      await connexion(email, password);
    } catch {
      setErreur("Email ou mot de passe incorrect.");
      setLoading(false);
      return;
    }
    setLoading(false);
  }

  const { currentUser, userProfile: profile } = useAuth();
  if (currentUser && profile) {
    if (profile.role === "admin") navigate("/admin");
    else if (profile.role === "formateur") navigate("/formateur");
    else navigate("/apprenant");
  }

  return (
    <div style={{
      minHeight: "100vh",
      background: "#F9F9F9",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontFamily: "Georgia, serif",
      padding: "24px",
    }}>
      <div style={{ width: "100%", maxWidth: "420px" }}>
        <div style={{ textAlign: "center", marginBottom: "40px" }}>
          <div style={{
            width: "64px",
            height: "64px",
            background: "#AB3500",
            borderRadius: "16px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            margin: "0 auto 16px",
          }}>
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none">
              <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z"
                fill="white" />
            </svg>
          </div>
          <h1 style={{ fontSize: "28px", fontWeight: "700", color: "#AB3500", margin: "0 0 6px" }}>
            SkillBadge
          </h1>
          <p style={{ color: "#999", fontSize: "14px", margin: 0 }}>
            Compétences vérifiées sur blockchain
          </p>
        </div>

        <div style={{
          background: "white",
          borderRadius: "20px",
          padding: "36px",
          boxShadow: "0 4px 24px rgba(171,53,0,0.08)",
          border: "1px solid #F0E8E4",
        }}>
          <h2 style={{ fontSize: "20px", color: "#1a1a1a", margin: "0 0 24px", fontWeight: "600" }}>
            Connexion
          </h2>

          <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            <div>
              <label style={{ fontSize: "13px", color: "#666", display: "block", marginBottom: "6px" }}>
                Adresse email
              </label>
              <input
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                required
                placeholder="votre@email.com"
                style={{
                  width: "100%",
                  padding: "12px 16px",
                  border: "1px solid #E8E0DC",
                  borderRadius: "10px",
                  fontSize: "14px",
                  fontFamily: "Georgia, serif",
                  outline: "none",
                  boxSizing: "border-box",
                  background: "#FAFAFA",
                }}
              />
            </div>

            <div>
              <label style={{ fontSize: "13px", color: "#666", display: "block", marginBottom: "6px" }}>
                Mot de passe
              </label>
              <input
                type="password"
                value={password}
                onChange={e => setPassword(e.target.value)}
                required
                placeholder="••••••••"
                style={{
                  width: "100%",
                  padding: "12px 16px",
                  border: "1px solid #E8E0DC",
                  borderRadius: "10px",
                  fontSize: "14px",
                  fontFamily: "Georgia, serif",
                  outline: "none",
                  boxSizing: "border-box",
                  background: "#FAFAFA",
                }}
              />
            </div>

            {erreur && (
              <div style={{
                background: "#FFF3EE",
                border: "1px solid #F0C4B0",
                borderRadius: "8px",
                padding: "10px 14px",
                color: "#AB3500",
                fontSize: "13px",
              }}>
                {erreur}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              style={{
                background: loading ? "#ccc" : "#AB3500",
                color: "white",
                border: "none",
                borderRadius: "10px",
                padding: "14px",
                fontSize: "15px",
                fontWeight: "700",
                cursor: loading ? "not-allowed" : "pointer",
                fontFamily: "Georgia, serif",
                marginTop: "8px",
                transition: "all 0.2s",
              }}
            >
              {loading ? "Connexion..." : "Se connecter"}
            </button>
          </form>

          <div style={{
            borderTop: "1px solid #F0E8E4",
            marginTop: "24px",
            paddingTop: "24px",
            textAlign: "center",
          }}>
            <p style={{ fontSize: "13px", color: "#999", margin: "0 0 8px" }}>
              Pas encore de compte ?
            </p>
            <Link to="/register" style={{
              color: "#AB3500",
              textDecoration: "none",
              fontWeight: "600",
              fontSize: "14px",
            }}>
              Créer un compte
            </Link>
          </div>

          <div style={{
            borderTop: "1px solid #F0E8E4",
            marginTop: "16px",
            paddingTop: "16px",
            textAlign: "center",
          }}>
            <Link to="/verifier" style={{
              color: "#23619D",
              textDecoration: "none",
              fontSize: "13px",
            }}>
              Vérifier les badges d'un candidat (recruteur)
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}