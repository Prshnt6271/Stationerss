// src/components/AppGate.jsx
import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';

export default function AppGate() {
  const hasSeenIntro =
    typeof window !== 'undefined' &&
    sessionStorage.getItem('introSeen') === 'true';

  // If the intro has been seen, render the <Outlet />, which allows access
  // to the nested routes (your main app). Otherwise, redirect to the pencil animation.
  return hasSeenIntro ? <Outlet /> : <Navigate to="/pencil" replace />;
}