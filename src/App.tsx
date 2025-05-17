import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useAuthStore } from './store/authStore';

// Layout
import MainLayout from './components/layout/MainLayout';

// Pages
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import Dashboard from './pages/Dashboard';
import PoliceRecords from './pages/PoliceRecords';
import CriminalRecords from './pages/CriminalRecords';
import AddPoliceRecord from './pages/AddPoliceRecord';
import AddCriminalRecord from './pages/AddCriminalRecord';
import EditPoliceRecord from './pages/EditPoliceRecord';
import EditCriminalRecord from './pages/EditCriminalRecord';
import NotFound from './pages/NotFound';

// Protected Route Wrapper
const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const { isAuthenticated } = useAuthStore();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return <>{children}</>;
};

function App() {
  return (
    <Router>
      <Routes>
        {/* Public Routes */}
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />

        {/* Protected Routes */}
        <Route
          path="/"
          element={
            <ProtectedRoute>
              <MainLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<Dashboard />} />
          <Route path="police-records" element={<PoliceRecords />} />
          <Route path="criminal-records" element={<CriminalRecords />} />
          <Route path="add-police-record" element={<AddPoliceRecord />} />
          <Route path="add-criminal-record" element={<AddCriminalRecord />} />
          <Route path="edit-police-record/:id" element={<EditPoliceRecord />} />
          <Route path="edit-criminal-record/:id" element={<EditCriminalRecord />} />
        </Route>

        {/* Catch-all for 404 */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Router>
  );
}

export default App;
