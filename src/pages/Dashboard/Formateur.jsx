import { useState } from "react";
import { useAuth } from "../../contexts/AuthContext";
import { ethers } from "ethers";
import { CONTRACT_ADDRESS, CONTRACT_ABI } from "../../constants/contract";
import Navbar from "../../components/Navbar";

const HARDHAT_PRIVATE_KEY = "0xac0974bec39a17e36ba4a6b4d238ff944bacb478cbed5efcae784d7bf4f2ff80";

export default function Formateur() {
  const { userProfile } = useAuth();
  const [form, setForm] = useState({
    apprenantId: "",
    apprenantNom: "",
    competence: "",
    niveau: "Débutant",
  });
  const [loading, setLoading] = useState(false);
  const [succes, setSucces] = useState(null);
  const [erreur, setErreur] = useState("");

  const competences = [
    "Développement Web", "React.js", "Flutter", "Python",
    "Cybersécurité", "Design UI/UX", "Data Science",
    "Node.js", "Blockchain", "DevOps",
  ];

  const niveaux = ["Débutant", "Intermédiaire", "Avancé", "Expert"];

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setErreur("");
    setSucces(null);
    setLoading(true);
    try {
      const provider = new ethers.JsonRpcProvider("http://127.0.0.1:8545");
      const wallet = new ethers.Wallet(HARDHAT_PRIVATE_KEY, provider);
      const contrat = new ethers.Contract(CONTRACT_ADDRESS, CONTRACT_ABI, wallet);
      const tx = await contrat.emettreBadge(
        form.competence,
        form.niveau,
        form.apprenantNom,
        form.apprenantId,
        `${userProfile.prenom} ${userProfile.nom}`
      );
      const receipt = await tx.wait();
      setSucces({
        txHash: receipt.hash,
        competence: form.competence,
        niveau: form.niveau,
        apprenant: form.apprenantNom,
      });
      setForm({ apprenantId: "", apprenantNom: "", competence: "", niveau: "Débutant" });
    } catch (err) {
      console.error(err);
      setErreur("Erreur lors de l'émission du badge. Vérifiez que le noeud Hardhat tourne.");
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
    <div style={{ minHeight: "100vh", background: "#F9F9F9", fontFamily: "Georgia, serif" }}>
      <Navbar />
      <div style={{ maxWidth: "720px", margin: "0 auto", padding: "40px 24px" }}>

        <div style={{
          background: "linear-gradient(135deg, #AB3500 0%, #7C2D12 100%)",
          borderRadius: "20px",
          padding: "32px",
          color: "white",
          marginBottom: "32px",
        }}>
          <h1 style={{ fontSize: "24px", fontWeight: "700", margin: "0 0 6px" }}>
            Espace Formateur
          </h1>
          <p style={{ margin: 0, opacity: 0.8, fontSize: "14px" }}>
            {userProfile?.prenom} {userProfile?.nom} — {userProfile?.institution}
          </p>
        </div>

        <div style={{
          background: "white",
          borderRadius: "20px",
          padding: "32px",
          boxShadow: "0 4px 24px rgba(171,53,0,0.08)",
          border: "1px solid #F0E8E4",
          marginBottom: "24px",
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <div style={{
              width: "10px", height: "10px",
              background: "#1a6b3a",
              borderRadius: "50%",
            }} />
            <div>
              <div style={{ fontWeight: "700", color: "#1a6b3a", fontSize: "14px" }}>
                Connecté à la blockchain Hardhat Local
              </div>
              <div style={{ fontSize: "12px", color: "#999", fontFamily: "monospace" }}>
                0xf39F...2266
              </div>
            </div>
          </div>
        </div>

        <div style={{
          background: "white",
          borderRadius: "20px",
          padding: "32px",
          boxShadow: "0 4px 24px rgba(171,53,0,0.08)",
          border: "1px solid #F0E8E4",
        }}>
          <h2 style={{ fontSize: "17px", fontWeight: "700", color: "#1a1a1a", margin: "0 0 24px" }}>
            Émettre un badge
          </h2>

          <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
            <div>
              <label style={labelStyle}>Identifiant SkillBadge de l'apprenant</label>
              <input
                name="apprenantId"
                value={form.apprenantId}
                onChange={handleChange}
                required
                placeholder="Ex: SB-A1B2C3D4"
                style={inputStyle}
              />
              <p style={{ fontSize: "11px", color: "#bbb", margin: "4px 0 0" }}>
                L'apprenant vous communique cet identifiant depuis son tableau de bord
              </p>
            </div>

            <div>
              <label style={labelStyle}>Nom complet de l'apprenant</label>
              <input
                name="apprenantNom"
                value={form.apprenantNom}
                onChange={handleChange}
                required
                placeholder="Ex: Amadou Ouédraogo"
                style={inputStyle}
              />
            </div>

            <div>
              <label style={labelStyle}>Compétence certifiée</label>
              <select
                name="competence"
                value={form.competence}
                onChange={handleChange}
                required
                style={inputStyle}
              >
                <option value="">Sélectionner une compétence</option>
                {competences.map(c => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>

            <div>
              <label style={labelStyle}>Niveau</label>
              <div style={{ display: "flex", gap: "10px" }}>
                {niveaux.map(n => (
                  <button
                    key={n}
                    type="button"
                    onClick={() => setForm({ ...form, niveau: n })}
                    style={{
                      flex: 1,
                      padding: "10px 8px",
                      border: form.niveau === n ? "2px solid #AB3500" : "1px solid #E8E0DC",
                      borderRadius: "10px",
                      background: form.niveau === n ? "#FFF3EE" : "white",
                      color: form.niveau === n ? "#AB3500" : "#999",
                      fontFamily: "Georgia, serif",
                      fontSize: "12px",
                      fontWeight: form.niveau === n ? "700" : "400",
                      cursor: "pointer",
                      transition: "all 0.2s",
                    }}
                  >
                    {n}
                  </button>
                ))}
              </div>
            </div>

            {erreur && (
              <div style={{
                background: "#FFF3EE",
                border: "1px solid #F0C4B0",
                borderRadius: "8px",
                padding: "12px 16px",
                color: "#AB3500",
                fontSize: "13px",
              }}>
                {erreur}
              </div>
            )}

            {succes && (
              <div style={{
                background: "#e8f5e9",
                border: "1px solid #a5d6a7",
                borderRadius: "12px",
                padding: "20px",
                color: "#1a6b3a",
              }}>
                <div style={{ fontWeight: "700", fontSize: "15px", marginBottom: "8px" }}>
                  Badge émis avec succès sur la blockchain
                </div>
                <div style={{ fontSize: "13px", marginBottom: "4px" }}>
                  Compétence : <strong>{succes.competence}</strong> — Niveau : <strong>{succes.niveau}</strong>
                </div>
                <div style={{ fontSize: "13px", marginBottom: "12px" }}>
                  Apprenant : <strong>{succes.apprenant}</strong>
                </div>
                <div style={{
                  background: "rgba(255,255,255,0.6)",
                  borderRadius: "8px",
                  padding: "10px 12px",
                  fontSize: "11px",
                  fontFamily: "monospace",
                  wordBreak: "break-all",
                  color: "#333",
                }}>
                  Transaction : {succes.txHash}
                </div>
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
                padding: "16px",
                fontSize: "15px",
                fontWeight: "700",
                cursor: loading ? "not-allowed" : "pointer",
                fontFamily: "Georgia, serif",
                transition: "all 0.2s",
              }}
            >
              {loading ? "Émission en cours sur la blockchain..." : "Émettre le badge"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}