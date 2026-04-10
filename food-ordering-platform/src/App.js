import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          {/* Default route goes to login */}
          <Route path="/" element={<Navigate to="/login" />} />

          {/* Student dashboard - protected */}
          <Route path="/student/dashboard" element={
            <ProtectedRoute allowedRole="student">
              <h1>Student Dashboard</h1>
            </ProtectedRoute>
          } />

          {/* Vendor dashboard - protected */}
          <Route path="/vendor/dashboard" element={
            <ProtectedRoute allowedRole="vendor">
              <h1>Vendor Dashboard</h1>
            </ProtectedRoute>
          } />

          {/* Admin dashboard - protected */}
          <Route path="/admin/dashboard" element={
            <ProtectedRoute allowedRole="admin">
              <h1>Admin Dashboard</h1>
            </ProtectedRoute>
          } />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;