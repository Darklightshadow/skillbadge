const hre = require("hardhat");

async function main() {
  console.log("Déploiement du contrat SkillBadge...");

  const SkillBadge = await hre.ethers.getContractFactory("SkillBadge");
  const skillBadge = await SkillBadge.deploy();

  await skillBadge.waitForDeployment();

  const address = await skillBadge.getAddress();
  
  console.log("✅ Contrat déployé avec succès !");
  console.log("📍 Adresse du contrat :", address);
  console.log("");
  console.log("👉 Copie cette adresse dans ton fichier .env :");
  console.log("VITE_CONTRACT_ADDRESS=" + address);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});