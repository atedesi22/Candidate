import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../services/api'; // Ton instance Axios
import { 
  Briefcase, Users, LayoutDashboard, User, 
  Settings, LogOut, Menu, X, Shield, Star, FileText
} from 'lucide-react';

export const AppLayout = ({ children, role = 'recruiter' }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const navigate = useNavigate();

  // Configuration des menus selon les rôles
  const menus = {
    candidate: [
      { name: 'Mon Tableau de Bord', icon: LayoutDashboard, path: '/candidate/dashboard' },
      { name: 'Mon Profil Professionnel', icon: User, path: '/candidate/profile' },
      { name: 'Mes Offres / Postulations', icon: Briefcase, path: '/candidate/applications' },
    ],
    recruiter: [
      { name: 'Dashboard Recruteur', icon: LayoutDashboard, path: '/recruiter/dashboard' },
      { name: 'Recherche Talents', icon: Users, path: '/recruiter/search' },
      { name: 'Profils Favoris', icon: Star, path: '/recruiter/favorites' },
    ],
    admin: [
      { name: 'Dashboard Admin', icon: LayoutDashboard, path: '/admin/dashboard' },
      { name: 'Gestion Utilisateurs', icon: Users, path: '/admin/users' },
      { name: 'Validation Profils', icon: Shield, path: '/admin/verifications' },
      { name: 'Rapports & Stats', icon: FileText, path: '/admin/reports' },
    ],
  };

  const currentMenu = menus[role] || menus.candidate;

  const handleLogout = async () => {
    try {
      // 1. Appel au serveur Laravel pour invalider le token
      // Note : Axios doit envoyer le token dans les headers (géré par ton fichier api.js)
      await api.post('/logout');
      console.log("Déconnexion réussie côté serveur.");
    } catch (err) {
      // Même si le serveur renvoie une erreur (token déjà expiré par exemple),
      // on continue le nettoyage côté frontend pour ne pas bloquer l'utilisateur.
      console.error("Erreur lors de la déconnexion backend :", err);
    } finally {
      // 2. Nettoyage complet du localStorage du navigateur
      localStorage.removeItem('token');
      localStorage.removeItem('role_id');
      
      // Optionnel : si tu stockes d'autres infos (ex: user_data)
      // localStorage.clear(); // Supprime TOUT le stockage si besoin

      // 3. Redirection stricte vers la page de connexion
      navigate('/login');
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 flex">
      
      {/* SIDEBAR MOBILE (Overlay) */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 z-40 bg-slate-900/40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* SIDEBAR (Fixe sur Desktop, Coulissante sur Mobile) */}
      <aside className={`fixed inset-y-0 left-0 z-50 w-64 bg-slate-900 text-slate-300 transform transition-transform duration-300 lg:translate-x-0 lg:static lg:flex lg:flex-col shrink-0
        ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}
      >
        {/* En-tête Sidebar */}
        <div className="h-16 flex items-center justify-between px-6 border-b border-slate-800">
          <div className="flex items-center gap-2 font-bold text-white tracking-wider">
            <Shield className="h-5 w-5 text-[#3b82f6]" />
            NEXCANDIDATE
          </div>
          <button className="lg:hidden text-slate-400 hover:text-white" onClick={() => setSidebarOpen(false)}>
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Badge Rôle */}
        <div className="px-6 py-3 bg-slate-950/40 text-xs font-semibold uppercase tracking-widest flex items-center gap-2">
          <span className={`h-2 w-2 rounded-full ${role === 'admin' ? 'bg-red-500' : role === 'recruiter' ? 'bg-blue-500' : 'bg-green-500'}`} />
          Espace {role === 'admin' ? 'Admin' : role === 'recruiter' ? 'Recruteur' : 'Candidat'}
        </div>

        {/* Liens de Navigation */}
        <nav className="flex-1 px-4 py-4 space-y-1 overflow-y-auto">
          {currentMenu.map((item, index) => {
            const Icon = item.icon;
            return (
              <button
                key={index}
                onClick={() => {
                  console.log(`Navigation vers : ${item.path}`);
                  setSidebarOpen(false);
                }}
                className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium hover:bg-slate-800 hover:text-white transition-colors text-left"
              >
                <Icon className="h-4 w-4 shrink-0" />
                {item.name}
              </button>
            );
          })}
        </nav>

        {/* Pied de Sidebar (Actions globales) */}
        <div className="p-4 border-t border-slate-800 space-y-1">
          <button className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium hover:bg-slate-800 hover:text-white transition-colors text-left">
            <Settings className="h-4 w-4" /> Parparamètres
          </button>
          <button 
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium text-red-400 hover:bg-red-950/30 hover:text-red-300 transition-colors text-left"
          >
            <LogOut className="h-4 w-4" /> Déconnexion
          </button>
        </div>
      </aside>

      {/* ZONE DE CONTENU PRINCIPALE */}
      <div className="flex-1 flex flex-col min-w-0 overflow-x-hidden">
        
        {/* BARRE SUPÉRIEURE (Navbar) */}
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-6 shrink-0">
          <button 
            className="text-slate-600 hover:text-slate-900 lg:hidden"
            onClick={() => setSidebarOpen(true)}
          >
            <Menu className="h-6 w-6" />
          </button>
          
          <div className="flex items-center gap-4 ml-auto">
            <div className="text-right hidden sm:block">
              <div className="text-sm font-semibold text-slate-800">Emmanuel Bohole</div>
              <div className="text-xs text-slate-400 uppercase font-medium tracking-wider">{role}</div>
            </div>
            <div className="h-9 w-9 bg-[#1d4ed8] text-white font-bold rounded-full flex items-center justify-center shadow-sm">
              EB
            </div>
          </div>
        </header>

        {/* CONTENU DE LA PAGE */}
        <main className="flex-1 p-6 lg:p-8 overflow-y-auto">
          {children}
        </main>
      </div>

    </div>
  );
};