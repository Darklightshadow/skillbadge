import { useState } from "react";
import { ethers } from "ethers";
import { CONTRACT_ADDRESS, CONTRACT_ABI } from "../../constants/contract";
import BadgeCard from "../../components/BadgeCard";
import { Link } from "react-router-dom";

export default function Verifier() {
  const [apprenantId, setApprenantId] = useState("");
  const [badges, setBadges] = useState([]);
  const [loading, setLoading] = useState(false);
  const [recherche, setRecherche] = useState(false);
  const [erreur, setErreur] = useState("");

  async function handleRecherche(e) {
    e.preventDefault();
    setErreur("");
    setBadges([]);
    setLoading(true);
    setRecherche(false);
    try {
      const provider = new ethers.JsonRpcProvider("http://127.0.0.1:8545");
      const contrat = new ethers.Contract(CONTRACT_ADDRESS, CONTRACT_ABI, provider);
      const badgesBlockchain = await contrat.getBadgesApprenant(apprenantId.toUpperCase());
      const badgesFormates = badgesBlockchain.map(b => ({
        id: b.id.toString(),
        competence: b.competence,
        niveau: b.niveau,
        apprenantNom: b.apprenantNom,
        apprenantId: b.apprenantId,
        formateurAdresse: b.formateurAdresse,
        formateurNom: b.formateurNom,
        dateEmission: b.dateEmission.toString(),
        valide: b.valide,
      }));
      setBadges(badgesFormates);
      setRecherche(true);
    } catch (err) {
      setErreur("Impossible de se connecter à la blockchain. Vérifiez que le noeud Hardhat tourne.");
    }
    setLoading(false);
  }

  return (
    <div style={{ minHeight: "100vh", background: "#F9F9F9", fontFamily: "Georgia, serif" }}>
      <nav style={{
        background: "white",
        borderBottom: "1px solid #F0E8E4",
        padding: "0 32px",
        height: "64px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        boxShadow: "0 2px 12px rgba(171,53,0,0.06)",
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <div style={{
            width: "36px", height: "36px",
            background: "#AB3500",
            borderRadius: "8px",
            display: "flex", alignItems: "center", justifyContent: "center",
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
          }}>
            SkillBadge
          </span>
        </div>
        <Link to="/login" style={{
          color: "#AB3500",
          textDecoration: "none",
          fontSize: "13px",
          fontWeight: "600",
          background: "#FFF3EE",
          padding: "8px 16px",
          borderRadius: "8px",
          border: "1px solid #F0C4B0",
        }}>
          Connexion
        </Link>
      </nav>

      <div style={{ maxWidth: "800px", margin: "0 auto", padding: "60px 24px" }}>
        <div style={{ textAlign: "center", marginBottom: "48px" }}>
          <div style={{
            width: "72px", height: "72px",
            background: "#AB3500",
            borderRadius: "18px",
            display: "flex", alignItems: "center", justifyContent: "center",
            margin: "0 auto 20px",
          }}>
            <svg width="36" height="36" viewBox="0 0 24 24" fill="none">
              <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          <h1 style={{ fontSize: "30px", fontWeight: "700", color: "#1a1a1a", margin: "0 0 12px" }}>
            Vérification de badges
          </h1>
          <p style={{ color: "#999", fontSize: "15px", margin: 0, maxWidth: "480px", marginLeft: "auto", marginRight: "auto", lineHeight: "1.6" }}>
            Entrez l'identifiant SkillBadge d'un candidat pour consulter instantanément ses compétences certifiées sur blockchain.
          </p>
        </div>

        <div style={{
          background: "white",
          borderRadius: "20px",
          padding: "36px",
          boxShadow: "0 4px 24px rgba(171,53,0,0.08)",
          border: "1px solid #F0E8E4",
          marginBottom: "32px",
        }}>
          <form onSubmit={handleRecherche} style={{ display: "flex", gap: "12px" }}>
            <input
              value={apprenantId}
              onChange={e => setApprenantId(e.target.value)}
              required
              placeholder="Identifiant SkillBadge (ex: SB-A1B2C3D4)"
              style={{
                flex: 1,
                padding: "14px 18px",
                border: "1px solid #E8E0DC",
                borderRadius: "12px",
                fontSize: "15px",
                fontFamily: "Georgia, serif",
                outline: "none",
                background: "#FAFAFA",
              }}
            />
            <button
              type="submit"
              disabled={loading}
              style={{
                background: loading ? "#ccc" : "#AB3500",
                color: "white",
                border: "none",
                borderRadius: "12px",
                padding: "14px 28px",
                fontSize: "15px",
                fontWeight: "700",
                cursor: loading ? "not-allowed" : "pointer",
                fontFamily: "Georgia, serif",
                whiteSpace: "nowrap",
                transition: "all 0.2s",
              }}
            >
              {loading ? "Recherche..." : "Vérifier"}
            </button>
          </form>

          {erreur && (
            <div style={{
              marginTop: "16px",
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
        </div>

        {recherche && (
          <div>
            {badges.length === 0 ? (
              <div style={{
                textAlign: "center",
                padding: "60px 40px",
                background: "white",
                borderRadius: "20px",
                border: "1px solid #F0E8E4",
              }}>
                <div style={{ fontSize: "48px", marginBottom: "16px" }}>🔍</div>
                <h3 style={{ color: "#1a1a1a", marginBottom: "8px" }}>Aucun badge trouvé</h3>
                <p style={{ color: "#999", fontSize: "14px" }}>
                  Cet identifiant ne correspond à aucun badge certifié dans le système.
                </p>
              </div>
            ) : (
              <div>
                <div style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "12px",
                  marginBottom: "24px",
                  background: "#e8f5e9",
                  border: "1px solid #a5d6a7",
                  borderRadius: "12px",
                  padding: "16px 20px",
                }}>
                  <div style={{
                    width: "10px", height: "10px",
                    background: "#1a6b3a",
                    borderRadius: "50%",
                  }} />
                  <div>
                    <div style={{ fontWeight: "700", color: "#1a6b3a", fontSize: "15px" }}>
                      {badges[0].apprenantNom}
                    </div>
                    <div style={{ color: "#1a6b3a", fontSize: "13px", opacity: 0.8 }}>
                      {badges.length} badge{badges.length > 1 ? "s" : ""} certifié{badges.length > 1 ? "s" : ""} sur blockchain
                    </div>
                  </div>
                </div>

                <div style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
                  gap: "20px",
                }}>
                  {badges.map((badge, i) => (
                    <BadgeCard key={i} badge={badge} />
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}