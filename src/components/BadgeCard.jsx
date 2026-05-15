export default function BadgeCard({ badge }) {
  const niveauCouleur = {
    "Débutant": "#23619D",
    "Intermédiaire": "#AB3500",
    "Avancé": "#1a6b3a",
    "Expert": "#7C2D12",
  };

  const niveauIcon = {
    "Débutant": "★",
    "Intermédiaire": "★★",
    "Avancé": "★★★",
    "Expert": "★★★★",
  };

  const couleur = niveauCouleur[badge.niveau] || "#AB3500";
  const date = badge.dateEmission
    ? new Date(Number(badge.dateEmission) * 1000).toLocaleDateString("fr-FR")
    : "Date inconnue";

  return (
    <div style={{
      background: "white",
      borderRadius: "16px",
      padding: "24px",
      boxShadow: "0 4px 24px rgba(171,53,0,0.08)",
      border: "1px solid #F0E8E4",
      position: "relative",
      overflow: "hidden",
      transition: "transform 0.2s, box-shadow 0.2s",
    }}
      onMouseOver={e => {
        e.currentTarget.style.transform = "translateY(-4px)";
        e.currentTarget.style.boxShadow = "0 8px 32px rgba(171,53,0,0.16)";
      }}
      onMouseOut={e => {
        e.currentTarget.style.transform = "translateY(0)";
        e.currentTarget.style.boxShadow = "0 4px 24px rgba(171,53,0,0.08)";
      }}
    >
      <div style={{
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        height: "4px",
        background: couleur,
        borderRadius: "16px 16px 0 0"
      }} />

      <div style={{
        width: "56px",
        height: "56px",
        background: couleur + "18",
        borderRadius: "14px",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        marginBottom: "16px",
      }}>
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
          <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z"
            fill={couleur} />
        </svg>
      </div>

      <h3 style={{
        fontFamily: "Georgia, serif",
        fontSize: "17px",
        fontWeight: "700",
        color: "#1a1a1a",
        margin: "0 0 8px",
      }}>
        {badge.competence}
      </h3>

      <div style={{
        display: "inline-flex",
        alignItems: "center",
        gap: "6px",
        background: couleur + "15",
        color: couleur,
        borderRadius: "20px",
        padding: "4px 12px",
        fontSize: "12px",
        fontWeight: "700",
        fontFamily: "Georgia, serif",
        marginBottom: "16px",
      }}>
        <span>{niveauIcon[badge.niveau] || "★"}</span>
        <span>{badge.niveau}</span>
      </div>

      <div style={{
        borderTop: "1px solid #F0E8E4",
        paddingTop: "16px",
        display: "flex",
        flexDirection: "column",
        gap: "6px",
      }}>
        <div style={{ display: "flex", justifyContent: "space-between" }}>
          <span style={{ fontSize: "12px", color: "#999", fontFamily: "Georgia, serif" }}>Formateur</span>
          <span style={{ fontSize: "12px", color: "#333", fontWeight: "600", fontFamily: "Georgia, serif" }}>
            {badge.formateurNom}
          </span>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between" }}>
          <span style={{ fontSize: "12px", color: "#999", fontFamily: "Georgia, serif" }}>Émis le</span>
          <span style={{ fontSize: "12px", color: "#333", fontWeight: "600", fontFamily: "Georgia, serif" }}>
            {date}
          </span>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ fontSize: "12px", color: "#999", fontFamily: "Georgia, serif" }}>Statut</span>
          <span style={{
            fontSize: "11px",
            fontWeight: "700",
            color: badge.valide ? "#1a6b3a" : "#AB3500",
            background: badge.valide ? "#e8f5e9" : "#FFF3EE",
            padding: "2px 10px",
            borderRadius: "10px",
            fontFamily: "Georgia, serif"
          }}>
            {badge.valide ? "Valide" : "Révoqué"}
          </span>
        </div>
      </div>

      {badge.txHash && (
        <div style={{
          marginTop: "12px",
          padding: "8px 12px",
          background: "#F9F9F9",
          borderRadius: "8px",
          fontSize: "10px",
          color: "#999",
          fontFamily: "monospace",
          wordBreak: "break-all",
        }}>
          Tx: {badge.txHash}
        </div>
      )}
    </div>
  );
}