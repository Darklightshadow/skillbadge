import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "./contexts/AuthContext";
import ProtectedRoute from "./components/ProtectedRoute";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Apprenant from "./pages/Dashboard/Apprenant";
import Formateur from "./pages/Dashboard/Formateur";
import Admin from "./pages/Dashboard/Admin";
import Verifier from "./pages/Public/Verifier";

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Navigate to="/login" />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/verifier" element={<Verifier />} />

          <Route path="/apprenant" element={
            <ProtectedRoute roles={["apprenant"]}>
              <Apprenant />
            </ProtectedRoute>
          } />

          <Route path="/formateur" element={
            <ProtectedRoute roles={["formateur"]}>
              <Formateur />
            </ProtectedRoute>
          } />

          <Route path="/admin" element={
            <ProtectedRoute roles={["admin"]}>
              <Admin />
            </ProtectedRoute>
          } />

          <Route path="*" element={<Navigate to="/login" />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}