// src/App.jsx
import React from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import { AuthProvider, useAuth } from "./context/AuthContext";
import Login from "./components/Login";
import Dashboard from "./components/Dashboard";
import AddMenu from "./components/AddMenu";
import AddTable from "./components/AddTable";
import AddOrder from "./components/AddOrder";
import Reports from "./components/Reports";
import "./index.css";
import { CircularProgress, Box, Fade, Typography } from "@mui/material";
import DashboardOverview from "./components/DashboardOverview";
import LoadingSpinner from "./components/LoadingSpinner";
// const ProtectedRoute = ({ children }) => {
//   const { user } = useAuth();
//   return user ? children : <Navigate to="/login" />;
// };
// ProtectedRoute.jsx or inside App.jsx
const ProtectedRoute = ({ children }) => {
  const { user, loading } = useAuth();

  // Show nothing or a loader until AuthContext finishes checking
  if (loading) {
    return (
      <div className="text-center mt-10 text-gray-600">
        <LoadingSpinner />
      </div>
    );
  }

  // Once loading is done, check if user exists
  return user ? children : <Navigate to="/login" replace />;
};

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="App">
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route
              path="/dashboard"
              element={
                <ProtectedRoute>
                  <Dashboard />
                </ProtectedRoute>
              }
            >
              <Route index element={<DashboardOverview />} />
              <Route path="menu" element={<AddMenu />} />
              <Route path="tables" element={<AddTable />} />
              <Route path="orders" element={<AddOrder />} />
              <Route path="reports" element={<Reports />} />
            </Route>
            <Route path="/" element={<Navigate to="/dashboard" />} />
          </Routes>
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;
