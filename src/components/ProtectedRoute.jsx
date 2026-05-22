import React from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";

export const ProtectedRoute = ({ children, requireAdmin = false }) => {
  const { isAuthenticated, isAdmin, loading } = useAuth();

  if (loading) {
    return (
      <div className="ctr" style={{ height: "100vh" }}>
        <div className="spin"></div>
      </div>
    );
  }

  if (requireAdmin && !isAdmin) {
    return <Navigate to="/admin-login" replace />;
  }

  if (!requireAdmin && !isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return children;
};
