import { useState, useEffect } from "react";
import { db } from "../../firebase";
import {
  collection, query, where, getDocs, doc, updateDoc
} from "firebase/firestore";
import Navbar from "../../components/Navbar";

export default function Admin() {
  const [formateurs, setFormateurs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filtre, setFiltre] = useState("en_attente");

  useEffect(() => {
    chargerFormateurs();
  }, [filtre]);

  async function chargerFormateurs() {
    setLoading(true);
    try {
      const q = query(
        collection(db, "utilisateurs"),
        where("role", "==", "formateur"),
        where("statut", "==", filtre)
      );
      const snap = await getDocs(q);
      setFormateurs(snap.docs.map(d => ({ id: d.id, ...d.data() })));
    } catch (err) {
      console.error(err);
    }
    setLoading(false);
  }

  async function changerStatut(uid, statut) {
    await updateDoc(doc(db, "utilisateurs", uid), { statut });
    chargerFormateurs();
  }

  const statutCouleur = {
    en_attente: { bg: "#FFF8E1", color: "#F59E0B", label: "En attente" },
    valide: { bg: "#e8f5e9", color: "#1a6b3a", label: "Validé" },
    rejete: { bg: "#FFF3EE", color: "#AB3500", label: "Rejeté" },
  };

  return (
    <div style={{ minHeight: "100vh", background: "#F9F9F9", fontFamily: "Georgia, serif" }}>
      <Navbar />
      <div style={{ maxWidth: "1000px", margin: "0 auto", padding: "40px 24px" }}>

        <div style={{
          background: "linear-gradient(135deg, #1a1a1a 0%, #333 100%)",
          borderRadius: "20px",
          padding: "32px",
          color: "white",
          marginBottom: "32px",
        }}>
          <h1 style={{ fontSize: "24px", fontWeight: "700", margin: "0 0 6px" }}>
            Administration SkillBadge
          </h1>
          <p style={{ margin: 0, opacity: 0.6, fontSize: "14px" }}>
            Validation des comptes formateurs
          </p>
        </div>

        <div style={{
          display: "flex",
          gap: "8px",
          marginBottom: "24px",
          background: "white",
          borderRadius: "14px",
          padding: "6px",
          boxShadow: "0 2px 12px rgba(0,0,0,0.06)",
          border: "1px solid #F0E8E4",
          width: "fit-content",
        }}>
          {["en_attente", "valide", "rejete"].map(s => (
            <button
              key={s}
              onClick={() => setFiltre(s)}
              style={{
                padding: "10px 20px",
                border: "none",
                borderRadius: "10px",
                background: filtre === s ? "#AB3500" : "transparent",
                color: filtre === s ? "white" : "#999",
                fontFamily: "Georgia, serif",
                fontSize: "13px",
                fontWeight: "600",
                cursor: "pointer",
                transition: "all 0.2s",
              }}
            >
              {statutCouleur[s].label}
            </button>
          ))}
        </div>

        {loading ? (
          <div style={{ textAlign: "center", padding: "80px", color: "#999" }}>
            Chargement...
          </div>
        ) : formateurs.length === 0 ? (
          <div style={{
            textAlign: "center",
            padding: "80px 40px",
            background: "white",
            borderRadius: "20px",
            border: "1px solid #F0E8E4",
          }}>
            <div style={{ fontSize: "48px", marginBottom: "16px" }}>📭</div>
            <h3 style={{ color: "#1a1a1a", marginBottom: "8px" }}>
              Aucun formateur {statutCouleur[filtre].label.toLowerCase()}
            </h3>
          </div>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            {formateurs.map(f => (
              <div key={f.id} style={{
                background: "white",
                borderRadius: "16px",
                padding: "24px",
                boxShadow: "0 4px 24px rgba(171,53,0,0.06)",
                border: "1px solid #F0E8E4",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: "24px",
              }}>
                <div style={{ flex: 1 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "8px" }}>
                    <div style={{
                      width: "44px",
                      height: "44px",
                      background: "#FFF3EE",
                      borderRadius: "12px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: "18px",
                      fontWeight: "700",
                      color: "#AB3500",
                    }}>
                      {f.prenom?.[0]}{f.nom?.[0]}
                    </div>
                    <div>
                      <div style={{ fontWeight: "700", fontSize: "16px", color: "#1a1a1a" }}>
                        {f.prenom} {f.nom}
                      </div>
                      <div style={{ fontSize: "13px", color: "#999" }}>
                        {f.email}
                      </div>
                    </div>
                  </div>

                  <div style={{ display: "flex", gap: "24px", marginTop: "12px" }}>
                    <div>
                      <div style={{ fontSize: "11px", color: "#bbb", marginBottom: "2px" }}>Institution</div>
                      <div style={{ fontSize: "13px", color: "#333", fontWeight: "600" }}>{f.institution}</div>
                    </div>
                    <div>
                      <div style={{ fontSize: "11px", color: "#bbb", marginBottom: "2px" }}>Téléphone</div>
                      <div style={{ fontSize: "13px", color: "#333", fontWeight: "600" }}>{f.telephone}</div>
                    </div>
                    <div>
                      <div style={{ fontSize: "11px", color: "#bbb", marginBottom: "2px" }}>Inscription</div>
                      <div style={{ fontSize: "13px", color: "#333", fontWeight: "600" }}>
                        {new Date(f.dateInscription).toLocaleDateString("fr-FR")}
                      </div>
                    </div>
                  </div>
                </div>

                <div style={{ display: "flex", flexDirection: "column", gap: "8px", minWidth: "160px" }}>
                  <div style={{
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    padding: "6px 14px",
                    borderRadius: "20px",
                    background: statutCouleur[f.statut]?.bg,
                    color: statutCouleur[f.statut]?.color,
                    fontSize: "12px",
                    fontWeight: "700",
                    marginBottom: "8px",
                  }}>
                    {statutCouleur[f.statut]?.label}
                  </div>

                  {f.statut !== "valide" && (
                    <button
                      onClick={() => changerStatut(f.id, "valide")}
                      style={{
                        background: "#e8f5e9",
                        color: "#1a6b3a",
                        border: "1px solid #a5d6a7",
                        borderRadius: "8px",
                        padding: "8px 16px",
                        cursor: "pointer",
                        fontFamily: "Georgia, serif",
                        fontSize: "13px",
                        fontWeight: "600",
                      }}
                    >
                      Valider
                    </button>
                  )}

                  {f.statut !== "rejete" && (
                    <button
                      onClick={() => changerStatut(f.id, "rejete")}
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
                      }}
                    >
                      Rejeter
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}