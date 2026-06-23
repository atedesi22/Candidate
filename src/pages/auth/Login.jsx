import React, { useState } from 'react';
import { Input } from '../../components/ui/Input';
import { Button } from '../../components/ui/Button';
import { Mail, Lock, Shield, ArrowRight, Phone } from 'lucide-react';
import api from '../../services/api'; // Notre configuration Axios

 const Login = () => {
//   const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const navigate = useNavigate();


  const handleClassicLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg('');

    try{
      // Appel vers ton endpoint Laravel (ex: /login)
      const response = await api.post('/login', {
        phone: phone,
        password: password
      });

      // On récupère le token et le rôle renvoyés par ton backend Laravel
      const { token, role } = response.data;

      // Sauvegarde locale de la session
      localStorage.setItem('token', token);
      localStorage.setItem('role', role);

      // Redirection automatique et dynamique selon le rôle de l'utilisateur connecté
      if (role === 'admin') navigate('/admin/dashboard'); 
      else if (role === 'company') navigate('/recruiter/dashboard');
      else navigate('/candidate/dashboard');

    } catch (err) {
      console.error(err);
      setErrorMsg(err.response?.data?.message || 'Numéro de téléphone ou mot de passe incorrect.');
    } finally {
      setLoading(false);
    }
    // console.log('Connexion classique avec :', phone, password);
    // Futur traitement API NexCandidate
  };

  const handleNovaVerseLogin = () => {
    console.log('Connexion via le protocole NovaVerse...');
    // Futur redirect ou pop-up vers l'écosystème NovaVerse
  };

  return (
    <div className="min-h-screen w-full flex bg-white">
      
      {/* SECTION GAUCHE : Visuel & Pitch Pro (Masqué sur mobile) */}
      <div className="hidden lg:flex lg:w-1/2 bg-slate-900 text-white p-12 flex-col justify-between relative overflow-hidden">
        {/* Motif de fond léger */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#1e3a8a]/40 to-slate-900 pointer-events-none" />
        
        <div className="relative z-10">
          <div className="flex items-center gap-2 text-xl font-bold tracking-wider text-white">
            <Shield className="h-6 w-6 text-[#3b82f6]" />
            NEXCANDIDATE
          </div>
        </div>

        <div className="relative z-10 max-w-md">
          <h1 className="text-4xl font-extrabold tracking-tight mb-4 leading-tight">
            Recrutez les meilleurs talents pour le monde de l'emploi.
          </h1>
          <p className="text-slate-400 text-lg">
            Une plateforme d'évaluation et de matching intelligente conçue pour connecter instantanément les employeurs aux profils qualifiés.
          </p>
        </div>

        <div className="relative z-10 text-sm text-slate-500">
          &copy; 2026 NexCandidate Inc. Tous droits réservés.
        </div>
      </div>

      {/* SECTION DROITE : Formulaire d'authentification */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 sm:p-12 bg-slate-50">
        <div className="w-full max-w-md space-y-8 bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
          
          {/* En-tête */}
          <div className="text-center">
            <h2 className="text-2xl font-bold text-slate-900 tracking-tight">
              Ravi de vous revoir
            </h2>
            <p className="text-sm text-slate-500 mt-1">
              Accédez à votre espace recruteur
            </p>
          </div>

          {/* SÉCURITÉ / BOUTON NOVAVERSE */}
          <div className="space-y-3">
            <button
              type="button"
              onClick={handleNovaVerseLogin}
              className="w-full inline-flex items-center justify-center bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-semibold rounded-lg text-sm px-4 py-3 hover:from-purple-700 hover:to-indigo-700 transition-all focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 shadow-sm"
            >
              {/* Icône symbolique en attendant ton logo NovaVerse personnalisé */}
              <span className="mr-2 font-bold tracking-wider text-xs bg-white/20 px-2 py-0.5 rounded">NV</span>
              Se connecter avec NovaVerse
            </button>
            
            {/* Séparateur visuel */}
            <div className="relative flex py-2 items-center">
              <div className="flex-grow border-t border-slate-200"></div>
              <span className="flex-shrink mx-4 text-xs text-slate-400 uppercase tracking-wider">ou connexion classique</span>
              <div className="flex-grow border-t border-slate-200"></div>
            </div>
          </div>

          {/* FORMULAIRE CLASSIQUE */}
          <form onSubmit={handleClassicLogin} className="space-y-5">
            {/* <Input
              id="email"
              label="Adresse email"
              type="email"
              placeholder="nom@entreprise.com"
              icon={Phone}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            /> */}

            <Input
              id="phone"
              label="Numéro de téléphone"
              type="tel"
              placeholder="06 00 00 00 00"
              icon={Phone}
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              required
            />

            <div className="space-y-1">
              <Input
                id="password"
                label="Mot de passe"
                type="password"
                placeholder="••••••••"
                icon={Lock}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <div className="text-right">
                <a href="#" className="text-xs font-medium text-[#1d4ed8] hover:underline">
                  Mot de passe oublié ?
                </a>
              </div>
            </div>

            <Button type="submit" variant="primary" className="w-full py-3 mt-2" icon={ArrowRight} iconPosition="right">
              Se connecter
            </Button>
          </form>

          {/* Lien vers l'inscription */}
          <div className="text-center text-sm text-slate-500 pt-2">
            Nouveau sur la plateforme ?{' '}
            <a href="/register" className="font-medium text-[#1d4ed8] hover:underline">
              Créer un compte
            </a>
          </div>

        </div>
      </div>

    </div>
  );
};

export default Login;