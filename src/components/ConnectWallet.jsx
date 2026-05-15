import { useState } from "react";
import { ethers } from "ethers";

export default function ConnectWallet({ onConnected }) {
  const [adresse, setAdresse] = useState(null);
  const [loading, setLoading] = useState(false);
  const [erreur, setErreur] = useState(null);

  async function connecter() {
    setLoading(true);
    setErreur(null);
    try {
      if (!window.ethereum) {
        setErreur("MetaMask n'est pas installé. Veuillez l'installer pour continuer.");
        setLoading(false);
        return;
      }

      const provider = new ethers.BrowserProvider(window.ethereum);
      await provider.send("eth_requestAccounts", []);
      const signer = await provider.getSigner();
      const addr = await signer.getAddress();

      const network = await provider.getNetwork();
      if (network.chainId !== 31337n && network.chainId !== 1337n) {
        try {
          await window.ethereum.request({
            method: "wallet_switchEthereumChain",
            params: [{ chainId: "0x7A69" }],
          });
        } catch {
          setErreur("Veuillez basculer sur le réseau Hardhat Local (chainId 31337) dans MetaMask.");
          setLoading(false);
          return;
        }
      }

      setAdresse(addr);
      if (onConnected) onConnected(addr, signer, provider);
    } catch (err) {
      setErreur("Connexion refusée ou erreur MetaMask.");
    }
    setLoading(false);
  }

  if (adresse) {
    return (
      <div style={{
        display: "flex",
        alignItems: "center",
        gap: "8px",
        background: "#e8f5e9",
        border: "1px solid #a5d6a7",
        borderRadius: "10px",
        padding: "10px 16px",
      }}>
        <div style={{
          width: "8px",
          height: "8px",
          background: "#1a6b3a",
          borderRadius: "50%",
        }} />
        <span style={{
          fontSize: "13px",
          color: "#1a6b3a",
          fontFamily: "monospace",
          fontWeight: "600",
        }}>
          {adresse.substring(0, 6)}...{adresse.substring(38)}
        </span>
        <span style={{
          fontSize: "12px",
          color: "#1a6b3a",
          fontFamily: "Georgia, serif",
        }}>
          connecté
        </span>
      </div>
    );
  }

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
      <button
        onClick={connecter}
        disabled={loading}
        style={{
          display: "flex",
          alignItems: "center",
          gap: "10px",
          background: loading ? "#ccc" : "#1a1a1a",
          color: "white",
          border: "none",
          borderRadius: "10px",
          padding: "12px 20px",
          cursor: loading ? "not-allowed" : "pointer",
          fontFamily: "Georgia, serif",
          fontSize: "14px",
          fontWeight: "600",
          transition: "all 0.2s",
        }}
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
          <rect x="2" y="6" width="20" height="14" rx="2" stroke="white" strokeWidth="2" />
          <path d="M16 13a1 1 0 1 0 2 0 1 1 0 0 0-2 0z" fill="white" />
          <path d="M2 10h20" stroke="white" strokeWidth="2" />
        </svg>
        {loading ? "Connexion en cours..." : "Connecter MetaMask"}
      </button>
      {erreur && (
        <p style={{
          color: "#AB3500",
          fontSize: "12px",
          fontFamily: "Georgia, serif",
          margin: 0,
        }}>
          {erreur}
        </p>
      )}
    </div>
  );
}
