import React, { useState } from 'react';
import { Input } from '../../components/ui/Input';
import { Button } from '../../components/ui/Button';
import { User, Mail, Phone, Briefcase, Building, Shield, Lock, ArrowRight, ArrowLeft, Users } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

 const Register = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [role_id, setrole_id] = useState(''); // 'candidate' ou 'company'
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  // Données du formulaire
  const [formData, setFormData] = useState({
    // name: '',
    firstName: '',
    email: '',
    phone: '',
    companyName: '',
    companySize: '',
    password: '',
    confirmPassword: ''
    // role_id_id: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  const nextStep = () => setStep((prev) => prev + 1);
  const prevStep = () => setStep((prev) => prev - 1);

  // const handleSubmit = (e) => {
  //   e.preventDefault();
  //   console.log("Fin de l'inscription ! Rôle :", role_id, "Données :", formData);
  //   // Ici, redirection vers le login
  // };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      setErrorMsg('Les mots de passe ne correspondent pas.');
      return;
    }

    setLoading(true);
    setErrorMsg('');

    try {
      // On prépare les données à envoyer à ton endpoint Laravel (ex: /register)
      const payload = {
        name: formData.firstName,
        email: formData.email,
        phone: formData.phone,
        role_id_id: role_id,
        password: formData.password,
        // Données d'entreprise envoyées uniquement si c'est une entreprise
        ...(role_id === 'company' && {
          company_name: formData.companyName,
          company_size: formData.companySize
        })
      };

      await api.post('/register', payload);

      // Inscription réussie -> On redirige vers le login pour qu'il se connecte avec son numéro
      console.log("Inscription validée par Laravel !");
      navigate('/login');

    } catch (err) {
      console.error(err);
      setErrorMsg(err.response?.data?.message || "Une erreur est survenue lors de l'inscription.");
    } finally {
      setLoading(false);
    }


    // // SIMULATION DE TEST CORRIGÉE
    // try {
    //   // Création du payload pour éviter l'erreur de variable indéfinie
    //   const payload = {
    //     name: formData.firstName,
    //     email: formData.email,
    //     phone: formData.phone,
    //     role_id_id: role_id,
    //     password: formData.password,
    //     ...(role_id === 'company' && {
    //       company_name: formData.companyName,
    //       company_size: formData.companySize
    //     })
    //   };

    //   console.log("Payload complet envoyé :", payload);
      
    //   // Simulation attente réseau
    //   await new Promise(resolve => setTimeout(resolve, 2000));
      
    //   console.log("Simulation réussie ! Redirection...");
    //   navigate('/login');
    // } catch (err) {
    //   setErrorMsg("Erreur d'inscription simulée");
    // } finally {
    //   setLoading(false);
    // }

  }

  return (
    <div className="min-h-screen w-full flex bg-white">
      
      {/* GAUCHE : Pitch visuel invariable */}
      <div className="hidden lg:flex lg:w-1/2 bg-slate-900 text-white p-12 flex-col justify-between relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#1e3a8a]/40 to-slate-900 pointer-events-none" />
        <div className="relative z-10 flex items-center gap-2 text-xl font-bold tracking-wider">
          <Shield className="h-6 w-6 text-[#3b82f6]" /> NEXCANDIDATE
        </div>
        <div className="relative z-10 max-w-md">
          <h1 className="text-4xl font-extrabold tracking-tight mb-4">Recrutez les meilleurs talents pour le monde de l'emploi.</h1>
          <p className="text-slate-400 text-lg">Une plateforme d'évaluation et de matching intelligente conçue pour connecter instantanément les employeurs aux profils qualifiés.</p>
        </div>
        <div className="relative z-10 text-sm text-slate-500">&copy; 2026 NexCandidate Inc. Tous droits réservés</div>
      </div>

      {/* DROITE : Le Stepper de Formulaire */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 bg-slate-50">
        <div className="w-full max-w-md space-y-6 bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
          
          {/* Indicateur de progression visuel */}
          <div className="flex items-center justify-between text-xs text-slate-400 font-medium uppercase tracking-wider mb-2">
            <span>Étape {step} sur {role_id === 'company' ? '4' : '3'}</span>
            <div className="flex gap-1 h-1.5 w-24 bg-slate-100 rounded-full overflow-hidden">
              <div 
                className="bg-[#1d4ed8] transition-all duration-300" 
                style={{ width: `${(step / (role_id === 'company' ? 4 : 3)) * 100}%` }}
              />
            </div>
          </div>

          {/* ---------------- ÉTAPE 1 : INFORMATIONS PERSO ---------------- */}
          {step === 1 && (
            <div className="space-y-5">
              <div>
                <h2 className="text-2xl font-bold text-slate-900">Commençons par le début</h2>
                <p className="text-sm text-slate-500 mt-1">Vos informations personnelles de contact.</p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                {/* <Input id="firstName" label="Prénom" placeholder="John" icon={User} value={formData.firstName} onChange={handleChange} /> */}
                <Input id="firstName" autoComplete="family-name" label="Nom" placeholder="Doe" icon={User} value={formData.firstName} onChange={handleChange} />
              </div>
              <Input id="email" autoComplete="email" label="Adresse Email" type="email" placeholder="john@example.com" icon={Mail} value={formData.email} onChange={handleChange} />
              <Input id="phone" autoComplete="tel" label="Numéro de Téléphone" type="tel" placeholder="+237 6xx xxx xxx" icon={Phone} value={formData.phone} onChange={handleChange} />
              
              <Button onClick={nextStep} className="w-full py-3" icon={ArrowRight} iconPosition="right">Continuer</Button>
            </div>
          )}

          {/* ---------------- ÉTAPE 2 : CHOIX DU RÔLE ---------------- */}
          {step === 2 && (
            <div className="space-y-5">
              <div>
                <h2 className="text-2xl font-bold text-slate-900">Quel est votre profil ?</h2>
                <p className="text-sm text-slate-500 mt-1">Choisissez le type de compte qui vous correspond.</p>
              </div>
              <div className="grid grid-cols-1 gap-4">
                <button
                  type="button"
                  onClick={() => setrole_id('candidate')}
                  className={`flex items-center gap-4 p-4 rounded-xl border text-left transition-all ${role_id === 'candidate' ? 'border-[#1d4ed8] bg-blue-50/50 ring-2 ring-[#1d4ed8]/20' : 'border-slate-200 hover:border-slate-300'}`}
                >
                  <div className={`p-3 rounded-lg ${role_id === 'candidate' ? 'bg-[#1d4ed8] text-white' : 'bg-slate-100 text-slate-600'}`}>
                    <Briefcase className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-slate-900">Je suis un Candidat</h3>
                    <p className="text-xs text-slate-500">Je cherche un emploi ou une opportunité au Canada.</p>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => setrole_id('company')}
                  className={`flex items-center gap-4 p-4 rounded-xl border text-left transition-all ${role_id === 'company' ? 'border-[#1d4ed8] bg-blue-50/50 ring-2 ring-[#1d4ed8]/20' : 'border-slate-200 hover:border-slate-300'}`}
                >
                  <div className={`p-3 rounded-lg ${role_id === 'company' ? 'bg-[#1d4ed8] text-white' : 'bg-slate-100 text-slate-600'}`}>
                    <Building className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-slate-900">Je suis une Entreprise / Recruteur</h3>
                    <p className="text-xs text-slate-500">Je souhaite évaluer et recruter des talents qualifiés.</p>
                  </div>
                </button>
              </div>
              <div className="flex gap-3 pt-2">
                <Button variant="outline" onClick={prevStep} icon={ArrowLeft}>Retour</Button>
                <Button onClick={nextStep} className="flex-1" disabled={!role_id} icon={ArrowRight} iconPosition="right">Continuer</Button>
              </div>
            </div>
          )}

          {/* ---------------- ÉTAPE 3 : INFOS PRO (ENTREPRISE UNIQUEMENT) ---------------- */}
          {step === 3 && role_id === 'company' && (
            <div className="space-y-5">
              <div>
                <h2 className="text-2xl font-bold text-slate-900">Votre Entreprise</h2>
                <p className="text-sm text-slate-500 mt-1">Parlez-nous un peu de votre structure professionnelle.</p>
              </div>
              <Input id="companyName" label="Nom de l'entreprise" placeholder="Tech Solutions Inc." icon={Building} value={formData.companyName} onChange={handleChange} />
              <Input id="companySize" label="Taille de l'entreprise (Employés)" placeholder="ex: 10-50, 100-500" icon={Users} value={formData.companySize} onChange={handleChange} />
              <div className="flex gap-3 pt-2">
                <Button variant="outline" onClick={prevStep} icon={ArrowLeft}>Retour</Button>
                <Button onClick={nextStep} className="flex-1" icon={ArrowRight} iconPosition="right">Continuer</Button>
              </div>
            </div>
          )}

          {/* ---------------- ÉTAPE FINALE : MOT DE PASSE (Candidat Étape 3, Entreprise Étape 4) ---------------- */}
          {((step === 3 && role_id === 'candidate') || (step === 4 && role_id === 'company')) && (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <h2 className="text-2xl font-bold text-slate-900">Sécurisez votre compte</h2>
                <p className="text-sm text-slate-500 mt-1">Créez votre mot de passe secret.</p>
              </div>
              <Input id="password" autoComplete="new-password" label="Mot de passe" type="password" placeholder="••••••••" icon={Lock} value={formData.password} onChange={handleChange} required />
              <Input id="confirmPassword" autoComplete="new-password" label="Confirmer le mot de passe" type="password" placeholder="••••••••" icon={Lock} value={formData.confirmPassword} onChange={handleChange} required />
              <div className="flex gap-3 pt-2">
                <Button type="button" variant="outline" onClick={prevStep} icon={ArrowLeft}>Retour</Button>
                {/* <Button type="submit" className="flex-1 bg-green-600 hover:bg-green-700 focus:ring-green-500">Finaliser l'inscription</Button> */}
                <button type="submit" className="w-full bg-green-600 text-white p-3 rounded-lg">Finaliser</button>
              </div>
            </form>
          )}

          {/* Redirection Login globale */}
          {step === 1 && (
            <div className="text-center text-sm text-slate-500 pt-2">
              Déjà inscrit ? <a href="/login" className="font-medium text-[#1d4ed8] hover:underline">Se connecter</a>
            </div>
          )}

        </div>
      </div>

    </div>
  );
};

export default Register;