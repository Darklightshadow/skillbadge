export const CONTRACT_ADDRESS = import.meta.env.VITE_CONTRACT_ADDRESS;

export const CONTRACT_ABI = [
  {
    "anonymous": false,
    "inputs": [
      { "indexed": true, "internalType": "uint256", "name": "id", "type": "uint256" },
      { "indexed": false, "internalType": "string", "name": "apprenantId", "type": "string" },
      { "indexed": false, "internalType": "string", "name": "competence", "type": "string" },
      { "indexed": false, "internalType": "string", "name": "niveau", "type": "string" },
      { "indexed": false, "internalType": "address", "name": "formateurAdresse", "type": "address" }
    ],
    "name": "BadgeEmis",
    "type": "event"
  },
  {
    "anonymous": false,
    "inputs": [
      { "indexed": true, "internalType": "uint256", "name": "id", "type": "uint256" },
      { "indexed": false, "internalType": "string", "name": "apprenantId", "type": "string" }
    ],
    "name": "BadgeRevoque",
    "type": "event"
  },
  {
    "inputs": [
      { "internalType": "string", "name": "_competence", "type": "string" },
      { "internalType": "string", "name": "_niveau", "type": "string" },
      { "internalType": "string", "name": "_apprenantNom", "type": "string" },
      { "internalType": "string", "name": "_apprenantId", "type": "string" },
      { "internalType": "string", "name": "_formateurNom", "type": "string" }
    ],
    "name": "emettreBadge",
    "outputs": [{ "internalType": "uint256", "name": "", "type": "uint256" }],
    "stateMutability": "nonpayable",
    "type": "function"
  },
  {
    "inputs": [{ "internalType": "string", "name": "_apprenantId", "type": "string" }],
    "name": "getBadgesApprenant",
    "outputs": [
      {
        "components": [
          { "internalType": "uint256", "name": "id", "type": "uint256" },
          { "internalType": "string", "name": "competence", "type": "string" },
          { "internalType": "string", "name": "niveau", "type": "string" },
          { "internalType": "string", "name": "apprenantNom", "type": "string" },
          { "internalType": "string", "name": "apprenantId", "type": "string" },
          { "internalType": "address", "name": "formateurAdresse", "type": "address" },
          { "internalType": "string", "name": "formateurNom", "type": "string" },
          { "internalType": "uint256", "name": "dateEmission", "type": "uint256" },
          { "internalType": "bool", "name": "valide", "type": "bool" }
        ],
        "internalType": "struct SkillBadge.Badge[]",
        "name": "",
        "type": "tuple[]"
      }
    ],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [],
    "name": "getTotalBadges",
    "outputs": [{ "internalType": "uint256", "name": "", "type": "uint256" }],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [
      { "internalType": "string", "name": "_apprenantId", "type": "string" },
      { "internalType": "uint256", "name": "_badgeId", "type": "uint256" }
    ],
    "name": "revoquerBadge",
    "outputs": [],
    "stateMutability": "nonpayable",
    "type": "function"
  }
];