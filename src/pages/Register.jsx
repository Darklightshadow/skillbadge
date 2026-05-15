import { useState } from "react";
import { useAuth } from "../contexts/AuthContext";
import { useNavigate, Link } from "react-router-dom";

export default function Register() {
  const { inscrireApprenant, inscrireFormateur } = useAuth();
  const navigate = useNavigate();
  const [role, setRole] = useState("apprenant");
  const [form, setForm] = useState({
    nom: "", prenom: "", email: "", password: "",
    institution: "", telephone: "",
  });
  const [erreur, setErreur] = useState("");
  const [loading, setLoading] = useState(false);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setErreur("");
    setLoading(true);
    try {
      if (role === "apprenant") {
        await inscrireApprenant(form.email, form.password, form.nom, form.prenom);
        navigate("/apprenant");
      } else {
        await inscrireFormateur(form.email, form.password, form.nom, form.prenom, form.institution, form.telephone);
        navigate("/formateur");
      }
    } catch (err) {
      if (err.code === "auth/email-already-in-use") {
        setErreur("Cet email est déjà utilisé.");
      } else if (err.code === "auth/weak-password") {
        setErreur("Le mot de passe doit contenir au moins 6 caractères.");
      } else {
        setErreur("Une erreur est survenue. Veuillez réessayer.");
      }
    }
    setLoading(false);
  }

  const inputStyle = {
    width: "100%",
    padding: "12px 16px",
    border: "1px solid #E8E0DC",
    borderRadius: "10px",
    fontSize: "14px",
    fontFamily: "Georgia, serif",
    outline: "none",
    boxSizing: "border-box",
    background: "#FAFAFA",
  };

  const labelStyle = {
    fontSize: "13px",
    color: "#666",
    display: "block",
    marginBottom: "6px",
  };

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
      <div style={{ width: "100%", maxWidth: "480px" }}>
        <div style={{ textAlign: "center", marginBottom: "32px" }}>
          <div style={{
            width: "56px",
            height: "56px",
            background: "#AB3500",
            borderRadius: "14px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            margin: "0 auto 12px",
          }}>
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
              <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z"
                fill="white" />
            </svg>
          </div>
          <h1 style={{ fontSize: "24px", fontWeight: "700", color: "#AB3500", margin: "0 0 4px" }}>
            SkillBadge
          </h1>
          <p style={{ color: "#999", fontSize: "13px", margin: 0 }}>
            Créer un compte
          </p>
        </div>

        <div style={{
          background: "white",
          borderRadius: "20px",
          padding: "36px",
          boxShadow: "0 4px 24px rgba(171,53,0,0.08)",
          border: "1px solid #F0E8E4",
        }}>
          <div style={{
            display: "flex",
            gap: "8px",
            marginBottom: "28px",
            background: "#F9F9F9",
            borderRadius: "12px",
            padding: "4px",
          }}>
            {["apprenant", "formateur"].map(r => (
              <button
                key={r}
                onClick={() => setRole(r)}
                style={{
                  flex: 1,
                  padding: "10px",
                  border: "none",
                  borderRadius: "10px",
                  background: role === r ? "#AB3500" : "transparent",
                  color: role === r ? "white" : "#999",
                  fontFamily: "Georgia, serif",
                  fontSize: "14px",
                  fontWeight: "600",
                  cursor: "pointer",
                  textTransform: "capitalize",
                  transition: "all 0.2s",
                }}
              >
                {r === "apprenant" ? "Je suis apprenant" : "Je suis formateur"}
              </button>
            ))}
          </div>

          {role === "formateur" && (
            <div style={{
              background: "#FFF8F5",
              border: "1px solid #F0C4B0",
              borderRadius: "10px",
              padding: "12px 16px",
              marginBottom: "20px",
              fontSize: "12px",
              color: "#7C2D12",
              lineHeight: "1.6",
            }}>
              Les comptes formateurs sont examinés et validés par l'équipe SkillBadge avant activation. Vous ne pourrez pas émettre de badges tant que votre dossier n'est pas approuvé.
            </div>
          )}

          <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
            <div style={{ display: "flex", gap: "12px" }}>
              <div style={{ flex: 1 }}>
                <label style={labelStyle}>Prénom</label>
                <input name="prenom" value={form.prenom} onChange={handleChange}
                  required placeholder="Amadou" style={inputStyle} />
              </div>
              <div style={{ flex: 1 }}>
                <label style={labelStyle}>Nom</label>
                <input name="nom" value={form.nom} onChange={handleChange}
                  required placeholder="Ouédraogo" style={inputStyle} />
              </div>
            </div>

            <div>
              <label style={labelStyle}>Adresse email</label>
              <input name="email" type="email" value={form.email} onChange={handleChange}
                required placeholder="votre@email.com" style={inputStyle} />
            </div>

            <div>
              <label style={labelStyle}>Mot de passe</label>
              <input name="password" type="password" value={form.password} onChange={handleChange}
                required placeholder="Au moins 6 caractères" style={inputStyle} />
            </div>

            {role === "formateur" && (
              <>
                <div>
                  <label style={labelStyle}>Institution / Centre de formation</label>
                  <input name="institution" value={form.institution} onChange={handleChange}
                    required placeholder="Ex: ISTIC Ouagadougou" style={inputStyle} />
                </div>
                <div>
                  <label style={labelStyle}>Téléphone</label>
                  <input name="telephone" value={form.telephone} onChange={handleChange}
                    required placeholder="+226 XX XX XX XX" style={inputStyle} />
                </div>
              </>
            )}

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
              {loading ? "Création en cours..." : "Créer mon compte"}
            </button>
          </form>

          <div style={{
            borderTop: "1px solid #F0E8E4",
            marginTop: "24px",
            paddingTop: "20px",
            textAlign: "center",
          }}>
            <p style={{ fontSize: "13px", color: "#999", margin: 0 }}>
              Déjà un compte ?{" "}
              <Link to="/login" style={{ color: "#AB3500", textDecoration: "none", fontWeight: "600" }}>
                Se connecter
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}