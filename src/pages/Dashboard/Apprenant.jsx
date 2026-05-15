import { useState, useEffect } from "react";
import { useAuth } from "../../contexts/AuthContext";
import { db } from "../../firebase";
import { collection, query, where, getDocs } from "firebase/firestore";
import { ethers } from "ethers";
import { CONTRACT_ADDRESS, CONTRACT_ABI } from "../../constants/contract";
import Navbar from "../../components/Navbar";
import BadgeCard from "../../components/BadgeCard";

export default function Apprenant() {
  const { userProfile } = useAuth();
  const [badges, setBadges] = useState([]);
  const [loading, setLoading] = useState(true);
  const [copie, setCopie] = useState(false);

  useEffect(() => {
    if (userProfile?.apprenantId) {
      chargerBadges();
    }
  }, [userProfile]);

  async function chargerBadges() {
    setLoading(true);
    try {
      const provider = new ethers.JsonRpcProvider("http://127.0.0.1:8545");
      const contrat = new ethers.Contract(CONTRACT_ADDRESS, CONTRACT_ABI, provider);
      const badgesBlockchain = await contrat.getBadgesApprenant(userProfile.apprenantId);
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
    } catch (err) {
      console.error("Erreur chargement badges:", err);
    }
    setLoading(false);
  }

  function copierId() {
    navigator.clipboard.writeText(userProfile.apprenantId);
    setCopie(true);
    setTimeout(() => setCopie(false), 2000);
  }

  return (
    <div style={{ minHeight: "100vh", background: "#F9F9F9", fontFamily: "Georgia, serif" }}>
      <Navbar />
      <div style={{ maxWidth: "1100px", margin: "0 auto", padding: "40px 24px" }}>

        <div style={{
          background: "linear-gradient(135deg, #AB3500 0%, #7C2D12 100%)",
          borderRadius: "20px",
          padding: "36px",
          color: "white",
          marginBottom: "40px",
          position: "relative",
          overflow: "hidden",
        }}>
          <div style={{
            position: "absolute", top: "-40px", right: "-40px",
            width: "180px", height: "180px",
            background: "rgba(255,255,255,0.05)",
            borderRadius: "50%",
          }} />
          <div style={{
            position: "absolute", bottom: "-60px", right: "80px",
            width: "240px", height: "240px",
            background: "rgba(255,255,255,0.03)",
            borderRadius: "50%",
          }} />

          <h1 style={{ fontSize: "26px", fontWeight: "700", margin: "0 0 6px" }}>
            Bonjour, {userProfile?.prenom} !
          </h1>
          <p style={{ margin: "0 0 28px", opacity: 0.8, fontSize: "14px" }}>
            Voici votre portfolio de compétences certifiées sur blockchain
          </p>

          <div style={{
            background: "rgba(255,255,255,0.12)",
            borderRadius: "14px",
            padding: "20px 24px",
            display: "inline-block",
            backdropFilter: "blur(10px)",
          }}>
            <div style={{ fontSize: "11px", opacity: 0.7, marginBottom: "6px", letterSpacing: "1px", textTransform: "uppercase" }}>
              Votre identifiant SkillBadge
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
              <span style={{ fontSize: "22px", fontWeight: "700", letterSpacing: "2px", fontFamily: "monospace" }}>
                {userProfile?.apprenantId}
              </span>
              <button
                onClick={copierId}
                style={{
                  background: copie ? "rgba(255,255,255,0.3)" : "rgba(255,255,255,0.15)",
                  color: "white",
                  border: "1px solid rgba(255,255,255,0.3)",
                  borderRadius: "8px",
                  padding: "6px 14px",
                  cursor: "pointer",
                  fontSize: "12px",
                  fontFamily: "Georgia, serif",
                  transition: "all 0.2s",
                }}
              >
                {copie ? "Copié !" : "Copier"}
              </button>
            </div>
            <div style={{ fontSize: "11px", opacity: 0.6, marginTop: "8px" }}>
              Partagez cet identifiant à votre formateur pour recevoir des badges
            </div>
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "24px" }}>
          <div>
            <h2 style={{ fontSize: "20px", fontWeight: "700", color: "#1a1a1a", margin: "0 0 4px" }}>
              Mes badges
            </h2>
            <p style={{ color: "#999", fontSize: "13px", margin: 0 }}>
              {badges.length} badge{badges.length > 1 ? "s" : ""} certifié{badges.length > 1 ? "s" : ""}
            </p>
          </div>
          <button
            onClick={chargerBadges}
            style={{
              background: "white",
              color: "#AB3500",
              border: "1px solid #F0C4B0",
              borderRadius: "10px",
              padding: "10px 18px",
              cursor: "pointer",
              fontFamily: "Georgia, serif",
              fontSize: "13px",
              fontWeight: "600",
            }}
          >
            Actualiser
          </button>
        </div>

        {loading ? (
          <div style={{ textAlign: "center", padding: "80px", color: "#999" }}>
            Chargement depuis la blockchain...
          </div>
        ) : badges.length === 0 ? (
          <div style={{
            textAlign: "center",
            padding: "80px 40px",
            background: "white",
            borderRadius: "20px",
            border: "1px solid #F0E8E4",
          }}>
            <div style={{ fontSize: "48px", marginBottom: "16px" }}>🎖️</div>
            <h3 style={{ color: "#1a1a1a", marginBottom: "8px" }}>Aucun badge pour le moment</h3>
            <p style={{ color: "#999", fontSize: "14px" }}>
              Partagez votre identifiant <strong>{userProfile?.apprenantId}</strong> à un formateur pour recevoir votre premier badge.
            </p>
          </div>
        ) : (
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
            gap: "24px",
          }}>
            {badges.map((badge, i) => (
              <BadgeCard key={i} badge={badge} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}