import { createContext, useContext, useEffect, useState } from "react";
import { auth, db } from "../firebase";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
} from "firebase/auth";
import { doc, setDoc, getDoc } from "firebase/firestore";

const AuthContext = createContext();

export function useAuth() {
  return useContext(AuthContext);
}

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null);
  const [userProfile, setUserProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  async function inscrireApprenant(email, password, nom, prenom) {
    const result = await createUserWithEmailAndPassword(auth, email, password);
    const uid = result.user.uid;
    const apprenantId = "SB-" + uid.substring(0, 8).toUpperCase();
    await setDoc(doc(db, "utilisateurs", uid), {
      uid,
      email,
      nom,
      prenom,
      role: "apprenant",
      apprenantId,
      dateInscription: new Date().toISOString(),
    });
    return result;
  }

  async function inscrireFormateur(email, password, nom, prenom, institution, telephone) {
    const result = await createUserWithEmailAndPassword(auth, email, password);
    const uid = result.user.uid;
    await setDoc(doc(db, "utilisateurs", uid), {
      uid,
      email,
      nom,
      prenom,
      role: "formateur",
      statut: "en_attente",
      institution,
      telephone,
      dateInscription: new Date().toISOString(),
    });
    return result;
  }

  async function connexion(email, password) {
    return signInWithEmailAndPassword(auth, email, password);
  }

  async function deconnexion() {
    return signOut(auth);
  }

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      setCurrentUser(user);
      if (user) {
        const docSnap = await getDoc(doc(db, "utilisateurs", user.uid));
        if (docSnap.exists()) {
          setUserProfile(docSnap.data());
        }
      } else {
        setUserProfile(null);
      }
      setLoading(false);
    });
    return unsubscribe;
  }, []);

  const value = {
    currentUser,
    userProfile,
    inscrireApprenant,
    inscrireFormateur,
    connexion,
    deconnexion,
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
}