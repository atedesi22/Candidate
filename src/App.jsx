import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Register  from './pages/auth/Register';
import Login  from './pages/auth/Login';
import { AppLayout } from './components/layout/AppLayout';

// Petites maquettes de tests rapides pour le contenu des Dashboards
const CandidateDash = () => <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">📊 Contenu du Dashboard Candidat (Mon score Canada, mes CV...)</div>;
const RecruiterDash = () => <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">💼 Contenu du Dashboard Recruteur (Recherche de talents, matching...)</div>;
const AdminDash = () => <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">⚙️ Contenu de la console Administrateur (Gestion système)</div>;

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Redirection automatique de la racine (/) vers le login */}
        <Route path="/" element={<Navigate to="/login" replace />} />
        
        {/* Tes routes d'authentification */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* ROUTE CANDIDAT */}
        <Route path="/candidate/dashboard" element={
          <AppLayout role="candidate"><CandidateDash /></AppLayout>
        } />

        {/* ROUTE RECRUTEUR */}
        <Route path="/recruiter/dashboard" element={
          <AppLayout role="recruiter"><RecruiterDash /></AppLayout>
        } />

        {/* ROUTE ADMIN */}
        <Route path="/admin/dashboard" element={
          <AppLayout role="admin"><AdminDash /></AppLayout>
        } />
      </Routes>
    </BrowserRouter>
  );
}

export default App;