import React, { useState } from 'react';
import { 
  Mail, Lock, School, Eye, EyeOff, Users, Building2, 
  TrendingUp, LogOut, ShieldCheck, BarChart3, FileText, 
  GraduationCap, Bell, UserCheck, CheckCircle2, PlusCircle,
  UserPlus, MapPin, List, AlertCircle, Filter, Menu, LayoutDashboard,
  Wallet, ArrowDownRight, ArrowUpRight, Receipt, Coins, History, X,
  CreditCard, Plus, Trash2, Calendar, Sparkles, Search, ChevronLeft, ChevronRight,
  Award, FileSpreadsheet, FileCheck, Send, MessageSquare, CheckSquare, Printer, BookOpen, Clock
} from 'lucide-react';

export default function App() {
  const [showPassword, setShowPassword] = useState(false);
  const [showNewUserPassword, setShowNewUserPassword] = useState(false);

  return (
    <div className="min-h-screen bg-slate-50 font-sans antialiased text-slate-900 selection:bg-blue-500 selection:text-white">
      {/* 1. VUE DE CONNEXION (Visuelle par défaut) */}
      <div id="login-view" className="min-h-screen flex flex-col justify-center items-center p-4 sm:p-6 lg:p-8">
        {/* Background Subtle Gradient Blobs */}
        <div className="fixed inset-0 pointer-events-none overflow-hidden">
          <div className="absolute -top-40 -right-40 w-96 h-96 bg-blue-100/60 rounded-full blur-3xl" />
          <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-indigo-100/60 rounded-full blur-3xl" />
        </div>

        <div className="w-full max-w-md relative z-10">
          {/* Card Container */}
          <div className="bg-white rounded-2xl shadow-xl shadow-slate-200/60 border border-slate-100 p-6 sm:p-8">
            
            {/* Header */}
            <div className="text-center mb-8">
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-[#337AB7] text-white mb-4 shadow-md shadow-[#337AB7]/25">
                <School className="w-7 h-7" />
              </div>
              <h1 className="text-2xl font-bold text-[#004080] tracking-tight">
                Connexion - Gestion Scolaire
              </h1>
              <p className="text-sm text-[#333333]/70 mt-2">
                Accédez à votre espace d'administration et de suivi
              </p>
            </div>

            {/* Form UI */}
            <form onSubmit={(e) => e.preventDefault()} className="space-y-5" noValidate>
              
              {/* Email Field */}
              <div>
                <label 
                  htmlFor="email" 
                  className="block text-sm font-semibold text-[#333333] mb-1.5"
                >
                  Email
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                    <Mail className="w-5 h-5" />
                  </div>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    placeholder="nom@ecole.fr"
                    className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-[#333333] text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#337AB7]/20 focus:border-[#337AB7] focus:bg-white transition-all"
                    required
                  />
                </div>
              </div>

              {/* Password Field */}
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label 
                    htmlFor="password" 
                    className="block text-sm font-semibold text-[#333333]"
                  >
                    Mot de passe
                  </label>
                </div>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                    <Lock className="w-5 h-5" />
                  </div>
                  <input
                    type={showPassword ? 'text' : 'password'}
                    id="password"
                    name="password"
                    placeholder="••••••••"
                    className="w-full pl-10 pr-10 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-[#333333] text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#337AB7]/20 focus:border-[#337AB7] focus:bg-white transition-all"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-slate-600 transition-colors"
                    aria-label={showPassword ? 'Masquer le mot de passe' : 'Afficher le mot de passe'}
                  >
                    {showPassword ? (
                      <EyeOff className="w-4 h-4" />
                    ) : (
                      <Eye className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </div>

              {/* Zone vide pour afficher les messages d'erreur */}
              <div 
                id="error-message" 
                className="empty:hidden min-h-[0px] text-sm text-red-600 bg-red-50/80 border border-red-200/80 rounded-xl p-3 transition-all"
                aria-live="polite"
              ></div>

              {/* Submit Button CTA Orange #FF6600 */}
              <button
                type="submit"
                id="submit-btn"
                className="btn-cta w-full bg-[#FF6600] hover:bg-[#E65C00] active:bg-[#CC5200] text-white font-semibold py-2.5 px-4 rounded-xl shadow-md shadow-[#FF6600]/25 hover:shadow-lg hover:shadow-[#FF6600]/35 transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer mt-2"
              >
                Se connecter
              </button>
            </form>

            {/* Footer branding notice */}
            <div className="mt-8 pt-6 border-t border-slate-100 text-center text-xs text-slate-400">
              Portail de Gestion Scolaire — Connexion Sécurisée
            </div>
          </div>
        </div>
      </div>

      {/* 2. VUE TABLEAU DE BORD (DASHBOARD) DU DG - INITIALEMENT CACHÉE (display: none) */}
      <div 
        id="dg-dashboard" 
        style={{ display: 'none' }} 
        className="h-screen bg-slate-50 flex flex-col overflow-hidden"
      >
        {/* Navigation Bar */}
        <header className="bg-[#004080] text-white border-b border-[#002B57] sticky top-0 z-30 shadow-md h-16 flex-shrink-0">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center justify-between">
            <div className="flex items-center gap-3">
              <button
                type="button"
                id="sidebar-toggle-btn"
                className="p-2 text-white/80 hover:text-white hover:bg-white/10 rounded-xl transition-colors cursor-pointer border border-white/20"
                title="Masquer / Afficher le menu latéral"
              >
                <Menu className="w-5 h-5" />
              </button>

              <div className="w-10 h-10 rounded-xl bg-[#337AB7] flex items-center justify-center text-white shadow-md shadow-black/20">
                <School className="w-5 h-5" />
              </div>
              <div>
                <h2 className="font-bold text-white leading-tight">Portail Direction Générale</h2>
                <p className="text-xs text-blue-200">Groupe Scolaire Assifa — Vision Globale</p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="hidden sm:flex items-center gap-2 bg-white/10 px-3.5 py-1.5 rounded-lg border border-white/20 text-xs font-semibold text-white">
                <ShieldCheck className="w-4 h-4 text-[#FF6600]" />
                <span id="dg-user-info" className="flex items-center gap-1.5">
                  <span id="dg-user-name" className="text-white font-bold">Directeur Général</span>
                  <span className="text-white/40">•</span>
                  <span>Rôle: <span id="dg-user-role" className="text-orange-300 font-bold">DG</span></span>
                  <span className="text-white/40">•</span>
                  <span>Annexe: <span id="dg-user-annexe" className="text-blue-200 font-bold">ALL</span></span>
                </span>
              </div>

              <button
                type="button"
                id="logout-btn"
                className="inline-flex items-center gap-2 hover:opacity-90 text-white text-xs font-semibold px-3 py-2 rounded-xl border border-white/20 transition-all cursor-pointer shadow-xs"
                style={{ backgroundColor: '#FF6600' }}
              >
                <LogOut className="w-4 h-4 text-white" />
                <span>Se déconnecter</span>
              </button>
            </div>
          </div>
        </header>

        {/* Dashboard Body with Left Sidebar */}
        <div className="flex-1 flex overflow-hidden relative">
          {/* Barre Latérale de Menu à gauche (Sidebar) */}
          <aside 
            id="sidebar-menu" 
            className="w-64 bg-white border-r border-slate-200/80 p-4 space-y-6 flex-shrink-0 transition-all duration-300 shadow-xs h-full flex flex-col justify-between overflow-y-auto z-20 hidden lg:flex"
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between px-1 pb-3 border-b border-slate-100">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-500 sidebar-header-title">
                  <Menu className="w-4 h-4 text-blue-600 flex-shrink-0" />
                  <span className="sidebar-text truncate">Barre Latérale</span>
                </div>
                <button
                  type="button"
                  id="sidebar-collapse-btn"
                  title="Réduire / Agrandir le menu latéral"
                  className="p-1.5 text-slate-500 hover:text-slate-800 hover:bg-slate-100 rounded-lg transition-colors cursor-pointer"
                >
                  <ChevronLeft id="sidebar-collapse-icon" className="w-4 h-4 transition-transform duration-300" />
                </button>
              </div>

              {/* Navigation des options du menu */}
              <nav className="space-y-1.5" id="sidebar-nav-container">
                {/* Item 1: Tableau de bord */}
                <button
                  type="button"
                  id="nav-item-dashboard"
                  data-tab="dashboard"
                  title="Tableau de bord"
                  className="sidebar-nav-btn w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl bg-blue-50 text-blue-700 font-bold text-xs border border-blue-100 shadow-2xs transition-all cursor-pointer text-left"
                >
                  <LayoutDashboard className="w-4 h-4 text-blue-600 flex-shrink-0" />
                  <span className="sidebar-text truncate">Tableau de bord</span>
                </button>

                {/* Item 2: Gestions des classes et notes */}
                <button
                  type="button"
                  id="nav-item-classes"
                  data-tab="classes"
                  title="Gestions des classes et notes"
                  className="sidebar-nav-btn w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-slate-600 hover:text-slate-900 hover:bg-slate-100/80 font-semibold text-xs border border-transparent transition-all cursor-pointer text-left"
                >
                  <GraduationCap className="w-4 h-4 text-indigo-600 flex-shrink-0" />
                  <span className="sidebar-text truncate">Gestions des classes et notes</span>
                </button>

                {/* Item 3: Gestions élève */}
                <button
                  type="button"
                  id="nav-item-eleves"
                  data-tab="eleves"
                  title="Gestions élève"
                  className="sidebar-nav-btn w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-slate-600 hover:text-slate-900 hover:bg-slate-100/80 font-semibold text-xs border border-transparent transition-all cursor-pointer text-left"
                >
                  <BookOpen className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                  <span className="sidebar-text truncate">Gestions élève</span>
                </button>

                {/* Item 4: La Caisse */}
                <button
                  type="button"
                  id="nav-item-caisse"
                  data-tab="caisse"
                  title="La Caisse"
                  className="sidebar-nav-btn w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-slate-600 hover:text-slate-900 hover:bg-slate-100/80 font-semibold text-xs border border-transparent transition-all cursor-pointer text-left"
                >
                  <Wallet className="w-4 h-4 text-amber-600 flex-shrink-0" />
                  <span className="sidebar-text truncate">La Caisse</span>
                </button>

                {/* Options réservées à la Direction Générale (DG) */}
                
                {/* Option DG 1: Ajouter une Annexe */}
                <button
                  type="button"
                  id="nav-item-ajouter-annexe"
                  data-tab="ajouter-annexe"
                  title="Ajouter une Annexe"
                  style={{ display: 'none' }}
                  className="sidebar-nav-btn w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-slate-600 hover:text-slate-900 hover:bg-slate-100/80 font-semibold text-xs border border-transparent transition-all cursor-pointer text-left hidden"
                >
                  <Building2 className="w-4 h-4 text-blue-600 flex-shrink-0" />
                  <span className="sidebar-text truncate">Ajouter une Annexe</span>
                </button>

                {/* Option DG 2: Créer un Compte Responsable */}
                <button
                  type="button"
                  id="nav-item-creer-compte"
                  data-tab="creer-compte"
                  title="Créer un Compte"
                  style={{ display: 'none' }}
                  className="sidebar-nav-btn w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-slate-600 hover:text-slate-900 hover:bg-slate-100/80 font-semibold text-xs border border-transparent transition-all cursor-pointer text-left hidden"
                >
                  <UserPlus className="w-4 h-4 text-purple-600 flex-shrink-0" />
                  <span className="sidebar-text truncate">Créer un Compte</span>
                </button>

                {/* Option DG 3: Vue d'ensemble des Annexes */}
                <button
                  type="button"
                  id="nav-item-vue-annexes"
                  data-tab="vue-annexes"
                  title="Vue d'ensemble Annexes"
                  style={{ display: 'none' }}
                  className="sidebar-nav-btn w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-slate-600 hover:text-slate-900 hover:bg-slate-100/80 font-semibold text-xs border border-transparent transition-all cursor-pointer text-left hidden"
                >
                  <BarChart3 className="w-4 h-4 text-indigo-600 flex-shrink-0" />
                  <span className="sidebar-text truncate">Vue d'ensemble Annexes</span>
                </button>

                {/* Item 5: Inscription Élève (Secrétariat uniquement) */}
                <button
                  type="button"
                  id="nav-item-inscription"
                  data-tab="inscription"
                  title="Inscription Élève"
                  style={{ display: 'none' }}
                  className="sidebar-nav-btn w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-slate-600 hover:text-slate-900 hover:bg-slate-100/80 font-semibold text-xs border border-transparent transition-all cursor-pointer text-left hidden"
                >
                  <UserPlus className="w-4 h-4 text-blue-600 flex-shrink-0" />
                  <span className="sidebar-text truncate">Inscription Élève</span>
                </button>

                {/* Item 6: Comptabilité & Finance (Comptable DAF) */}
                <button
                  type="button"
                  id="nav-item-comptabilite"
                  data-tab="comptabilite"
                  title="Comptabilité & Finance"
                  style={{ display: 'none' }}
                  className="sidebar-nav-btn w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-slate-600 hover:text-slate-900 hover:bg-slate-100/80 font-semibold text-xs border border-transparent transition-all cursor-pointer text-left hidden"
                >
                  <Receipt className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                  <span className="sidebar-text truncate">Comptabilité & Finance</span>
                </button>

                {/* Items réservés au Service Scolarité */}
                
                {/* Item Scolarité 1: Gestion des notes */}
                <button
                  type="button"
                  id="nav-item-notes"
                  data-tab="notes"
                  title="Gestion des notes"
                  style={{ display: 'none' }}
                  className="sidebar-nav-btn w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-slate-600 hover:text-slate-900 hover:bg-slate-100/80 font-semibold text-xs border border-transparent transition-all cursor-pointer text-left hidden"
                >
                  <FileSpreadsheet className="w-4 h-4 text-indigo-600 flex-shrink-0" />
                  <span className="sidebar-text truncate">Gestion des notes</span>
                </button>

                {/* Item Scolarité 2: Gestion des passages */}
                <button
                  type="button"
                  id="nav-item-passages"
                  data-tab="passages"
                  title="Gestion des passages"
                  style={{ display: 'none' }}
                  className="sidebar-nav-btn w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-slate-600 hover:text-slate-900 hover:bg-slate-100/80 font-semibold text-xs border border-transparent transition-all cursor-pointer text-left hidden"
                >
                  <Award className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                  <span className="sidebar-text truncate">Gestion des passages</span>
                </button>

                {/* Item Scolarité 3: Certificat scolaire */}
                <button
                  type="button"
                  id="nav-item-certificats"
                  data-tab="certificats"
                  title="Certificat scolaire"
                  style={{ display: 'none' }}
                  className="sidebar-nav-btn w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-slate-600 hover:text-slate-900 hover:bg-slate-100/80 font-semibold text-xs border border-transparent transition-all cursor-pointer text-left hidden"
                >
                  <FileCheck className="w-4 h-4 text-blue-600 flex-shrink-0" />
                  <span className="sidebar-text truncate">Certificat scolaire</span>
                </button>

                {/* Item Scolarité 4: Communications et notifications */}
                <button
                  type="button"
                  id="nav-item-communications"
                  data-tab="communications"
                  title="Communications & notifications"
                  style={{ display: 'none' }}
                  className="sidebar-nav-btn w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-slate-600 hover:text-slate-900 hover:bg-slate-100/80 font-semibold text-xs border border-transparent transition-all cursor-pointer text-left hidden"
                >
                  <Bell className="w-4 h-4 text-purple-600 flex-shrink-0" />
                  <span className="sidebar-text truncate">Communications & notifications</span>
                </button>

                {/* Items réservés au Directeur Programmation et Études (DPE) */}
                
                {/* Item DPE 1: Configurations des Matières/UV */}
                <button
                  type="button"
                  id="nav-item-matieres"
                  data-tab="matieres"
                  title="Configurations des Matières/UV"
                  style={{ display: 'none' }}
                  className="sidebar-nav-btn w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-slate-600 hover:text-slate-900 hover:bg-slate-100/80 font-semibold text-xs border border-transparent transition-all cursor-pointer text-left hidden"
                >
                  <BookOpen className="w-4 h-4 text-indigo-600 flex-shrink-0" />
                  <span className="sidebar-text truncate">Configurations des Matières/UV</span>
                </button>

                {/* Item DPE 2: Programmation des cours */}
                <button
                  type="button"
                  id="nav-item-programmation"
                  data-tab="programmation"
                  title="Programmation des cours"
                  style={{ display: 'none' }}
                  className="sidebar-nav-btn w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-slate-600 hover:text-slate-900 hover:bg-slate-100/80 font-semibold text-xs border border-transparent transition-all cursor-pointer text-left hidden"
                >
                  <Calendar className="w-4 h-4 text-blue-600 flex-shrink-0" />
                  <span className="sidebar-text truncate">Programmation des cours</span>
                </button>

                {/* Item DPE 3: Gestion des classes */}
                <button
                  type="button"
                  id="nav-item-attributions"
                  data-tab="attributions"
                  title="Gestion des classes"
                  style={{ display: 'none' }}
                  className="sidebar-nav-btn w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-slate-600 hover:text-slate-900 hover:bg-slate-100/80 font-semibold text-xs border border-transparent transition-all cursor-pointer text-left hidden"
                >
                  <CheckSquare className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                  <span className="sidebar-text truncate">Gestion des classes</span>
                </button>

                {/* Item DPE 4: Gestions des enseignants */}
                <button
                  type="button"
                  id="nav-item-enseignants"
                  data-tab="enseignants"
                  title="Gestions des enseignants"
                  style={{ display: 'none' }}
                  className="sidebar-nav-btn w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-slate-600 hover:text-slate-900 hover:bg-slate-100/80 font-semibold text-xs border border-transparent transition-all cursor-pointer text-left hidden"
                >
                  <UserCheck className="w-4 h-4 text-purple-600 flex-shrink-0" />
                  <span className="sidebar-text truncate">Gestions des enseignants</span>
                </button>

                {/* Item DPE 5: Cahier de texte (Consultation) */}
                <button
                  type="button"
                  id="nav-item-cahier-dpe"
                  data-tab="cahier-dpe"
                  title="Cahier de Texte (Consultation)"
                  style={{ display: 'none' }}
                  className="sidebar-nav-btn w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-slate-600 hover:text-slate-900 hover:bg-slate-100/80 font-semibold text-xs border border-transparent transition-all cursor-pointer text-left hidden"
                >
                  <BookOpen className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                  <span className="sidebar-text truncate">Cahier de Texte</span>
                </button>

                {/* Item Enseignant: Espace Enseignant */}
                <button
                  type="button"
                  id="nav-item-espace-enseignant"
                  data-tab="espace-enseignant"
                  title="Espace Enseignant"
                  style={{ display: 'none' }}
                  className="sidebar-nav-btn w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-slate-600 hover:text-slate-900 hover:bg-slate-100/80 font-semibold text-xs border border-transparent transition-all cursor-pointer text-left hidden"
                >
                  <GraduationCap className="w-4 h-4 text-purple-600 flex-shrink-0" />
                  <span className="sidebar-text truncate">Espace Enseignant</span>
                </button>

                {/* Item Enseignant: Rémunération */}
                <button
                  type="button"
                  id="nav-item-remuneration"
                  data-tab="remuneration"
                  title="Rémunération & Salaires"
                  style={{ display: 'none' }}
                  className="sidebar-nav-btn w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-slate-600 hover:text-slate-900 hover:bg-slate-100/80 font-semibold text-xs border border-transparent transition-all cursor-pointer text-left hidden"
                >
                  <Coins className="w-4 h-4 text-amber-600 flex-shrink-0" />
                  <span className="sidebar-text truncate">Rémunération</span>
                </button>

                {/* Item Parent: Espace Parents */}
                <button
                  type="button"
                  id="nav-item-espace-parents"
                  data-tab="espace-parents"
                  title="Espace Parents"
                  style={{ display: 'none' }}
                  className="sidebar-nav-btn w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-slate-600 hover:text-slate-900 hover:bg-slate-100/80 font-semibold text-xs border border-transparent transition-all cursor-pointer text-left hidden"
                >
                  <Users className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                  <span className="sidebar-text truncate">Espace Parents</span>
                </button>

                {/* Item Élève: Espace Élèves */}
                <button
                  type="button"
                  id="nav-item-espace-eleves"
                  data-tab="espace-eleves"
                  title="Espace Élèves"
                  style={{ display: 'none' }}
                  className="sidebar-nav-btn w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-slate-600 hover:text-slate-900 hover:bg-slate-100/80 font-semibold text-xs border border-transparent transition-all cursor-pointer text-left hidden"
                >
                  <GraduationCap className="w-4 h-4 text-blue-600 flex-shrink-0" />
                  <span className="sidebar-text truncate">Espace Élèves</span>
                </button>
              </nav>
            </div>

            <div className="pt-4 border-t border-slate-100 sidebar-footer space-y-2">
              <button
                type="button"
                id="sidebar-toggle-compact-btn"
                title="Réduire / Agrandir la barre latérale"
                className="w-full flex items-center justify-center gap-2 p-2 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-200/80 text-slate-600 font-semibold text-xs transition-all cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4 sidebar-compact-icon transition-transform duration-300 flex-shrink-0" />
                <span className="sidebar-text truncate">Réduire le menu</span>
              </button>

              <div className="p-2.5 bg-slate-50/80 rounded-xl border border-dashed border-slate-200 text-center sidebar-footer-text">
                <p className="text-[10px] font-medium text-slate-400 italic leading-relaxed">
                  Assifa © 2026
                </p>
              </div>
            </div>
          </aside>

          {/* Dashboard Main Content */}
          <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 overflow-y-auto h-full">
          
          {/* Banner Welcome */}
          <div id="portal-banner-card" className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-2xl p-6 sm:p-8 text-white shadow-xl shadow-blue-900/10 relative overflow-hidden">
            <div className="absolute -right-10 -bottom-10 opacity-10 pointer-events-none">
              <School className="w-80 h-80 text-white" />
            </div>
            <div className="relative z-10 max-w-2xl space-y-2">
              <div className="inline-flex items-center gap-1.5 bg-white/20 backdrop-blur-md px-3 py-1 rounded-full text-xs font-medium text-white">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span id="dg-portal-badge">Portail Direction Générale — Vous disposez d'un accès global sur toutes les annexes.</span>
              </div>
              <h1 id="dg-portal-title" className="text-2xl sm:text-3xl font-bold tracking-tight">
                Espace de Gestion - Direction
              </h1>
              <p id="dg-portal-desc" className="text-blue-100 text-sm sm:text-base">
                Bienvenue, <span id="dg-welcome-name" className="font-semibold text-white">Directeur Général</span>. Vous disposez d'un accès global sur toutes les annexes, les effectifs d'élèves, le corps enseignant et la gestion administrative.
              </p>
            </div>
          </div>

          {/* Key Indicators Grid */}
          <div id="kpi-grid" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            
            {/* KPI 1 */}
            <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-medium text-slate-500 uppercase tracking-wider">Annexes Rattachées</span>
                <div className="p-2.5 rounded-xl bg-blue-50 text-blue-600">
                  <Building2 className="w-5 h-5" />
                </div>
              </div>
              <div className="text-2xl font-bold text-slate-900" id="stat-annexes">Toutes les annexes (Vision Globale)</div>
              <p className="text-xs text-emerald-600 font-medium mt-1 flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" /> Supervisées en temps réel
              </p>
            </div>

            {/* KPI 2 */}
            <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between mb-3">
                <span id="stat-eleves-title" className="text-xs font-medium text-slate-500 uppercase tracking-wider">Effectif Élèves</span>
                <div className="p-2.5 rounded-xl bg-emerald-50 text-emerald-600">
                  <GraduationCap className="w-5 h-5" />
                </div>
              </div>
              <div className="text-2xl font-bold text-slate-900" id="stat-eleves">0</div>
              <p className="text-xs text-slate-500 mt-1" id="stat-eleves-desc">Élèves inscrits</p>
            </div>

            {/* KPI 3 */}
            <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between mb-3">
                <span id="stat-enseignants-title" className="text-xs font-medium text-slate-500 uppercase tracking-wider">Corps Enseignant</span>
                <div className="p-2.5 rounded-xl bg-purple-50 text-purple-600">
                  <Users className="w-5 h-5" />
                </div>
              </div>
              <div className="text-2xl font-bold text-slate-900" id="stat-enseignants">86</div>
              <p className="text-xs text-slate-500 mt-1" id="stat-enseignants-sub">Professeurs actifs</p>
            </div>

            {/* KPI 4 */}
            <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between mb-3">
                <span id="stat-presence-title" className="text-xs font-medium text-slate-500 uppercase tracking-wider">Nombre de classes</span>
                <div className="p-2.5 rounded-xl bg-amber-50 text-amber-600">
                  <GraduationCap className="w-5 h-5" />
                </div>
              </div>
              <div className="text-2xl font-bold text-slate-900" id="stat-presence">0</div>
              <p className="text-xs text-amber-600 font-medium mt-1" id="stat-presence-sub">Classes actives dans l'annexe</p>
            </div>

          </div>

          {/* SECTION 1 (DG ONLY) : AJOUTER UNE ANNEXE + LISTE EN DIRECT */}
          <div id="section-ajouter-annexe" className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-sm space-y-6 hidden">
            <div className="border-b border-slate-100 pb-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-blue-50 text-blue-600 rounded-xl">
                  <Building2 className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 text-lg">Gestion des Annexes — Ajouter une Annexe</h3>
                  <p className="text-xs text-slate-500">Enregistrez de nouveaux établissements rattachés au groupe Assifa</p>
                </div>
              </div>
              <span id="annexes-count-badge" className="text-[11px] font-bold bg-blue-50 text-blue-700 px-3 py-1 rounded-full border border-blue-200/60">
                0 enregistrée(s)
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Formulaire d'ajout d'annexe */}
              <div className="bg-slate-50/60 p-5 rounded-2xl border border-slate-200/60 space-y-4">
                <h4 className="font-bold text-slate-800 text-sm flex items-center gap-2 border-b border-slate-200/60 pb-2">
                  <PlusCircle className="w-4 h-4 text-blue-600" />
                  Nouvel Établissement
                </h4>
                <form id="add-annexe-form" onSubmit={(e) => e.preventDefault()} className="space-y-4">
                  <div>
                    <label htmlFor="annexe-nom" className="block text-xs font-semibold text-slate-700 mb-1">
                      Nom de l'annexe *
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                        <Building2 className="w-4 h-4" />
                      </div>
                      <input
                        type="text"
                        id="annexe-nom"
                        placeholder="ex: Annexe Maradi"
                        className="w-full pl-9 pr-3 py-2 bg-white border border-slate-200 rounded-xl text-xs font-medium text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 transition-all"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="annexe-ville" className="block text-xs font-semibold text-slate-700 mb-1">
                      Ville *
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                        <MapPin className="w-4 h-4" />
                      </div>
                      <input
                        type="text"
                        id="annexe-ville"
                        placeholder="ex: Maradi"
                        className="w-full pl-9 pr-3 py-2 bg-white border border-slate-200 rounded-xl text-xs font-medium text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 transition-all"
                        required
                      />
                    </div>
                  </div>

                  <div id="annexe-msg" className="empty:hidden min-h-[0px] text-xs font-medium p-2.5 rounded-xl border transition-all"></div>

                  <button
                    type="button"
                    id="add-annexe-btn"
                    className="w-full bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white font-semibold text-xs py-2.5 px-4 rounded-xl shadow-sm transition-all flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <PlusCircle className="w-4 h-4" />
                    <span>Enregistrer l'annexe</span>
                  </button>
                </form>
              </div>

              {/* Liste en direct des annexes enregistrées */}
              <div className="space-y-4">
                <h4 className="font-semibold text-slate-800 text-xs uppercase tracking-wider flex items-center gap-2 border-b border-slate-100 pb-2">
                  <List className="w-3.5 h-3.5 text-blue-600" />
                  Annexes actives sur le réseau
                </h4>

                <div id="annexes-list" className="space-y-2 max-h-80 overflow-y-auto pr-1">
                  <p className="text-xs text-slate-400 italic text-center py-4">
                    Chargement des annexes depuis Firestore...
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* SECTION 2 (DG ONLY) : CRÉER UN COMPTE RESPONSABLE */}
          <div id="section-creer-compte" className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-sm space-y-6 hidden">
            <div className="border-b border-slate-100 pb-4 flex items-center gap-3">
              <div className="p-2 bg-purple-50 text-purple-600 rounded-xl">
                <UserPlus className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-slate-900 text-lg">Créer un Compte Responsable</h3>
                <p className="text-xs text-slate-500">Affectez un responsable, comptable ou directeur à une annexe enregistrée</p>
              </div>
            </div>

            {/* Formulaire de création de compte */}
            <form id="create-user-form" onSubmit={(e) => e.preventDefault()} className="space-y-4 max-w-2xl bg-slate-50/60 p-5 rounded-2xl border border-slate-200/60">
              {/* Nom Complet */}
              <div>
                <label htmlFor="user-nom" className="block text-xs font-semibold text-slate-700 mb-1">
                  Nom complet *
                </label>
                <input
                  type="text"
                  id="user-nom"
                  placeholder="ex: Mamane Abdou"
                  className="w-full px-3.5 py-2 bg-white border border-slate-200 rounded-xl text-xs font-medium text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-purple-500/20 focus:border-purple-600 transition-all"
                  required
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Email */}
                <div>
                  <label htmlFor="user-email" className="block text-xs font-semibold text-slate-700 mb-1">
                    Email *
                  </label>
                  <input
                    type="email"
                    id="user-email"
                    placeholder="nom@ecole.fr"
                    className="w-full px-3.5 py-2 bg-white border border-slate-200 rounded-xl text-xs font-medium text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-purple-500/20 focus:border-purple-600 transition-all"
                    required
                  />
                </div>

                {/* Mot de passe */}
                <div>
                  <label htmlFor="user-password" className="block text-xs font-semibold text-slate-700 mb-1">
                    Mot de passe *
                  </label>
                  <div className="relative">
                    <input
                      type={showNewUserPassword ? 'text' : 'password'}
                      id="user-password"
                      placeholder="6+ caractères"
                      className="w-full pl-3.5 pr-8 py-2 bg-white border border-slate-200 rounded-xl text-xs font-medium text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-purple-500/20 focus:border-purple-600 transition-all"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowNewUserPassword(!showNewUserPassword)}
                      className="absolute inset-y-0 right-0 pr-2.5 flex items-center text-slate-400 hover:text-slate-600"
                    >
                      {showNewUserPassword ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                    </button>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Rôle */}
                <div>
                  <label htmlFor="user-role" className="block text-xs font-semibold text-slate-700 mb-1">
                    Rôle *
                  </label>
                  <select
                    id="user-role"
                    className="w-full px-3 py-2 bg-white border border-slate-200 rounded-xl text-xs font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-purple-500/20 focus:border-purple-600 transition-all"
                    required
                  >
                    <option value="Directeur Général (DG)">Directeur Général (DG)</option>
                    <option value="Directeur Annexe">Directeur Annexe</option>
                    <option value="Secrétaire">Secrétaire</option>
                    <option value="Comptable (DAF)">Comptable (DAF)</option>
                    <option value="Directeur Programmation et Études (DPE)">Directeur Programmation et Études (DPE)</option>
                    <option value="Services Scolarité">Services Scolarité</option>
                    <option value="Enseignant">Enseignant</option>
                    <option value="Parent">Parent d'Élève</option>
                    <option value="Élève">Élève</option>
                  </select>
                </div>

                {/* Choix de l'annexe (Alimenté dynamiquement depuis Firestore) */}
                <div>
                  <label htmlFor="user-annexe-select" className="block text-xs font-semibold text-slate-700 mb-1">
                    Annexe attribuée *
                  </label>
                  <select
                    id="user-annexe-select"
                    className="w-full px-3 py-2 bg-white border border-slate-200 rounded-xl text-xs font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-purple-500/20 focus:border-purple-600 transition-all"
                    required
                  >
                    <option value="">Chargement des annexes...</option>
                  </select>
                </div>
              </div>

              <div id="create-user-msg" className="empty:hidden min-h-[0px] text-xs font-medium p-2.5 rounded-xl border transition-all"></div>

              <button
                type="button"
                id="create-user-btn"
                className="w-full bg-purple-600 hover:bg-purple-700 active:bg-purple-800 text-white font-semibold text-xs py-2.5 px-4 rounded-xl shadow-sm transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <UserPlus className="w-4 h-4" />
                <span>Créer le compte responsable</span>
              </button>
            </form>
          </div>

          {/* SECTION 2.1 : GESTION DES CLASSES (DIRECTEUR D'ANNEXE & SCOLARITÉ) */}
          <div id="annexe-classes-section" className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-sm space-y-6">
            <div className="border-b border-slate-100 pb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-indigo-50 text-indigo-600 rounded-xl">
                  <GraduationCap className="w-5 h-5" />
                </div>
                <div>
                  <h3 id="annexe-classes-title" className="font-bold text-slate-900 text-lg">Gestion des Classes et Niveaux d'Étude</h3>
                  <p id="annexe-classes-subtitle" className="text-xs text-slate-500">
                    Création et gestion des classes attribuées à votre annexe : <span id="annexe-classes-annexe-name" className="font-semibold text-slate-700">Votre établissement</span>
                  </p>
                </div>
              </div>
              <span id="annexe-classes-count-badge" className="text-[11px] font-bold bg-indigo-50 text-indigo-700 px-3 py-1 rounded-full border border-indigo-200/60 self-start sm:self-auto">
                0 classe(s)
              </span>
            </div>

            {/* SUB-SECTION : GESTION DYNAMIQUE DES NIVEAUX D'ÉTUDE ET FILIÈRES (DIRECTEUR D'ANNEXE) */}
            <div id="annexe-niveaux-filieres-manager" className="bg-gradient-to-r from-slate-50 to-indigo-50/40 p-4 rounded-2xl border border-indigo-100/80 space-y-4">
              <div className="flex items-center justify-between border-b border-indigo-100/80 pb-2.5">
                <div>
                  <h4 className="text-xs font-extrabold text-indigo-950 uppercase tracking-wider flex items-center gap-1.5">
                    ⚙️ Configuration des Niveaux d'Étude & Filières de l'Annexe
                  </h4>
                  <p className="text-[11px] text-slate-500">
                    Créez et personnalisez librement les Niveaux d'Étude et Filières spécifiques à votre établissement.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Box Niveaux d'étude */}
                <div className="bg-white p-3.5 rounded-xl border border-slate-200/80 space-y-2.5">
                  <div className="flex items-center justify-between">
                    <label htmlFor="new-niveau-name" className="text-xs font-bold text-slate-800 flex items-center gap-1">
                      🎓 Niveaux d'Étude de l'établissement
                    </label>
                    <span id="niveaux-count-badge" className="text-[10px] font-bold text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded-full border border-indigo-200/60">
                      0 niveau(x)
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      id="new-niveau-name"
                      placeholder="ex: Maternelle, Collège, BTS, Licence..."
                      className="flex-1 px-2.5 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-900 focus:outline-none focus:border-indigo-600 focus:bg-white transition-all"
                    />
                    <button
                      type="button"
                      id="btn-add-niveau"
                      className="px-3 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-lg transition-all flex items-center gap-1 cursor-pointer whitespace-nowrap shadow-2xs"
                    >
                      <span>+ Ajouter</span>
                    </button>
                  </div>

                  {/* Badges des Niveaux de l'annexe */}
                  <div id="annexe-niveaux-badges-list" className="flex flex-wrap gap-1.5 pt-1 min-h-[32px]">
                    <span className="text-[11px] text-slate-400 italic">Chargement des niveaux...</span>
                  </div>
                </div>

                {/* Box Filières */}
                <div className="bg-white p-3.5 rounded-xl border border-slate-200/80 space-y-2.5">
                  <div className="flex items-center justify-between">
                    <label htmlFor="new-filiere-name" className="text-xs font-bold text-slate-800 flex items-center gap-1">
                      📚 Filières / Spécialités & Durées du cursus
                    </label>
                    <span id="filieres-count-badge" className="text-[10px] font-bold text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded-full border border-indigo-200/60">
                      0 filière(s)
                    </span>
                  </div>

                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
                    <input
                      type="text"
                      id="new-filiere-name"
                      placeholder="ex: Général, Génie Informatique, BTS, Licence..."
                      className="flex-1 px-2.5 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-900 focus:outline-none focus:border-indigo-600 focus:bg-white transition-all"
                    />
                    <div className="flex items-center gap-1">
                      <select
                        id="new-filiere-duree"
                        title="Nombre d'années d'études de cette filière"
                        className="px-2 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-800 font-semibold focus:outline-none focus:border-indigo-600 cursor-pointer"
                        defaultValue="3"
                      >
                        <option value="1">1 an d'étude</option>
                        <option value="2">2 ans d'études</option>
                        <option value="3">3 ans d'études</option>
                        <option value="4">4 ans d'études</option>
                        <option value="5">5 ans d'études</option>
                        <option value="6">6 ans d'études</option>
                        <option value="7">7 ans d'études</option>
                      </select>
                      <button
                        type="button"
                        id="btn-add-filiere"
                        className="px-3 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-lg transition-all flex items-center gap-1 cursor-pointer whitespace-nowrap shadow-2xs"
                      >
                        <span>+ Ajouter</span>
                      </button>
                    </div>
                  </div>

                  {/* Badges des Filières de l'annexe */}
                  <div id="annexe-filieres-badges-list" className="flex flex-wrap gap-1.5 pt-1 min-h-[32px]">
                    <span className="text-[11px] text-slate-400 italic">Chargement des filières...</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Formulaire de création de classe */}
            <form id="add-class-form" onSubmit={(e) => e.preventDefault()} className="space-y-4 bg-slate-50/60 p-4 sm:p-5 rounded-2xl border border-slate-200/60">
              <div className="text-xs font-extrabold text-slate-800 uppercase tracking-wider mb-1 flex items-center gap-1.5">
                ➕ Créer une nouvelle Classe
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3">
                <div>
                  <label htmlFor="class-nom" className="block text-xs font-semibold text-slate-700 mb-1">
                    Nom de la classe *
                  </label>
                  <input
                    type="text"
                    id="class-nom"
                    placeholder="ex: Terminales A, 6ème B"
                    className="w-full px-3 py-2 bg-white border border-slate-200 rounded-xl text-xs font-medium text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 transition-all"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="class-niveau" className="block text-xs font-semibold text-slate-700 mb-1">
                    Niveau d'étude *
                  </label>
                  <select
                    id="class-niveau"
                    className="w-full px-3 py-2 bg-white border border-slate-200 rounded-xl text-xs font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 transition-all cursor-pointer"
                    required
                  >
                    <option value="">Chargement...</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="class-filiere" className="block text-xs font-semibold text-slate-700 mb-1">
                    Filière / Spécialité *
                  </label>
                  <select
                    id="class-filiere"
                    className="w-full px-3 py-2 bg-white border border-slate-200 rounded-xl text-xs font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 transition-all cursor-pointer"
                    required
                  >
                    <option value="">Chargement...</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="class-annee-cursus" className="block text-xs font-semibold text-slate-700 mb-1">
                    Année du cursus *
                  </label>
                  <select
                    id="class-annee-cursus"
                    className="w-full px-3 py-2 bg-white border border-slate-200 rounded-xl text-xs font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 transition-all cursor-pointer font-medium"
                    required
                  >
                    <option value="1">1ère Année (Année 1)</option>
                    <option value="2">2ème Année (Année 2)</option>
                    <option value="3">3ème Année (Année 3)</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="class-prix" className="block text-xs font-semibold text-slate-700 mb-1">
                    Frais de scolarité (FCFA) *
                  </label>
                  <input
                    type="number"
                    id="class-prix"
                    placeholder="ex: 150000"
                    min="0"
                    className="w-full px-3 py-2 bg-white border border-slate-200 rounded-xl text-xs font-medium text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 transition-all"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="class-annee" className="block text-xs font-semibold text-slate-700 mb-1">
                    Année Scolaire *
                  </label>
                  <select
                    id="class-annee"
                    className="w-full px-3 py-2 bg-white border border-slate-200 rounded-xl text-xs font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 transition-all cursor-pointer"
                    required
                  >
                    <option value="2025-2026">2025-2026</option>
                    <option value="2026-2027">2026-2027</option>
                    <option value="2024-2025">2024-2025</option>
                  </select>
                </div>
              </div>

              {/* Section Configuration des Tranches de Paiement (Espace Directeur) */}
              <div className="border-t border-slate-200/80 pt-4 mt-2 space-y-3">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <h5 className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                      <CreditCard className="w-3.5 h-3.5 text-indigo-600" />
                      Configuration des Tranches de Paiement (Echéancier)
                    </h5>
                    <p className="text-[11px] text-slate-500">
                      Définissez la répartition des frais de scolarité de la classe en tranches payables par les élèves
                    </p>
                  </div>

                  {/* Boutons d'action rapide / Répartition automatique */}
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <button
                      type="button"
                      id="btn-preset-1-tranche"
                      className="text-[11px] bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold px-2.5 py-1 rounded-lg border border-slate-200 transition-all cursor-pointer"
                    >
                      1 Tranche (100%)
                    </button>
                    <button
                      type="button"
                      id="btn-preset-2-tranches"
                      className="text-[11px] bg-indigo-50 hover:bg-indigo-100 text-indigo-700 font-semibold px-2.5 py-1 rounded-lg border border-indigo-200 transition-all cursor-pointer"
                    >
                      2 Tranches (50/50)
                    </button>
                    <button
                      type="button"
                      id="btn-preset-3-tranches"
                      className="text-[11px] bg-indigo-50 hover:bg-indigo-100 text-indigo-700 font-semibold px-2.5 py-1 rounded-lg border border-indigo-200 transition-all cursor-pointer"
                    >
                      3 Tranches
                    </button>
                  </div>
                </div>

                {/* Liste dynamique des tranches */}
                <div id="class-tranches-container" className="space-y-2">
                  {/* Sera alimenté dynamiquement par JS */}
                </div>

                {/* Barre de récapitulatif & Total */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between bg-indigo-50/60 p-3 rounded-xl border border-indigo-100 text-xs gap-2">
                  <div className="flex items-center gap-3">
                    <span className="font-semibold text-slate-700">Frais Classe : <strong id="summary-frais-total" className="text-slate-900">0 FCFA</strong></span>
                    <span className="text-slate-300">|</span>
                    <span className="font-semibold text-slate-700">Somme Tranches : <strong id="summary-tranches-total" className="text-indigo-700">0 FCFA</strong></span>
                  </div>
                  <div id="summary-tranches-status" className="font-bold text-[11px] text-slate-600">
                    --
                  </div>
                </div>

                <button
                  type="button"
                  id="btn-add-tranche-row"
                  className="inline-flex items-center gap-1.5 text-xs text-indigo-700 hover:text-indigo-900 font-semibold bg-white hover:bg-indigo-50/80 px-3 py-1.5 rounded-xl border border-indigo-200 transition-all cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Ajouter une tranche personnalisée</span>
                </button>
              </div>

              <div id="class-msg" className="empty:hidden text-xs font-medium p-2.5 rounded-xl border transition-all"></div>

              <button
                type="button"
                id="add-class-btn"
                className="bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 text-white font-semibold text-xs py-2.5 px-4 rounded-xl shadow-sm transition-all flex items-center justify-center gap-2 cursor-pointer w-full sm:w-auto"
              >
                <PlusCircle className="w-4 h-4" />
                <span>Enregistrer la classe</span>
              </button>
            </form>

            {/* Liste des classes de l'annexe */}
            <div className="space-y-3">
              <h4 className="font-semibold text-slate-800 text-xs uppercase tracking-wider flex items-center gap-2">
                <List className="w-3.5 h-3.5 text-indigo-600" />
                Classes enregistrées dans votre annexe
              </h4>
              <div id="annexe-classes-list" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                <p className="text-xs text-slate-400 italic py-4 col-span-full text-center">
                  Chargement des classes de l'annexe...
                </p>
              </div>
            </div>
          </div>

          {/* SECTION 2.1 : CONSULTATION GLOBALE DES CLASSES (GRAND DG) */}
          <div id="dg-classes-section" className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-sm space-y-6">
            <div className="border-b border-slate-100 pb-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-blue-50 text-blue-600 rounded-xl">
                  <GraduationCap className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 text-lg">Consultation Globale des Classes (Toutes Annexes)</h3>
                  <p className="text-xs text-slate-500">Vue d'ensemble centralisée des classes de l'ensemble du réseau Assifa</p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                {/* Filtre par annexe */}
                <div className="flex items-center gap-2 bg-slate-50 px-3 py-1.5 rounded-xl border border-slate-200">
                  <Filter className="w-3.5 h-3.5 text-slate-500" />
                  <label htmlFor="dg-classes-annexe-filter" className="text-xs font-semibold text-slate-600 whitespace-nowrap">
                    Filtrer par annexe :
                  </label>
                  <select
                    id="dg-classes-annexe-filter"
                    className="bg-transparent text-xs font-bold text-blue-700 focus:outline-none cursor-pointer"
                  >
                    <option value="ALL">Toutes les annexes (Vision Globale)</option>
                  </select>
                </div>

                <span id="dg-classes-count-badge" className="text-[11px] font-bold bg-blue-50 text-blue-700 px-3 py-1.5 rounded-full border border-blue-200/60 whitespace-nowrap">
                  0 classe(s)
                </span>
              </div>
            </div>

            {/* Liste globale des classes pour le DG */}
            <div id="dg-classes-list" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
              <p className="text-xs text-slate-400 italic py-4 col-span-full text-center">
                Chargement des classes de l'ensemble des annexes...
              </p>
            </div>
          </div>

          {/* SECTION 2.2 : ESPACE SECRÉTARIAT & INSCRIPTION DES ÉLÈVES */}
          <div id="secretariat-inscription-section" className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-sm space-y-6">
            <div className="border-b border-slate-100 pb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-emerald-50 text-emerald-600 rounded-xl">
                  <UserPlus className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 text-lg">Espace Secrétariat — Inscription Élève</h3>
                  <p className="text-xs text-slate-500">
                    Saisie et enregistrement d'une nouvelle inscription administrative pour : <span id="student-annexe-name" className="font-semibold text-slate-700">Votre établissement</span>
                  </p>
                </div>
              </div>
            </div>

            {/* Formulaire d'inscription élève */}
            <form id="add-student-form" onSubmit={(e) => e.preventDefault()} className="space-y-4 bg-slate-50/60 p-4 sm:p-5 rounded-2xl border border-slate-200/60">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {/* Nom */}
                <div>
                  <label htmlFor="student-nom" className="block text-xs font-semibold text-slate-700 mb-1">
                    Nom de l'Élève *
                  </label>
                  <input
                    type="text"
                    id="student-nom"
                    placeholder="ex: DIALLO"
                    className="w-full px-3 py-2 bg-white border border-slate-200 rounded-xl text-xs font-medium text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600 transition-all uppercase"
                    required
                  />
                </div>

                {/* Prénom */}
                <div>
                  <label htmlFor="student-prenom" className="block text-xs font-semibold text-slate-700 mb-1">
                    Prénom de l'Élève *
                  </label>
                  <input
                    type="text"
                    id="student-prenom"
                    placeholder="ex: Amadou"
                    className="w-full px-3 py-2 bg-white border border-slate-200 rounded-xl text-xs font-medium text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600 transition-all capitalize"
                    required
                  />
                </div>

                {/* Date de naissance */}
                <div>
                  <label htmlFor="student-dob" className="block text-xs font-semibold text-slate-700 mb-1">
                    Date de Naissance *
                  </label>
                  <input
                    type="date"
                    id="student-dob"
                    className="w-full px-3 py-2 bg-white border border-slate-200 rounded-xl text-xs font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600 transition-all"
                    required
                  />
                </div>

                {/* Genre */}
                <div>
                  <label htmlFor="student-genre" className="block text-xs font-semibold text-slate-700 mb-1">
                    Genre *
                  </label>
                  <select
                    id="student-genre"
                    className="w-full px-3 py-2 bg-white border border-slate-200 rounded-xl text-xs font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600 transition-all"
                    required
                  >
                    <option value="M">Masculin (M)</option>
                    <option value="F">Féminin (F)</option>
                  </select>
                </div>

                {/* Téléphone Tuteur */}
                <div>
                  <label htmlFor="student-phone" className="block text-xs font-semibold text-slate-700 mb-1">
                    Téléphone du Tuteur *
                  </label>
                  <input
                    type="tel"
                    id="student-phone"
                    placeholder="ex: +227 90 00 00 00"
                    className="w-full px-3 py-2 bg-white border border-slate-200 rounded-xl text-xs font-medium text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600 transition-all"
                    required
                  />
                </div>

                {/* Classe */}
                <div>
                  <label htmlFor="student-classe-select" className="block text-xs font-semibold text-slate-700 mb-1">
                    Classe & Frais de Scolarité *
                  </label>
                  <select
                    id="student-classe-select"
                    className="w-full px-3 py-2 bg-white border border-slate-200 rounded-xl text-xs font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600 transition-all cursor-pointer"
                    required
                  >
                    <option value="">Chargement des classes de l'annexe...</option>
                  </select>
                </div>
              </div>

              {/* Sélection de la Tranche de Paiement (Espace Secrétariat) */}
              <div id="student-tranche-section" className="border-t border-slate-200/80 pt-3 mt-1 space-y-3">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="student-tranche-select" className="block text-xs font-semibold text-slate-700 mb-1">
                      Tranche de Paiement Versée *
                    </label>
                    <select
                      id="student-tranche-select"
                      className="w-full px-3 py-2 bg-white border border-slate-200 rounded-xl text-xs font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600 transition-all cursor-pointer"
                      required
                    >
                      <option value="">-- Veuillez d'abord choisir une classe ci-dessus --</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="student-montant-paye" className="block text-xs font-semibold text-slate-700 mb-1">
                      Montant Réellement Versé (FCFA) *
                    </label>
                    <input
                      type="number"
                      id="student-montant-paye"
                      placeholder="ex: 50000"
                      min="0"
                      className="w-full px-3 py-2 bg-white border border-slate-200 rounded-xl text-xs font-medium text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600 transition-all"
                      required
                    />
                  </div>
                </div>

                {/* Récapitulatif Visuel du Règlement */}
                <div id="student-payment-recap" className="bg-emerald-50/80 p-3.5 rounded-xl border border-emerald-200/90 text-xs text-emerald-950 space-y-1.5">
                  <div className="flex flex-wrap items-center justify-between gap-2 font-semibold">
                    <span>💰 Total Scolarité : <strong id="recap-frais-total" className="text-slate-900">0 FCFA</strong></span>
                    <span className="text-emerald-300">|</span>
                    <span>💳 Versé Aujourd'hui : <strong id="recap-montant-verse" className="text-emerald-700">0 FCFA</strong></span>
                    <span className="text-emerald-300">|</span>
                    <span>⏳ Reste à Payer : <strong id="recap-reste-payer" className="text-amber-700">0 FCFA</strong></span>
                  </div>
                  <div className="text-[11px] text-emerald-800 font-medium" id="recap-tranche-detail">
                    💡 Choisissez la classe et la tranche payée par l'élève à l'inscription.
                  </div>
                </div>
              </div>

              <div id="student-msg" className="empty:hidden text-xs font-medium p-2.5 rounded-xl border transition-all"></div>

              <button
                type="button"
                id="add-student-btn"
                className="bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 text-white font-semibold text-xs py-2.5 px-4 rounded-xl shadow-sm transition-all flex items-center justify-center gap-2 cursor-pointer w-full sm:w-auto"
              >
                <UserPlus className="w-4 h-4" />
                <span>Inscrire l'Élève & Générer le Matricule</span>
              </button>
            </form>
          </div>

          {/* SECTION 2.3 : ESPACE COMPTABILITÉ ET FINANCE (DAF) */}
          <div id="comptabilite-daf-section" className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-sm space-y-6 hidden">
            {/* En-tête Espace DAF */}
            <div className="border-b border-slate-100 pb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="p-2.5 bg-emerald-100 text-emerald-800 rounded-xl">
                  <Receipt className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 text-lg">Portail Comptabilité et Finance</h3>
                  <p className="text-xs text-slate-500">
                    Gestion financière, recouvrement des scolarités et émission des reçus pour l'annexe : <span id="daf-annexe-name-title" className="font-semibold text-slate-800">Chargement...</span>
                  </p>
                </div>
              </div>
              <span className="text-xs font-bold bg-emerald-50 text-emerald-800 px-3.5 py-1.5 rounded-xl border border-emerald-200/80 self-start sm:self-center flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                <span>Espace Dédié DAF / Comptable</span>
              </span>
            </div>

            {/* 1. Tableau de Bord Financier (Indicateurs / KPI) */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="bg-gradient-to-br from-emerald-50 to-emerald-100/50 p-4 rounded-2xl border border-emerald-200/80">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs font-bold text-emerald-800 uppercase tracking-wider">Cumul Encaissements</span>
                  <div className="p-1.5 bg-emerald-200/60 text-emerald-800 rounded-lg">
                    <Wallet className="w-4 h-4" />
                  </div>
                </div>
                <div id="daf-kpi-total-paye" className="text-xl sm:text-2xl font-black text-emerald-950">
                  0 FCFA
                </div>
                <p className="text-[11px] font-medium text-emerald-700 mt-0.5">Total frais réellement versés</p>
              </div>

              <div className="bg-gradient-to-br from-amber-50 to-amber-100/50 p-4 rounded-2xl border border-amber-200/80">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs font-bold text-amber-800 uppercase tracking-wider">Reste à Recouvrer</span>
                  <div className="p-1.5 bg-amber-200/60 text-amber-800 rounded-lg">
                    <Coins className="w-4 h-4" />
                  </div>
                </div>
                <div id="daf-kpi-reste-recouvrer" className="text-xl sm:text-2xl font-black text-amber-950">
                  0 FCFA
                </div>
                <p className="text-[11px] font-medium text-amber-700 mt-0.5">Solde dû par les élèves</p>
              </div>

              <div className="bg-gradient-to-br from-indigo-50 to-indigo-100/50 p-4 rounded-2xl border border-indigo-200/80">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs font-bold text-indigo-800 uppercase tracking-wider">Prévisions Globales</span>
                  <div className="p-1.5 bg-indigo-200/60 text-indigo-800 rounded-lg">
                    <TrendingUp className="w-4 h-4" />
                  </div>
                </div>
                <div id="daf-kpi-total-attendu" className="text-xl sm:text-2xl font-black text-indigo-950">
                  0 FCFA
                </div>
                <p className="text-[11px] font-medium text-indigo-700 mt-0.5">Scolarité totale attendue</p>
              </div>
            </div>

            {/* 1.5. Consultation des Classes & Suivi des Tranches (Mode Consultation DAF) */}
            <div className="bg-slate-50/80 p-5 rounded-2xl border border-slate-200 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-200 pb-3">
                <div className="flex items-center gap-2.5">
                  <div className="p-2 bg-indigo-100 text-indigo-800 rounded-xl">
                    <GraduationCap className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-sm flex items-center gap-2">
                      <span>Consultation des Classes & Suivi des Tranches</span>
                      <span className="text-[10px] font-bold bg-indigo-50 text-indigo-700 px-2 py-0.5 rounded-full border border-indigo-200 uppercase">
                        Consultation DAF
                      </span>
                    </h4>
                    <p className="text-[11px] text-slate-500">
                      Vue d'ensemble par classe : effectif, tranches payées (1ère, 2ème, 3ème tranche) et état de règlement
                    </p>
                  </div>
                </div>
                <span id="daf-classes-count-badge" className="text-xs font-bold text-indigo-900 bg-indigo-50 px-3 py-1 rounded-xl border border-indigo-200 self-start sm:self-center">
                  0 classe(s)
                </span>
              </div>

              {/* Grille des cartes de classes pour le DAF */}
              <div id="daf-classes-grid" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                <div className="col-span-full p-6 text-center bg-white rounded-xl border border-slate-200">
                  <p className="text-xs text-slate-400 italic">Chargement des classes de l'annexe...</p>
                </div>
              </div>
            </div>

            {/* 2. Module de Recherche Élève */}
            <div className="bg-slate-50/80 p-4 sm:p-5 rounded-2xl border border-slate-200 space-y-3">
              <div className="flex items-center justify-between">
                <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider flex items-center gap-2">
                  <Search className="w-4 h-4 text-emerald-600" />
                  <span>Recherche & Fiche Financière Élève</span>
                </h4>
                <span className="text-[11px] text-slate-500">Recherchez et filtrez les élèves par classe ou statut</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="relative">
                  <input
                    type="text"
                    id="daf-student-search-input"
                    placeholder="Nom, prénom, matricule..."
                    className="w-full pl-9 pr-3 py-2 bg-white border border-slate-200 rounded-xl text-xs font-medium text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600 transition-all shadow-2xs"
                  />
                  <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-2.5" />
                </div>

                <div>
                  <select
                    id="daf-filter-classe"
                    className="w-full px-3 py-2 bg-white border border-slate-200 rounded-xl text-xs font-medium text-slate-700 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600 cursor-pointer"
                  >
                    <option value="ALL">Toutes les classes</option>
                  </select>
                </div>

                <div>
                  <select
                    id="daf-filter-tranche"
                    className="w-full px-3 py-2 bg-white border border-slate-200 rounded-xl text-xs font-medium text-slate-700 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600 cursor-pointer"
                  >
                    <option value="ALL">Tous les statuts de paiement</option>
                    <option value="SOLDE">Scolarité Soldée ✓</option>
                    <option value="INCOMPLET">Règlement Incomplet</option>
                    <option value="TRANCHE_1">1ère Tranche Payée</option>
                    <option value="TRANCHE_2">2ème Tranche Payée</option>
                    <option value="TRANCHE_3">3ème Tranche Payée</option>
                  </select>
                </div>
              </div>

              {/* Résultat de recherche liste rapide */}
              <div id="daf-search-results-list" className="max-h-56 overflow-y-auto space-y-1.5 hidden"></div>
            </div>

            {/* 3. Fiche Financière Élève Sélectionné & Formulaire Règlement */}
            <div id="daf-student-financial-card" className="hidden space-y-6">
              
              <div className="bg-gradient-to-r from-slate-900 to-indigo-950 text-white rounded-2xl p-5 sm:p-6 shadow-md relative overflow-hidden">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <div className="inline-flex items-center gap-1.5 bg-white/10 px-2.5 py-0.5 rounded-md text-[11px] text-emerald-300 font-mono mb-1">
                      <span>MATRICULE :</span>
                      <strong id="daf-card-matricule" className="text-white">ASS-2026-0000</strong>
                    </div>
                    <h2 id="daf-card-fullname" className="text-xl font-black uppercase text-white">
                      NOM PRÉNOM
                    </h2>
                    <p className="text-xs text-slate-300 mt-0.5">
                      Classe : <strong id="daf-card-classe" className="text-emerald-300">Non spécifiée</strong>
                    </p>
                  </div>

                  <div className="bg-white/10 backdrop-blur-md p-3.5 rounded-xl border border-white/10 text-right space-y-1">
                    <div className="text-[10px] text-slate-300 uppercase font-semibold">Statut Règlement</div>
                    <div id="daf-card-status-badge" className="inline-block px-3 py-1 rounded-full text-xs font-bold bg-amber-500/20 text-amber-300 border border-amber-400/30">
                      Règlement En cours
                    </div>
                  </div>
                </div>

                {/* Synthèse des chiffres */}
                <div className="grid grid-cols-3 gap-3 pt-4 mt-4 border-t border-white/10 text-center">
                  <div>
                    <span className="block text-[10px] text-slate-400 font-medium">Scolarité Totale</span>
                    <strong id="daf-card-total-scolarite" className="text-sm sm:text-base font-bold text-white">0 FCFA</strong>
                  </div>
                  <div>
                    <span className="block text-[10px] text-emerald-300 font-medium">Total Déjà Payé</span>
                    <strong id="daf-card-total-paye" className="text-sm sm:text-base font-bold text-emerald-400">0 FCFA</strong>
                  </div>
                  <div>
                    <span className="block text-[10px] text-amber-300 font-medium">Reste à Payer</span>
                    <strong id="daf-card-reste-payer" className="text-sm sm:text-base font-bold text-amber-400">0 FCFA</strong>
                  </div>
                </div>
              </div>

              {/* Grid 2 colonnes : Formulaire de Paiement & Historique des Reçus */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                
                {/* Formulaire Enregistrement du Paiement */}
                <div className="bg-slate-50/80 p-5 rounded-2xl border border-slate-200 space-y-4">
                  <div className="flex items-center gap-2 border-b border-slate-200 pb-3">
                    <div className="p-1.5 bg-emerald-100 text-emerald-800 rounded-lg">
                      <CreditCard className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900 text-sm">Enregistrer un Versement</h4>
                      <p className="text-[11px] text-slate-500">Ajout du paiement dans le dossier de l'élève</p>
                    </div>
                  </div>

                  <form id="daf-payment-form" onSubmit={(e) => e.preventDefault()} className="space-y-3.5">
                    <input type="hidden" id="daf-selected-student-id" />

                    <div>
                      <label htmlFor="daf-payment-montant" className="block text-xs font-semibold text-slate-700 mb-1">
                        Montant Versé (FCFA) *
                      </label>
                      <input
                        type="number"
                        id="daf-payment-montant"
                        placeholder="ex: 50000"
                        min="1"
                        className="w-full px-3 py-2 bg-white border border-slate-200 rounded-xl text-xs font-bold text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600 transition-all"
                        required
                      />
                    </div>

                    <div>
                      <label htmlFor="daf-payment-tranche" className="block text-xs font-semibold text-slate-700 mb-1">
                        Tranche / Motif du Règlement *
                      </label>
                      <select
                        id="daf-payment-tranche"
                        className="w-full px-3 py-2 bg-white border border-slate-200 rounded-xl text-xs font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600 transition-all cursor-pointer"
                        required
                      >
                        <option value="1ère Tranche">1ère Tranche</option>
                        <option value="2ème Tranche">2ème Tranche</option>
                        <option value="3ème Tranche">3ème Tranche</option>
                        <option value="Solde">Solde Totale</option>
                        <option value="Avance/Acompte">Avance / Acompte Libre</option>
                      </select>
                    </div>

                    <div>
                      <label htmlFor="daf-payment-mode" className="block text-xs font-semibold text-slate-700 mb-1">
                        Mode de Règlement *
                      </label>
                      <select
                        id="daf-payment-mode"
                        className="w-full px-3 py-2 bg-white border border-slate-200 rounded-xl text-xs font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600 transition-all cursor-pointer font-bold text-slate-800"
                        required
                      >
                        <option value="Espèces">💵 Espèces (Caisse)</option>
                        <option value="Airtel Money">📱 Airtel Money</option>
                        <option value="Moov Flooz">📱 Moov Flooz</option>
                        <option value="Chèque/Virement">🏦 Chèque / Virement Bancaire</option>
                      </select>
                    </div>

                    <div id="daf-payment-msg" className="empty:hidden text-xs font-medium p-2.5 rounded-xl border transition-all"></div>

                    <button
                      type="button"
                      id="daf-submit-payment-btn"
                      className="w-full px-4 py-2.5 bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 text-white rounded-xl text-xs font-bold shadow-sm transition-all flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <CheckCircle2 className="w-4 h-4" />
                      <span>Valider & Enregistrer le Versement</span>
                    </button>
                  </form>
                </div>

                {/* Historique des Reçus / Versements de l'élève */}
                <div className="bg-slate-50/80 p-5 rounded-2xl border border-slate-200 space-y-4">
                  <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                    <div className="flex items-center gap-2">
                      <div className="p-1.5 bg-indigo-100 text-indigo-800 rounded-lg">
                        <History className="w-4 h-4" />
                      </div>
                      <div>
                        <h4 className="font-bold text-slate-900 text-sm">Historique des Versements</h4>
                        <p className="text-[11px] text-slate-500">Liste des reçus et transactions enregistrés</p>
                      </div>
                    </div>
                    <span id="daf-receipts-count" className="text-[10px] font-bold bg-indigo-100 text-indigo-800 px-2.5 py-0.5 rounded-full">
                      0 reçu(s)
                    </span>
                  </div>

                  <div id="daf-student-receipts-list" className="space-y-2 max-h-72 overflow-y-auto pr-1">
                    <p className="text-xs text-slate-400 italic py-4 text-center">
                      Aucun versement enregistré pour cet élève.
                    </p>
                  </div>
                </div>

              </div>

            </div>

          </div>

          {/* SECTION LA CAISSE (4 CARTES ET REGISTRE FINANCIER) */}
          <div id="caisse-section" className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-sm space-y-8 hidden">
            <div className="border-b border-slate-100 pb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-emerald-50 text-emerald-600 rounded-xl">
                  <Wallet className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 text-lg">La Caisse — Trésorerie & Mouvements Financiers</h3>
                  <p className="text-xs text-slate-500">
                    Gestion des encaissements (solde entrant), décaissements (solde sortant/dépense) et trésorerie disponible
                  </p>
                </div>
              </div>
              <span id="caisse-annexe-badge" className="text-[11px] font-bold bg-emerald-50 text-emerald-700 px-3 py-1 rounded-full border border-emerald-200/60 self-start sm:self-auto">
                Caisse Annexe
              </span>
            </div>

            {/* 4 CARTES COLORÉES DE LA CAISSE */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              
              {/* CARTE 1: SOLDE ENTRANT (VERTE) */}
              <div className="bg-gradient-to-br from-emerald-50 to-teal-50/60 rounded-2xl p-5 border border-emerald-200/80 shadow-xs hover:shadow-md transition-all">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-bold text-emerald-800 uppercase tracking-wider">1. Solde Entrant</span>
                  <div className="p-2.5 rounded-xl bg-emerald-500 text-white shadow-xs">
                    <ArrowDownRight className="w-5 h-5" />
                  </div>
                </div>
                <div className="text-2xl font-black text-emerald-950 tracking-tight" id="caisse-solde-entrant">0 FCFA</div>
                <p className="text-xs text-emerald-700 font-medium mt-1.5 flex items-center gap-1">
                  <Coins className="w-3.5 h-3.5" /> Total des recettes & encaissements
                </p>
              </div>

              {/* CARTE 2: SOLDE SORTANT OU DÉPENSE (ROUGE / ROSE) */}
              <div className="bg-gradient-to-br from-rose-50 to-red-50/60 rounded-2xl p-5 border border-rose-200/80 shadow-xs hover:shadow-md transition-all">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-bold text-rose-800 uppercase tracking-wider">2. Solde Sortant / Dépense</span>
                  <div className="p-2.5 rounded-xl bg-rose-500 text-white shadow-xs">
                    <ArrowUpRight className="w-5 h-5" />
                  </div>
                </div>
                <div className="text-2xl font-black text-rose-950 tracking-tight" id="caisse-solde-sortant">0 FCFA</div>
                <p className="text-xs text-rose-700 font-medium mt-1.5 flex items-center gap-1">
                  <Receipt className="w-3.5 h-3.5" /> Total des charges & décaissements
                </p>
              </div>

              {/* CARTE 3: SOLDE RESTANT (BLEUE / INDIGO) */}
              <div className="bg-gradient-to-br from-blue-50 to-indigo-50/60 rounded-2xl p-5 border border-blue-200/80 shadow-xs hover:shadow-md transition-all">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-bold text-blue-800 uppercase tracking-wider">3. Solde Restant</span>
                  <div className="p-2.5 rounded-xl bg-blue-600 text-white shadow-xs">
                    <Wallet className="w-5 h-5" />
                  </div>
                </div>
                <div className="text-2xl font-black text-blue-950 tracking-tight" id="caisse-solde-restant">0 FCFA</div>
                <p className="text-xs text-blue-700 font-medium mt-1.5 flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5" /> Trésorerie nette disponible
                </p>
              </div>

              {/* CARTE 4: OPÉRATIONS CAISSE (AMBRE) */}
              <div className="bg-gradient-to-br from-amber-50 to-orange-50/60 rounded-2xl p-5 border border-amber-200/80 shadow-xs hover:shadow-md transition-all">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-bold text-amber-800 uppercase tracking-wider">4. Opérations Caisse</span>
                  <div className="p-2.5 rounded-xl bg-amber-500 text-white shadow-xs">
                    <History className="w-5 h-5" />
                  </div>
                </div>
                <div className="text-2xl font-black text-amber-950 tracking-tight" id="caisse-total-ops">0 mouvement</div>
                <p className="text-xs text-amber-700 font-medium mt-1.5 flex items-center gap-1">
                  <FileText className="w-3.5 h-3.5" /> Flux enregistrés en direct
                </p>
              </div>

            </div>

            {/* FORMULAIRE & HISTORIQUE DES MOUVEMENTS DE CAISSE */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 pt-4 border-t border-slate-100">
              
              {/* Formulaire d'enregistrement */}
              <div className="bg-slate-50/80 p-5 rounded-2xl border border-slate-200/80 space-y-4">
                <div className="flex items-center gap-2 pb-2 border-b border-slate-200">
                  <PlusCircle className="w-4 h-4 text-emerald-600" />
                  <h4 className="font-bold text-slate-900 text-sm">Nouveau Mouvement de Caisse</h4>
                </div>

                <form id="add-caisse-op-form" onSubmit={(e) => e.preventDefault()} className="space-y-4">
                  <div>
                    <label htmlFor="caisse-op-type" className="block text-xs font-semibold text-slate-700 mb-1">
                      Type d'opération *
                    </label>
                    <select
                      id="caisse-op-type"
                      className="w-full px-3 py-2 bg-white border border-slate-200 rounded-xl text-xs font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600 transition-all"
                      required
                    >
                      <option value="Entree">🟢 Entrée (Solde Entrant / Encaissement)</option>
                      <option value="Sortie">🔴 Sortie (Solde Sortant / Dépense)</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="caisse-op-montant" className="block text-xs font-semibold text-slate-700 mb-1">
                      Montant (FCFA) *
                    </label>
                    <input
                      type="number"
                      id="caisse-op-montant"
                      placeholder="ex: 50000"
                      min="1"
                      className="w-full px-3 py-2 bg-white border border-slate-200 rounded-xl text-xs font-medium text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600 transition-all"
                      required
                    />
                  </div>

                  <div>
                    <label htmlFor="caisse-op-motif" className="block text-xs font-semibold text-slate-700 mb-1">
                      Motif / Libellé de la transaction *
                    </label>
                    <input
                      type="text"
                      id="caisse-op-motif"
                      placeholder="ex: Achat fournitures bureau, Recette scolarité..."
                      className="w-full px-3 py-2 bg-white border border-slate-200 rounded-xl text-xs font-medium text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600 transition-all"
                      required
                    />
                  </div>

                  <div>
                    <label htmlFor="caisse-op-date" className="block text-xs font-semibold text-slate-700 mb-1">
                      Date d'opération *
                    </label>
                    <input
                      type="date"
                      id="caisse-op-date"
                      className="w-full px-3 py-2 bg-white border border-slate-200 rounded-xl text-xs font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600 transition-all"
                      required
                    />
                  </div>

                  <div id="caisse-op-msg" className="empty:hidden min-h-[0px] text-xs font-medium p-2.5 rounded-xl border transition-all"></div>

                  <button
                    type="button"
                    id="btn-add-caisse-op"
                    className="w-full bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 text-white font-semibold text-xs py-2.5 px-4 rounded-xl shadow-xs transition-all flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <PlusCircle className="w-4 h-4" />
                    <span>Enregistrer dans la caisse</span>
                  </button>
                </form>
              </div>

              {/* Historique des transactions */}
              <div className="lg:col-span-2 space-y-4">
                <div className="flex items-center justify-between pb-2 border-b border-slate-100">
                  <h4 className="font-bold text-slate-900 text-sm">Registre des Opérations Financières</h4>
                  <span className="text-[11px] text-slate-500 font-medium">Mouvements récents</span>
                </div>

                <div className="overflow-x-auto rounded-xl border border-slate-200/80">
                  <table className="w-full text-left border-collapse min-w-[500px]">
                    <thead>
                      <tr className="bg-slate-50/80 border-b border-slate-200/80 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                        <th className="py-2.5 px-3">Date</th>
                        <th className="py-2.5 px-3">Type</th>
                        <th className="py-2.5 px-3">Motif / Libellé</th>
                        <th className="py-2.5 px-3">Auteur</th>
                        <th className="py-2.5 px-3 text-right">Montant</th>
                      </tr>
                    </thead>
                    <tbody id="caisse-table-body" className="divide-y divide-slate-100 text-xs text-slate-700 font-medium">
                      <tr>
                        <td colSpan={5} className="py-6 text-center text-slate-400 italic">
                          Aucun mouvement enregistré en caisse pour le moment.
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

            </div>
          </div>

          {/* SECTION 2.2 : TABLEAU DES EFFECTIFS ÉLÈVES (LISTE ET FICHES) */}
          <div id="students-list-section" className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-sm space-y-6">
            <div className="border-b border-slate-100 pb-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-blue-50 text-blue-600 rounded-xl">
                  <Users className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 text-lg">Tableau des Effectifs Élèves</h3>
                  <p className="text-xs text-slate-500">Registre officiel des fiches élèves et suivi des inscriptions</p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                {/* Filtre d'annexe pour le DG */}
                <div id="dg-students-filter-container" className="flex items-center gap-2 bg-slate-50 px-3 py-1.5 rounded-xl border border-slate-200">
                  <Filter className="w-3.5 h-3.5 text-slate-500" />
                  <label htmlFor="dg-students-annexe-filter" className="text-xs font-semibold text-slate-600 whitespace-nowrap">
                    Filtrer par annexe :
                  </label>
                  <select
                    id="dg-students-annexe-filter"
                    className="bg-transparent text-xs font-bold text-blue-700 focus:outline-none cursor-pointer"
                  >
                    <option value="ALL">Toutes les annexes (Vision Globale)</option>
                  </select>
                </div>

                <span id="students-count-badge" className="text-[11px] font-bold bg-blue-50 text-blue-700 px-3 py-1.5 rounded-full border border-blue-200/60 whitespace-nowrap">
                  0 élève(s)
                </span>
              </div>
            </div>

            {/* BARRE DE FILTRES ET D'ACTIVITÉ MULLTICRITÈRES ÉLÈVES */}
            <div className="bg-slate-50/90 p-4 rounded-xl border border-slate-200/90 space-y-3">
              <div className="flex items-center justify-between gap-2 border-b border-slate-200/60 pb-2.5">
                <div className="flex items-center gap-2">
                  <Filter className="w-4 h-4 text-indigo-600" />
                  <span className="text-xs font-extrabold text-slate-800 uppercase tracking-wider">Filtres multicritères des élèves</span>
                </div>
                <button
                  type="button"
                  id="btn-reset-student-filters"
                  className="text-[11px] font-bold text-slate-600 hover:text-indigo-700 flex items-center gap-1 bg-white hover:bg-slate-100 px-3 py-1 rounded-lg border border-slate-200 transition-all cursor-pointer shadow-2xs"
                >
                  <span>🔄 Réinitialiser tous les filtres</span>
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-2.5">
                {/* 1. Recherche Nom / Matricule */}
                <div className="lg:col-span-1">
                  <label htmlFor="filter-student-search" className="block text-[10px] font-extrabold text-slate-600 uppercase mb-1">
                    🔍 Nom / Matricule
                  </label>
                  <input
                    type="text"
                    id="filter-student-search"
                    placeholder="Tapez un nom, matricule..."
                    className="w-full px-2.5 py-1.5 bg-white border border-slate-200 rounded-lg text-xs font-medium text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-indigo-600 focus:ring-1 focus:ring-indigo-600"
                  />
                </div>

                {/* 2. Filtre par Genre */}
                <div>
                  <label htmlFor="filter-student-genre" className="block text-[10px] font-extrabold text-slate-600 uppercase mb-1">
                    👤 Genre (Sexe)
                  </label>
                  <select
                    id="filter-student-genre"
                    className="w-full px-2.5 py-1.5 bg-white border border-slate-200 rounded-lg text-xs font-semibold text-slate-800 focus:outline-none focus:border-indigo-600 cursor-pointer"
                  >
                    <option value="ALL">Tous les genres</option>
                    <option value="M">Masculin (M)</option>
                    <option value="F">Féminin (F)</option>
                  </select>
                </div>

                {/* 3. Filtre par Classe */}
                <div>
                  <label htmlFor="filter-student-classe" className="block text-[10px] font-extrabold text-slate-600 uppercase mb-1">
                    🏫 Classe
                  </label>
                  <select
                    id="filter-student-classe"
                    className="w-full px-2.5 py-1.5 bg-white border border-slate-200 rounded-lg text-xs font-semibold text-slate-800 focus:outline-none focus:border-indigo-600 cursor-pointer"
                  >
                    <option value="ALL">Toutes les classes</option>
                  </select>
                </div>

                {/* 4. Filtre par Niveau */}
                <div>
                  <label htmlFor="filter-student-niveau" className="block text-[10px] font-extrabold text-slate-600 uppercase mb-1">
                    🎓 Niveau d'étude
                  </label>
                  <select
                    id="filter-student-niveau"
                    className="w-full px-2.5 py-1.5 bg-white border border-slate-200 rounded-lg text-xs font-semibold text-slate-800 focus:outline-none focus:border-indigo-600 cursor-pointer"
                  >
                    <option value="ALL">Tous les niveaux</option>
                    <option value="Maternelle">Maternelle</option>
                    <option value="Primaire">Primaire</option>
                    <option value="Collège">Collège</option>
                    <option value="Lycée">Lycée</option>
                    <option value="Supérieur">Supérieur / Pro</option>
                  </select>
                </div>

                {/* 5. Filtre par Filière */}
                <div>
                  <label htmlFor="filter-student-filiere" className="block text-[10px] font-extrabold text-slate-600 uppercase mb-1">
                    📚 Filière
                  </label>
                  <select
                    id="filter-student-filiere"
                    className="w-full px-2.5 py-1.5 bg-white border border-slate-200 rounded-lg text-xs font-semibold text-slate-800 focus:outline-none focus:border-indigo-600 cursor-pointer"
                  >
                    <option value="ALL">Toutes les filières</option>
                    <option value="Général">Général / Littéraire & Scientifique</option>
                    <option value="Technique">Technique / Pro</option>
                    <option value="Scientifique">Scientifique (S / C / D)</option>
                    <option value="Littéraire">Littéraire (A / L)</option>
                  </select>
                </div>

                {/* 6. Filtre par Règlement Tranche / Statut Paiement */}
                <div>
                  <label htmlFor="filter-student-paiement" className="block text-[10px] font-extrabold text-slate-600 uppercase mb-1">
                    💳 Paiement Tranches
                  </label>
                  <select
                    id="filter-student-paiement"
                    className="w-full px-2.5 py-1.5 bg-white border border-slate-200 rounded-lg text-xs font-semibold text-slate-800 focus:outline-none focus:border-indigo-600 cursor-pointer"
                  >
                    <option value="ALL">Tous les paiements</option>
                    <option value="SOLDE">Solde 100% (Tout payé)</option>
                    <option value="INCOMPLET">Incomplet / En attente</option>
                    <option value="TRANCHE_1">1ère Tranche réglée</option>
                    <option value="TRANCHE_2">2ème Tranche réglée</option>
                    <option value="TRANCHE_3">3ème Tranche réglée</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Tableau des Élèves */}
            <div className="overflow-x-auto rounded-xl border border-slate-200/80">
              <table className="w-full text-left border-collapse min-w-[700px]">
                <thead>
                  <tr className="bg-slate-50/80 border-b border-slate-200/80 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                    <th className="py-3 px-4">Matricule</th>
                    <th className="py-3 px-4">Élève (Nom & Prénom)</th>
                    <th className="py-3 px-4">Genre</th>
                    <th className="py-3 px-4">Date Nais.</th>
                    <th className="py-3 px-4">Téléphone Tuteur</th>
                    <th className="py-3 px-4">Classe & Frais</th>
                    <th className="py-3 px-4">Annexe & Tranches Réglées</th>
                    <th className="py-3 px-4">Statut</th>
                    <th className="py-3 px-4 text-center">Actions</th>
                  </tr>
                </thead>
                <tbody id="students-table-body" className="divide-y divide-slate-100 text-xs text-slate-700 font-medium">
                  <tr>
                    <td colSpan={9} className="py-6 text-center text-slate-400 italic">
                      Chargement des fiches élèves...
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* VUE D'ENSEMBLE DES ANNEXES (OPTION SIDEBAR DG) */}
          <div id="annexes-overview-section" className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-sm space-y-6 hidden">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100">
              <div>
                <h3 className="font-bold text-slate-900 text-lg">Vue d'ensemble des Annexes</h3>
                <p className="text-xs text-slate-500">Performances, états et effectifs par établissement scolaire</p>
              </div>
              <span className="text-xs font-semibold bg-blue-50 text-blue-700 px-3 py-1 rounded-full border border-blue-200/60">
                Vue Réseau Assifa
              </span>
            </div>

            <div className="space-y-4">
              <div className="p-4 rounded-xl border border-slate-100 bg-slate-50/50 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:border-slate-200 transition-colors">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-blue-100 text-blue-700 font-bold flex items-center justify-center text-sm">
                    A1
                  </div>
                  <div>
                    <h4 className="font-semibold text-slate-900 text-sm">Annexe Niamey Central</h4>
                    <p className="text-xs text-slate-500">Ville: Niamey — Status: En service</p>
                  </div>
                </div>
                <span className="text-xs font-medium bg-emerald-100 text-emerald-800 px-2.5 py-1 rounded-lg self-start sm:self-center">
                  Fonctionnelle (98%)
                </span>
              </div>

              <div className="p-4 rounded-xl border border-slate-100 bg-slate-50/50 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:border-slate-200 transition-colors">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-indigo-100 text-indigo-700 font-bold flex items-center justify-center text-sm">
                    A2
                  </div>
                  <div>
                    <h4 className="font-semibold text-slate-900 text-sm">Annexe Maradi</h4>
                    <p className="text-xs text-slate-500">Ville: Maradi — Status: En service</p>
                  </div>
                </div>
                <span className="text-xs font-medium bg-emerald-100 text-emerald-800 px-2.5 py-1 rounded-lg self-start sm:self-center">
                  Fonctionnelle (95%)
                </span>
              </div>

              <div className="p-4 rounded-xl border border-slate-100 bg-slate-50/50 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:border-slate-200 transition-colors">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-purple-100 text-purple-700 font-bold flex items-center justify-center text-sm">
                    A3
                  </div>
                  <div>
                    <h4 className="font-semibold text-slate-900 text-sm">Annexe Zinder</h4>
                    <p className="text-xs text-slate-500">Ville: Zinder — Status: En service</p>
                  </div>
                </div>
                <span className="text-xs font-medium bg-emerald-100 text-emerald-800 px-2.5 py-1 rounded-lg self-start sm:self-center">
                  Fonctionnelle (96%)
                </span>
              </div>
            </div>
          </div>

          {/* Quick Actions & Dashboard Overview */}
          <div id="dashboard-overview-container" className="grid grid-cols-1 gap-6">
            <div id="quick-actions-section" className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-sm flex flex-col justify-between">
              <div>
                <div className="mb-6 pb-4 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <h3 className="font-bold text-slate-900 text-lg">Tableau de bord Général</h3>
                    <p className="text-xs text-slate-500">Accès rapide aux modules de gestion de la Direction Générale</p>
                  </div>
                  <span className="text-xs font-semibold bg-blue-50 text-blue-700 px-3 py-1 rounded-full border border-blue-200/60 self-start sm:self-center">
                    Portail Direction Générale
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <button
                    type="button"
                    onClick={() => {
                      const btn = document.getElementById('nav-item-ajouter-annexe');
                      if (btn) btn.click();
                    }}
                    className="p-4 rounded-xl border border-slate-200 hover:border-blue-300 hover:bg-blue-50/50 transition-all text-left group cursor-pointer"
                  >
                    <div className="flex items-center gap-3 mb-2">
                      <div className="p-2 bg-blue-50 text-blue-600 rounded-lg">
                        <Building2 className="w-5 h-5" />
                      </div>
                      <span className="text-sm font-bold text-slate-800 group-hover:text-blue-700">Ajouter une Annexe</span>
                    </div>
                    <p className="text-xs text-slate-500">Créer et enregistrer un nouvel établissement</p>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      const btn = document.getElementById('nav-item-creer-compte');
                      if (btn) btn.click();
                    }}
                    className="p-4 rounded-xl border border-slate-200 hover:border-purple-300 hover:bg-purple-50/50 transition-all text-left group cursor-pointer"
                  >
                    <div className="flex items-center gap-3 mb-2">
                      <div className="p-2 bg-purple-50 text-purple-600 rounded-lg">
                        <UserPlus className="w-5 h-5" />
                      </div>
                      <span className="text-sm font-bold text-slate-800 group-hover:text-purple-700">Créer un Compte</span>
                    </div>
                    <p className="text-xs text-slate-500">Créer un compte d'accès pour un agent ou directeur</p>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      const btn = document.getElementById('nav-item-vue-annexes');
                      if (btn) btn.click();
                    }}
                    className="p-4 rounded-xl border border-slate-200 hover:border-indigo-300 hover:bg-indigo-50/50 transition-all text-left group cursor-pointer"
                  >
                    <div className="flex items-center gap-3 mb-2">
                      <div className="p-2 bg-indigo-50 text-indigo-600 rounded-lg">
                        <BarChart3 className="w-5 h-5" />
                      </div>
                      <span className="text-sm font-bold text-slate-800 group-hover:text-indigo-700">Vue d'ensemble Annexes</span>
                    </div>
                    <p className="text-xs text-slate-500">Consulter les performances et états des annexes</p>
                  </button>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-100 text-xs text-slate-400 text-center">
                Système d'Information Scolaire Assifa © 2026 — Accès Direction Générale
              </div>
            </div>
          </div>

          {/* SECTION SERVICE SCOLARITÉ 1 : GESTION DES NOTES */}
          <div id="section-notes" className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-sm space-y-6 hidden">
            <div className="border-b border-slate-100 pb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="p-2.5 bg-indigo-50 text-indigo-600 rounded-xl">
                  <FileSpreadsheet className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 text-lg">Gestion des Notes & Évaluations</h3>
                  <p className="text-xs text-slate-500">
                    Saisie des devoirs/examens par classe et matière, calcul automatique des moyennes et relevés
                  </p>
                </div>
              </div>
              <span className="text-xs font-bold bg-indigo-50 text-indigo-700 px-3 py-1.5 rounded-full border border-indigo-200/60 self-start sm:self-auto flex items-center gap-1.5">
                <GraduationCap className="w-3.5 h-3.5" /> Service Scolarité
              </span>
            </div>

            {/* Filtres & Sélection de la classe / matière */}
            <div className="bg-slate-50/80 p-4 sm:p-5 rounded-2xl border border-slate-200 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                <div>
                  <label htmlFor="notes-select-classe" className="block text-xs font-semibold text-slate-700 mb-1">
                    Classe attribuée *
                  </label>
                  <select
                    id="notes-select-classe"
                    className="w-full px-3 py-2 bg-white border border-slate-200 rounded-xl text-xs font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 transition-all cursor-pointer"
                  >
                    <option value="">-- Sélectionnez une classe --</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="notes-select-matiere" className="block text-xs font-semibold text-slate-700 mb-1">
                    Matière / Évaluation *
                  </label>
                  <select
                    id="notes-select-matiere"
                    className="w-full px-3 py-2 bg-white border border-slate-200 rounded-xl text-xs font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 transition-all cursor-pointer"
                  >
                    <option value="Mathématiques">Mathématiques (Coeff 4)</option>
                    <option value="Français">Français (Coeff 3)</option>
                    <option value="Anglais">Anglais (Coeff 2)</option>
                    <option value="Physique-Chimie">Physique-Chimie (Coeff 3)</option>
                    <option value="Histoire-Géographie">Histoire-Géographie (Coeff 2)</option>
                    <option value="Informatique">Informatique (Coeff 3)</option>
                    <option value="Economie-Gestion">Économie & Gestion (Coeff 3)</option>
                    <option value="Philosophie">Philosophie (Coeff 2)</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="notes-select-periode" className="block text-xs font-semibold text-slate-700 mb-1">
                    Période d'évaluation *
                  </label>
                  <select
                    id="notes-select-periode"
                    className="w-full px-3 py-2 bg-white border border-slate-200 rounded-xl text-xs font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 transition-all cursor-pointer"
                  >
                    <option value="1er Trimestre">1er Trimestre / Semestre 1</option>
                    <option value="2ème Trimestre">2ème Trimestre / Semestre 2</option>
                    <option value="3ème Trimestre">3ème Trimestre / Bilan Final</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="notes-search-input" className="block text-xs font-semibold text-slate-700 mb-1">
                    Rechercher un élève
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      id="notes-search-input"
                      placeholder="Nom, prénom ou matricule..."
                      className="w-full pl-9 pr-3 py-2 bg-white border border-slate-200 rounded-xl text-xs font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 transition-all"
                    />
                    <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-2 border-t border-slate-200/80">
                <div className="text-xs text-slate-500 font-medium flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-indigo-600" />
                  Moyenne calculée : <span className="font-bold text-indigo-900">40% Devoir + 60% Examen</span>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    id="btn-save-all-notes"
                    className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 text-white font-bold text-xs rounded-xl shadow-xs transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Enregistrer les Notes</span>
                  </button>
                  <button
                    type="button"
                    id="btn-print-class-notes"
                    className="px-4 py-2 bg-slate-800 hover:bg-slate-900 text-white font-bold text-xs rounded-xl shadow-xs transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <Printer className="w-4 h-4" />
                    <span>Imprimer Relevé</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Tableau de saisie des notes */}
            <div className="overflow-x-auto rounded-xl border border-slate-200">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50 text-slate-700 font-bold text-[11px] uppercase tracking-wider border-b border-slate-200">
                    <th className="py-3 px-4">Élève</th>
                    <th className="py-3 px-4 text-center">Note Devoir (/20)</th>
                    <th className="py-3 px-4 text-center">Note Examen (/20)</th>
                    <th className="py-3 px-4 text-center">Coeff</th>
                    <th className="py-3 px-4 text-center">Moyenne (/20)</th>
                    <th className="py-3 px-4">Appréciation</th>
                    <th className="py-3 px-4 text-center">Statut</th>
                  </tr>
                </thead>
                <tbody id="notes-table-body" className="divide-y divide-slate-100 text-xs">
                  <tr>
                    <td colSpan={7} className="py-8 text-center text-slate-400 italic">
                      Veuillez sélectionner une classe pour afficher les élèves et saisir leurs notes.
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* SECTION SERVICE SCOLARITÉ 2 : GESTION DES PASSAGES */}
          <div id="section-passages" className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-sm space-y-6 hidden">
            <div className="border-b border-slate-100 pb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="p-2.5 bg-emerald-50 text-emerald-600 rounded-xl">
                  <Award className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 text-lg">Gestion des Passages & Promotions Académiques</h3>
                  <p className="text-xs text-slate-500">
                    Validation du passage en année supérieure, suivi des moyennes annuelles et procès-verbaux
                  </p>
                </div>
              </div>
              <span className="text-xs font-bold bg-emerald-50 text-emerald-700 px-3 py-1.5 rounded-full border border-emerald-200/60 self-start sm:self-auto flex items-center gap-1.5">
                <Award className="w-3.5 h-3.5" /> Jury & Delibérations
              </span>
            </div>

            {/* Cartes KPI Passages */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-emerald-50/70 p-4 rounded-xl border border-emerald-200/80">
                <span className="text-[10px] font-bold text-emerald-800 uppercase tracking-wider block">Admis en Année Supérieure</span>
                <strong id="kpi-passages-admis" className="text-xl font-extrabold text-emerald-950 block mt-1">0 élève(s)</strong>
                <p className="text-[11px] text-emerald-700 mt-1">Moyenne ≥ 10.00 / 20</p>
              </div>

              <div className="bg-amber-50/70 p-4 rounded-xl border border-amber-200/80">
                <span className="text-[10px] font-bold text-amber-800 uppercase tracking-wider block">Rattrapage / Sous Condition</span>
                <strong id="kpi-passages-rattrapage" className="text-xl font-extrabold text-amber-950 block mt-1">0 élève(s)</strong>
                <p className="text-[11px] text-amber-700 mt-1">Moyenne entre 8.50 et 9.99</p>
              </div>

              <div className="bg-rose-50/70 p-4 rounded-xl border border-rose-200/80">
                <span className="text-[10px] font-bold text-rose-800 uppercase tracking-wider block">Redoublement</span>
                <strong id="kpi-passages-redoublement" className="text-xl font-extrabold text-rose-950 block mt-1">0 élève(s)</strong>
                <p className="text-[11px] text-rose-700 mt-1">Moyenne &lt; 8.50 / 20</p>
              </div>

              <div className="bg-blue-50/70 p-4 rounded-xl border border-blue-200/80">
                <span className="text-[10px] font-bold text-blue-800 uppercase tracking-wider block">Cursus Finalisé (Diplômés)</span>
                <strong id="kpi-passages-diplomes" className="text-xl font-extrabold text-blue-950 block mt-1">0 élève(s)</strong>
                <p className="text-[11px] text-blue-700 mt-1">Année finale de filière validée</p>
              </div>
            </div>

            {/* Filtre Classe pour les Passages */}
            <div className="bg-slate-50/80 p-4 rounded-2xl border border-slate-200 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
              <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label htmlFor="passages-select-classe" className="block text-xs font-semibold text-slate-700 mb-1">
                    Filtrer par Classe *
                  </label>
                  <select
                    id="passages-select-classe"
                    className="w-full px-3 py-2 bg-white border border-slate-200 rounded-xl text-xs font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600 cursor-pointer"
                  >
                    <option value="ALL">-- Toutes les classes --</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="passages-search-input" className="block text-xs font-semibold text-slate-700 mb-1">
                    Recherche Éligibilité
                  </label>
                  <input
                    type="text"
                    id="passages-search-input"
                    placeholder="Nom d'élève ou matricule..."
                    className="w-full px-3 py-2 bg-white border border-slate-200 rounded-xl text-xs font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600"
                  />
                </div>
              </div>

              <div className="self-end sm:self-auto flex items-center gap-2">
                <button
                  type="button"
                  id="btn-print-pv-passages"
                  className="px-4 py-2 bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs rounded-xl shadow-xs transition-all flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
                >
                  <Printer className="w-4 h-4" />
                  <span>Imprimer PV de Passages</span>
                </button>
              </div>
            </div>

            {/* Tableau des Promotions et Passages */}
            <div className="overflow-x-auto rounded-xl border border-slate-200">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50 text-slate-700 font-bold text-[11px] uppercase tracking-wider border-b border-slate-200">
                    <th className="py-3 px-4">Élève & Classe</th>
                    <th className="py-3 px-4">Filière & Cursus actuel</th>
                    <th className="py-3 px-4 text-center">Moyenne Générale</th>
                    <th className="py-3 px-4 text-center">Proposition Jury</th>
                    <th className="py-3 px-4 text-center">Action Validation</th>
                  </tr>
                </thead>
                <tbody id="passages-table-body" className="divide-y divide-slate-100 text-xs">
                  <tr>
                    <td colSpan={5} className="py-8 text-center text-slate-400 italic">
                      Chargement de la liste d'évaluation des passages...
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* SECTION SERVICE SCOLARITÉ 3 : CERTIFICAT SCOLAIRE */}
          <div id="section-certificats" className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-sm space-y-6 hidden">
            <div className="border-b border-slate-100 pb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="p-2.5 bg-blue-50 text-blue-600 rounded-xl">
                  <FileCheck className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 text-lg">Certificats Scolaires & Attestations Officiels</h3>
                  <p className="text-xs text-slate-500">
                    Génération, aperçu en direct et impression des documents scolaires avec cachet et QR Code
                  </p>
                </div>
              </div>
              <span className="text-xs font-bold bg-blue-50 text-blue-700 px-3 py-1.5 rounded-full border border-blue-200/60 self-start sm:self-auto flex items-center gap-1.5">
                <FileCheck className="w-3.5 h-3.5" /> Espace Officiel
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Formulaire de paramétrage (5 colonnes lg) */}
              <div className="lg:col-span-5 bg-slate-50/80 p-5 rounded-2xl border border-slate-200 space-y-4">
                <h4 className="font-bold text-slate-900 text-sm flex items-center gap-2 border-b border-slate-200 pb-2">
                  <BookOpen className="w-4 h-4 text-blue-600" />
                  Configuration du Document
                </h4>

                {/* Choix Élève */}
                <div>
                  <label htmlFor="cert-student-select" className="block text-xs font-semibold text-slate-700 mb-1">
                    Sélectionner l'Élève *
                  </label>
                  <select
                    id="cert-student-select"
                    className="w-full px-3 py-2 bg-white border border-slate-200 rounded-xl text-xs font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 transition-all cursor-pointer"
                  >
                    <option value="">-- Sélectionnez un élève --</option>
                  </select>
                </div>

                {/* Type de Document */}
                <div>
                  <label htmlFor="cert-doc-type" className="block text-xs font-semibold text-slate-700 mb-1">
                    Type de Document Scolaire *
                  </label>
                  <select
                    id="cert-doc-type"
                    className="w-full px-3 py-2 bg-white border border-slate-200 rounded-xl text-xs font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 transition-all cursor-pointer"
                  >
                    <option value="certificat_scolarite">Certificat de Scolarité Officiel</option>
                    <option value="attestation_frequentation">Attestation de Fréquentation</option>
                    <option value="certificat_radiation">Certificat de Radiation / Transfert</option>
                    <option value="releve_notes">Relevé de Notes Officiel</option>
                  </select>
                </div>

                {/* Année Académique & Réf */}
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label htmlFor="cert-annee-academique" className="block text-xs font-semibold text-slate-700 mb-1">
                      Année Académique
                    </label>
                    <input
                      type="text"
                      id="cert-annee-academique"
                      defaultValue="2025-2026"
                      className="w-full px-3 py-2 bg-white border border-slate-200 rounded-xl text-xs font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                    />
                  </div>
                  <div>
                    <label htmlFor="cert-num-ref" className="block text-xs font-semibold text-slate-700 mb-1">
                      N° de Référence
                    </label>
                    <input
                      type="text"
                      id="cert-num-ref"
                      defaultValue="CS-2026-0042"
                      className="w-full px-3 py-2 bg-white border border-slate-200 rounded-xl text-xs font-mono font-bold text-blue-900 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                    />
                  </div>
                </div>

                {/* Motif de Délivrance */}
                <div>
                  <label htmlFor="cert-motif" className="block text-xs font-semibold text-slate-700 mb-1">
                    Motif de Délivrance / Remarque
                  </label>
                  <input
                    type="text"
                    id="cert-motif"
                    placeholder="ex: Servir et valoir ce que de droit, dossier de bourse..."
                    className="w-full px-3 py-2 bg-white border border-slate-200 rounded-xl text-xs font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                  />
                </div>

                <div className="pt-2 border-t border-slate-200 flex items-center justify-between gap-3">
                  <button
                    type="button"
                    id="btn-generate-cert-preview"
                    className="w-full px-4 py-2.5 bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white font-bold text-xs rounded-xl shadow-xs transition-all flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Printer className="w-4 h-4" />
                    <span>🖨️ Imprimer Document Officiel</span>
                  </button>
                </div>
              </div>

              {/* Aperçu Officiel Imprimable (7 colonnes lg) */}
              <div className="lg:col-span-7 space-y-3">
                <div className="flex items-center justify-between px-1">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
                    <Eye className="w-4 h-4 text-blue-600" /> Aperçu du Document Officiel
                  </span>
                  <span className="text-[10px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200">
                    Format Officiel Imprimable
                  </span>
                </div>

                <div id="cert-live-preview-box" className="bg-white p-6 sm:p-8 rounded-2xl border-2 border-slate-900 shadow-xl space-y-6 text-slate-900">
                  {/* En-tête de l'attestation */}
                  <div className="border-b-2 border-slate-900 pb-4 text-center space-y-1">
                    <div className="flex items-center justify-between text-[10px] font-bold text-slate-600 uppercase">
                      <span>République du Niger</span>
                      <span>Année Scolaire : <span id="preview-cert-annee">2025-2026</span></span>
                    </div>
                    <h2 className="text-xl font-black uppercase tracking-tight text-slate-900 pt-1">
                      GROUPE SCOLAIRE ASSIFA
                    </h2>
                    <p className="text-xs font-bold text-blue-900 uppercase tracking-widest" id="preview-cert-annexe-name">
                      Annexe Central
                    </p>
                    <div className="inline-block mt-2 bg-slate-900 text-white font-black text-xs px-4 py-1 rounded-md uppercase tracking-wider" id="preview-cert-title-badge">
                      CERTIFICAT DE SCOLARITÉ
                    </div>
                  </div>

                  {/* Corps de l'attestation */}
                  <div className="space-y-4 text-xs leading-relaxed text-slate-800 py-2">
                    <p className="text-right text-[11px] font-medium text-slate-500">
                      Réf : <strong id="preview-cert-ref" className="font-mono text-slate-900">CS-2026-0042</strong>
                    </p>

                    <p>
                      Le Directeur du Service Scolarité du Groupe Scolaire Assifa soussigné, certifie que l'élève :
                    </p>

                    <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-2">
                      <div className="grid grid-cols-2 gap-2">
                        <div>
                          <span className="text-slate-500 text-[10px] block uppercase font-bold">Nom & Prénom :</span>
                          <strong id="preview-cert-student-name" className="text-sm text-slate-900 uppercase">-- Sélectionner un élève --</strong>
                        </div>
                        <div>
                          <span className="text-slate-500 text-[10px] block uppercase font-bold">Matricule :</span>
                          <strong id="preview-cert-student-matricule" className="text-xs font-mono text-indigo-900">ASS-XXXX</strong>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-200">
                        <div>
                          <span className="text-slate-500 text-[10px] block uppercase font-bold">Classe Inscrite :</span>
                          <strong id="preview-cert-student-class" className="text-xs text-slate-900">Classe non spécifiée</strong>
                        </div>
                        <div>
                          <span className="text-slate-500 text-[10px] block uppercase font-bold">Filière / Niveau :</span>
                          <strong id="preview-cert-student-filiere" className="text-xs text-slate-900">Général (1ère Année)</strong>
                        </div>
                      </div>
                    </div>

                    <p id="preview-cert-body-text">
                      Est régulièrement inscrit(e) et fréquente régulièrement les cours au sein de notre établissement pour l'année académique <strong id="preview-cert-annee-body">2025-2026</strong>.
                    </p>

                    <p className="italic text-slate-600" id="preview-cert-motif-text">
                      En foi de quoi, le présent certificat lui est délivré pour servir et valoir ce que de droit.
                    </p>
                  </div>

                  {/* Tampon & Signature */}
                  <div className="pt-4 border-t-2 border-slate-900 flex items-end justify-between text-xs">
                    <div className="space-y-1">
                      <div className="w-20 h-20 border border-slate-300 rounded-lg flex flex-col items-center justify-center p-1 bg-slate-50 text-[9px] font-mono text-center text-slate-400">
                        <span>[QR CODE]</span>
                        <span>Vérification</span>
                      </div>
                      <span className="block text-[9px] text-slate-400 italic">Document officiel infalsifiable</span>
                    </div>

                    <div className="text-center space-y-2">
                      <p className="text-[11px] font-bold text-slate-800">Fait à Niamey, le <span id="preview-cert-date">02/08/2026</span></p>
                      <div className="w-36 h-16 border-2 border-dashed border-slate-400 rounded-xl flex items-center justify-center text-[10px] font-extrabold text-indigo-900 uppercase bg-indigo-50/50">
                        Sceau & Signature Service Scolarité
                      </div>
                      <span className="block text-[10px] font-black uppercase text-slate-900">Le Service Scolarité</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* SECTION SERVICE SCOLARITÉ 4 : COMMUNICATIONS ET NOTIFICATIONS */}
          <div id="section-communications" className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-sm space-y-6 hidden">
            <div className="border-b border-slate-100 pb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="p-2.5 bg-purple-50 text-purple-600 rounded-xl">
                  <Bell className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 text-lg">Communications & Notifications Scolaires</h3>
                  <p className="text-xs text-slate-500">
                    Diffusion d'annonces officielles, convocations aux examens et alertes de scolarité aux parents et élèves
                  </p>
                </div>
              </div>
              <span className="text-xs font-bold bg-purple-50 text-purple-700 px-3 py-1.5 rounded-full border border-purple-200/60 self-start sm:self-auto flex items-center gap-1.5">
                <Send className="w-3.5 h-3.5" /> Centre d'Annonces
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              {/* Formulaire Nouvelle Communication */}
              <div className="lg:col-span-5 bg-slate-50/80 p-5 rounded-2xl border border-slate-200 space-y-4">
                <h4 className="font-bold text-slate-900 text-sm flex items-center gap-2 border-b border-slate-200 pb-2">
                  <MessageSquare className="w-4 h-4 text-purple-600" />
                  Nouvelle Annonce / Notification
                </h4>

                <form id="form-new-communication" onSubmit={(e) => e.preventDefault()} className="space-y-3.5">
                  <div>
                    <label htmlFor="comm-objet" className="block text-xs font-semibold text-slate-700 mb-1">
                      Objet de la communication *
                    </label>
                    <input
                      type="text"
                      id="comm-objet"
                      placeholder="ex: Convocation Examen Trimestriel / Réunion"
                      className="w-full px-3.5 py-2 bg-white border border-slate-200 rounded-xl text-xs font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-purple-500/20 focus:border-purple-600"
                      required
                    />
                  </div>

                  <div>
                    <label htmlFor="comm-destinataires" className="block text-xs font-semibold text-slate-700 mb-1">
                      Cible / Destinataires *
                    </label>
                    <select
                      id="comm-destinataires"
                      className="w-full px-3 py-2 bg-white border border-slate-200 rounded-xl text-xs font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-purple-500/20 focus:border-purple-600 cursor-pointer"
                    >
                      <option value="ALL">Toute l'Annexe (Parents & Élèves)</option>
                      <option value="PARENTS">Parents d'Élèves Uniquement</option>
                      <option value="ENSEIGNANTS">Corps Enseignant</option>
                      <option value="CLASSE">Classe Spécifique</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="comm-canal" className="block text-xs font-semibold text-slate-700 mb-1">
                      Canal de diffusion *
                    </label>
                    <select
                      id="comm-canal"
                      className="w-full px-3 py-2 bg-white border border-slate-200 rounded-xl text-xs font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-purple-500/20 focus:border-purple-600 cursor-pointer"
                    >
                      <option value="PORTAIL">Notification Portail Scolaire</option>
                      <option value="SMS">SMS Direct aux Tuteurs</option>
                      <option value="EMAIL">Email Officiel</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="comm-message" className="block text-xs font-semibold text-slate-700 mb-1">
                      Message / Contenu *
                    </label>
                    <textarea
                      id="comm-message"
                      rows={4}
                      placeholder="Saisissez votre annonce ou information officielle..."
                      className="w-full px-3.5 py-2 bg-white border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-purple-500/20 focus:border-purple-600"
                      required
                    ></textarea>
                  </div>

                  <div id="comm-status-msg" className="empty:hidden text-xs font-medium p-2.5 rounded-xl border"></div>

                  <button
                    type="button"
                    id="btn-send-communication"
                    className="w-full bg-purple-600 hover:bg-purple-700 active:bg-purple-800 text-white font-bold text-xs py-2.5 px-4 rounded-xl shadow-xs transition-all flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                    <span>Envoyer la Communication</span>
                  </button>
                </form>
              </div>

              {/* Historique des communications */}
              <div className="lg:col-span-7 space-y-4">
                <div className="flex items-center justify-between border-b border-slate-200 pb-2">
                  <h4 className="font-bold text-slate-900 text-sm flex items-center gap-2">
                    <History className="w-4 h-4 text-purple-600" />
                    Historique des Communications Diffusées
                  </h4>
                  <span id="comm-count-badge" className="text-[10px] font-bold bg-purple-50 text-purple-700 px-2.5 py-0.5 rounded-full border border-purple-200">
                    0 diffusée(s)
                  </span>
                </div>

                <div id="communications-history-list" className="space-y-3 max-h-[500px] overflow-y-auto pr-1">
                  <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 text-center text-slate-400 text-xs italic">
                    Aucune communication enregistrée pour le moment.
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* SECTION DPE 1: CONFIGURATION DES MATIÈRES ET UNITES D'VALEUR (UV) */}
          <div id="section-matieres" className="space-y-6 hidden">
            <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-xs space-y-6">
              <div className="border-b border-slate-100 pb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-indigo-50 text-indigo-600 rounded-xl">
                    <BookOpen className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900 text-lg">Configurations des Matières & Unités d'Valeur (UV)</h3>
                    <p className="text-xs text-slate-500">Espace DPE — Définissez les matières, coefficients, volumes horaires et crédits ECTS par filière</p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <span id="matieres-count-badge" className="text-xs font-bold bg-indigo-50 text-indigo-700 px-3 py-1 rounded-full border border-indigo-200">
                    0 matière(s)
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                {/* Formulaire de création de matière */}
                <div className="lg:col-span-5 bg-slate-50/80 p-5 rounded-2xl border border-slate-200/80 space-y-4">
                  <h4 className="font-bold text-slate-900 text-sm flex items-center gap-2 border-b border-slate-200 pb-2">
                    <Plus className="w-4 h-4 text-indigo-600" />
                    Ajouter une Matière / UV
                  </h4>

                  <form id="add-matiere-form" onSubmit={(e) => e.preventDefault()} className="space-y-3.5">
                    <div>
                      <label htmlFor="mat-code" className="block text-xs font-semibold text-slate-700 mb-1">
                        Code Matière / UV *
                      </label>
                      <input
                        type="text"
                        id="mat-code"
                        placeholder="ex: INF-101, MAT-202"
                        className="w-full px-3 py-2 bg-white border border-slate-200 rounded-xl text-xs font-mono font-bold text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600"
                        required
                      />
                    </div>

                    <div>
                      <label htmlFor="mat-intitule" className="block text-xs font-semibold text-slate-700 mb-1">
                        Intitulé de la matière *
                      </label>
                      <input
                        type="text"
                        id="mat-intitule"
                        placeholder="ex: Algorithmique & Structures de Données"
                        className="w-full px-3 py-2 bg-white border border-slate-200 rounded-xl text-xs font-semibold text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600"
                        required
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label htmlFor="mat-coeff" className="block text-xs font-semibold text-slate-700 mb-1">
                          Coefficient / ECTS *
                        </label>
                        <input
                          type="number"
                          id="mat-coeff"
                          step="0.5"
                          min="1"
                          placeholder="ex: 3"
                          defaultValue="2"
                          className="w-full px-3 py-2 bg-white border border-slate-200 rounded-xl text-xs font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600"
                          required
                        />
                      </div>

                      <div>
                        <label htmlFor="mat-heures" className="block text-xs font-semibold text-slate-700 mb-1">
                          Volume Horaire (Heures) *
                        </label>
                        <input
                          type="number"
                          id="mat-heures"
                          min="5"
                          placeholder="ex: 45"
                          defaultValue="30"
                          className="w-full px-3 py-2 bg-white border border-slate-200 rounded-xl text-xs font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600"
                          required
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="mat-classe-select" className="block text-xs font-semibold text-slate-700 mb-1">
                        Classe Rattachée * (Créée par le Directeur d'Annexe)
                      </label>
                      <select
                        id="mat-classe-select"
                        className="w-full px-3 py-2 bg-white border border-slate-200 rounded-xl text-xs font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 cursor-pointer"
                        required
                      >
                        <option value="ALL">Toutes les classes (Tronc Commun)</option>
                        {/* Options remplies dynamiquement avec les classes créées par l'annexe */}
                      </select>
                    </div>

                    <div>
                      <label htmlFor="mat-filiere" className="block text-xs font-semibold text-slate-700 mb-1">
                        Filière / Spécialité *
                      </label>
                      <select
                        id="mat-filiere"
                        className="w-full px-3 py-2 bg-white border border-slate-200 rounded-xl text-xs font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 cursor-pointer"
                      >
                        <option value="ALL">Tronc Commun (Toutes filières)</option>
                        <option value="INFORMATIQUE">Génie Informatique & Réseaux</option>
                        <option value="GESTION">Gestion & Administration des Entreprises</option>
                        <option value="DROIT">Sciences Juridiques & Politiques</option>
                        <option value="SANTE">Sciences de la Santé & Infirmerie</option>
                      </select>
                    </div>

                    <div>
                      <label htmlFor="mat-type" className="block text-xs font-semibold text-slate-700 mb-1">
                        Type d'Enseignement *
                      </label>
                      <select
                        id="mat-type"
                        className="w-full px-3 py-2 bg-white border border-slate-200 rounded-xl text-xs font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 cursor-pointer"
                      >
                        <option value="Matière Fondamentale (Obligatoire)">Matière Fondamentale (Obligatoire)</option>
                        <option value="Travaux Dirigés, TP (Obligatoire)">Travaux Dirigés, TP (Obligatoire)</option>
                      </select>
                    </div>

                    <div id="mat-status-msg" className="empty:hidden text-xs font-medium p-2.5 rounded-xl border"></div>

                    <button
                      type="button"
                      id="btn-add-matiere"
                      className="w-full bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 text-white font-bold text-xs py-2.5 px-4 rounded-xl shadow-xs transition-all flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <Plus className="w-4 h-4" />
                      <span>Ajouter la Matière / UV</span>
                    </button>
                  </form>
                </div>

                {/* Table de catalogue des matières */}
                <div className="lg:col-span-7 space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-200 pb-2">
                    <h4 className="font-bold text-slate-900 text-sm flex items-center gap-2">
                      <List className="w-4 h-4 text-indigo-600" />
                      Matières Enregistrées au Programme
                    </h4>
                    
                    <div className="flex items-center gap-2">
                      <select
                        id="matieres-filter-classe"
                        className="px-2.5 py-1 bg-slate-100 border border-slate-200 rounded-lg text-xs font-medium text-slate-700 focus:outline-none cursor-pointer"
                      >
                        <option value="ALL">Toutes les classes</option>
                      </select>
                      <select
                        id="matieres-filter-filiere"
                        className="px-2.5 py-1 bg-slate-100 border border-slate-200 rounded-lg text-xs font-medium text-slate-700 focus:outline-none cursor-pointer"
                      >
                        <option value="ALL">Toutes les filières</option>
                        <option value="INFORMATIQUE">Informatique</option>
                        <option value="GESTION">Gestion</option>
                        <option value="DROIT">Droit</option>
                      </select>
                    </div>
                  </div>

                  <div className="overflow-x-auto border border-slate-200/80 rounded-xl bg-white shadow-2xs">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="bg-slate-50 border-b border-slate-200 text-[11px] font-bold text-slate-600 uppercase tracking-wider">
                          <th className="py-2.5 px-3">Code</th>
                          <th className="py-2.5 px-3">Matière</th>
                          <th className="py-2.5 px-3">Classe Rattachée</th>
                          <th className="py-2.5 px-3 text-center">Coeff</th>
                          <th className="py-2.5 px-3 text-center">Vol. H</th>
                          <th className="py-2.5 px-3">Type</th>
                          <th className="py-2.5 px-3 text-right">Actions</th>
                        </tr>
                      </thead>
                      <tbody id="matieres-table-body" className="divide-y divide-slate-100 text-xs text-slate-800">
                        {/* Inséré dynamiquement */}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* SECTION DPE 2: PROGRAMMATION DES COURS & EMPLOI DU TEMPS */}
          <div id="section-programmation" className="space-y-6 hidden">
            <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-xs space-y-6">
              <div className="border-b border-slate-100 pb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-blue-50 text-blue-600 rounded-xl">
                    <Calendar className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900 text-lg">Programmation des Cours & Emploi du Temps</h3>
                    <p className="text-xs text-slate-500">Espace DPE — Planifiez les cours hebdomadaires, affectez les salles de cours et les enseignants</p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    id="btn-print-timetable"
                    className="inline-flex items-center gap-2 px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-xl border border-slate-200 text-xs font-bold transition-all cursor-pointer"
                  >
                    <Printer className="w-4 h-4 text-slate-600" />
                    <span>Imprimer l'Emploi du Temps</span>
                  </button>
                </div>
              </div>

              {/* Formulaire rapide d'ajout de séance */}
              <div className="bg-slate-50/80 p-5 rounded-2xl border border-slate-200/80 space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-200 pb-2">
                  <h4 className="font-bold text-slate-900 text-sm flex items-center gap-2">
                    <Plus className="w-4 h-4 text-blue-600" />
                    Programmer une Nouvelle Séance de Cours
                  </h4>
                  <span className="px-2.5 py-0.5 bg-blue-50 text-blue-700 border border-blue-200 rounded-full text-[10px] font-bold">
                    Contrôle Anti-Chevauchement
                  </span>
                </div>

                <form id="add-course-form" onSubmit={(e) => e.preventDefault()} className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-3">
                  <div>
                    <label htmlFor="course-jour" className="block text-[11px] font-semibold text-slate-700 mb-1">Jour *</label>
                    <select id="course-jour" className="w-full px-2.5 py-2 bg-white border border-slate-200 rounded-xl text-xs font-semibold text-slate-900 focus:outline-none">
                      <option value="Lundi">Lundi</option>
                      <option value="Mardi">Mardi</option>
                      <option value="Mercredi">Mercredi</option>
                      <option value="Jeudi">Jeudi</option>
                      <option value="Vendredi">Vendredi</option>
                      <option value="Samedi">Samedi</option>
                      <option value="Dimanche">Dimanche</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="course-horaire" className="block text-[11px] font-semibold text-slate-700 mb-1">Créneau Horaire *</label>
                    <input
                      type="text"
                      id="course-horaire"
                      defaultValue="08h00 - 10h00"
                      placeholder="ex: 08h00 - 10h00"
                      className="w-full px-2.5 py-2 bg-white border border-slate-200 rounded-xl text-xs font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600"
                    />
                  </div>

                  <div>
                    <label htmlFor="course-date" className="block text-[11px] font-semibold text-slate-700 mb-1">Date *</label>
                    <input
                      type="date"
                      id="course-date"
                      defaultValue={new Date().toISOString().split('T')[0]}
                      className="w-full px-2.5 py-2 bg-white border border-slate-200 rounded-xl text-xs font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600"
                    />
                  </div>

                  <div>
                    <label htmlFor="course-classe-select" className="block text-[11px] font-semibold text-slate-700 mb-1">Classe *</label>
                    <select id="course-classe-select" className="w-full px-2.5 py-2 bg-white border border-slate-200 rounded-xl text-xs font-semibold text-slate-900 focus:outline-none">
                      <option value="">Chargement des classes...</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="course-matiere-select" className="block text-[11px] font-semibold text-slate-700 mb-1">Matière / UV *</label>
                    <select id="course-matiere-select" className="w-full px-2.5 py-2 bg-white border border-slate-200 rounded-xl text-xs font-semibold text-slate-900 focus:outline-none">
                      <option value="">Sélectionnez d'abord une classe...</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="course-enseignant-select" className="block text-[11px] font-semibold text-slate-700 mb-1">Enseignant *</label>
                    <select id="course-enseignant-select" className="w-full px-2.5 py-2 bg-white border border-slate-200 rounded-xl text-xs font-semibold text-slate-900 focus:outline-none">
                      <option value="">-- Sélectionner l'enseignant --</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="course-salle" className="block text-[11px] font-semibold text-slate-700 mb-1">Salle de cours *</label>
                    <input type="text" id="course-salle" defaultValue="Salle A1" placeholder="ex: Amphi B" className="w-full px-2.5 py-2 bg-white border border-slate-200 rounded-xl text-xs font-semibold text-slate-900 focus:outline-none" />
                  </div>

                  <div className="flex items-end">
                    <button
                      type="button"
                      id="btn-add-course-session"
                      className="w-full bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white font-bold text-xs py-2 px-3 rounded-xl shadow-xs transition-all flex items-center justify-center gap-1 cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Ajouter</span>
                    </button>
                  </div>
                </form>

                {/* Statut de vérification en direct du créneau */}
                <div id="course-conflict-live-status" className="hidden p-2.5 rounded-xl text-xs font-semibold flex items-center justify-between gap-2 transition-all"></div>
              </div>

              {/* Grille Horaire / Emploi du Temps sous forme de Cadres Rectangles par Jour */}
              <div className="space-y-4">
                <div className="flex flex-col xl:flex-row xl:items-center justify-between border-b border-slate-200 pb-3.5 gap-3.5">
                  <div className="flex items-start sm:items-center gap-2.5">
                    <div className="p-2 bg-[#337AB7]/10 text-[#337AB7] rounded-xl shrink-0 mt-0.5 sm:mt-0">
                      <Calendar className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-extrabold text-[#004080] text-sm sm:text-base leading-snug">
                        Planning Hebdomadaire des Cours
                      </h4>
                      <p className="text-[11px] sm:text-xs text-slate-500">Cadres rectangles journaliers interactifs & adaptatifs</p>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 flex-wrap">
                    {/* Commutateur de vue: Cadres Rectangles vs Tableau */}
                    <div className="inline-flex p-1 bg-slate-100 rounded-xl border border-slate-200 text-xs font-semibold self-start sm:self-auto">
                      <button
                        type="button"
                        id="btn-timetable-view-grid"
                        onClick={() => {
                          const grid = document.getElementById('timetable-days-grid');
                          const table = document.getElementById('timetable-table-container');
                          const btnGrid = document.getElementById('btn-timetable-view-grid');
                          const btnTable = document.getElementById('btn-timetable-view-table');
                          if (grid) grid.classList.remove('hidden');
                          if (table) table.classList.add('hidden');
                          if (btnGrid) {
                            btnGrid.className = "px-3 py-1.5 rounded-lg bg-[#337AB7] text-white font-bold shadow-xs cursor-pointer transition-all";
                          }
                          if (btnTable) {
                            btnTable.className = "px-3 py-1.5 rounded-lg text-slate-600 hover:text-slate-900 cursor-pointer transition-all";
                          }
                        }}
                        className="px-3 py-1.5 rounded-lg bg-[#337AB7] text-white font-bold shadow-xs cursor-pointer transition-all"
                      >
                        Cadres par Jour
                      </button>
                      <button
                        type="button"
                        id="btn-timetable-view-table"
                        onClick={() => {
                          const grid = document.getElementById('timetable-days-grid');
                          const table = document.getElementById('timetable-table-container');
                          const btnGrid = document.getElementById('btn-timetable-view-grid');
                          const btnTable = document.getElementById('btn-timetable-view-table');
                          if (grid) grid.classList.add('hidden');
                          if (table) table.classList.remove('hidden');
                          if (btnTable) {
                            btnTable.className = "px-3 py-1.5 rounded-lg bg-[#337AB7] text-white font-bold shadow-xs cursor-pointer transition-all";
                          }
                          if (btnGrid) {
                            btnGrid.className = "px-3 py-1.5 rounded-lg text-slate-600 hover:text-slate-900 cursor-pointer transition-all";
                          }
                        }}
                        className="px-3 py-1.5 rounded-lg text-slate-600 hover:text-slate-900 cursor-pointer transition-all"
                      >
                        Vue Tableau
                      </button>
                    </div>

                    {/* Filtre par Jour (Responsive pour Mobile) */}
                    <div className="flex items-center gap-1.5 bg-slate-50 sm:bg-transparent p-1.5 sm:p-0 rounded-xl border sm:border-0 border-slate-200">
                      <label htmlFor="filter-timetable-jour" className="text-xs font-bold text-slate-700 shrink-0">Jour :</label>
                      <select id="filter-timetable-jour" className="w-full sm:w-auto px-2.5 py-1.5 bg-white sm:bg-slate-100 border border-slate-200 rounded-lg text-xs font-bold text-slate-800 focus:outline-none cursor-pointer">
                        <option value="ALL">Tous les jours</option>
                        <option value="Lundi">Lundi</option>
                        <option value="Mardi">Mardi</option>
                        <option value="Mercredi">Mercredi</option>
                        <option value="Jeudi">Jeudi</option>
                        <option value="Vendredi">Vendredi</option>
                        <option value="Samedi">Samedi</option>
                        <option value="Dimanche">Dimanche</option>
                      </select>
                    </div>

                    {/* Filtre par Classe */}
                    <div className="flex items-center gap-1.5 bg-slate-50 sm:bg-transparent p-1.5 sm:p-0 rounded-xl border sm:border-0 border-slate-200">
                      <label htmlFor="filter-timetable-classe" className="text-xs font-bold text-slate-700 shrink-0">Classe :</label>
                      <select id="filter-timetable-classe" className="w-full sm:w-auto px-2.5 py-1.5 bg-white sm:bg-slate-100 border border-slate-200 rounded-lg text-xs font-bold text-slate-800 focus:outline-none cursor-pointer">
                        <option value="ALL">Toutes les classes</option>
                      </select>
                    </div>
                  </div>
                </div>

                {/* Barre de Navigation & Sélection de la Semaine / Archives */}
                <div className="bg-blue-50/70 p-3 sm:p-3.5 rounded-2xl border border-blue-200/80 flex flex-col lg:flex-row lg:items-center justify-between gap-3 shadow-2xs">
                  <div className="flex flex-wrap items-center gap-2">
                    {/* Boutons Précédente / Aujourd'hui / Suivante */}
                    <div className="inline-flex items-center rounded-xl bg-white border border-slate-200 shadow-2xs p-1">
                      <button
                        type="button"
                        id="btn-prev-week"
                        className="px-2.5 py-1.5 rounded-lg hover:bg-slate-100 text-slate-700 font-bold text-xs flex items-center gap-1 transition-all cursor-pointer"
                        title="Semaine précédente"
                      >
                        <ChevronLeft className="w-4 h-4 text-slate-600" />
                        <span className="hidden sm:inline">Précédente</span>
                      </button>
                      <button
                        type="button"
                        id="btn-current-week"
                        className="px-2.5 py-1.5 rounded-lg bg-[#337AB7] text-white font-bold text-xs transition-all cursor-pointer shadow-2xs hover:bg-[#286090]"
                        title="Revenir à la semaine en cours"
                      >
                        Aujourd'hui
                      </button>
                      <button
                        type="button"
                        id="btn-next-week"
                        className="px-2.5 py-1.5 rounded-lg hover:bg-slate-100 text-slate-700 font-bold text-xs flex items-center gap-1 transition-all cursor-pointer"
                        title="Semaine suivante"
                      >
                        <span className="hidden sm:inline">Suivante</span>
                        <ChevronRight className="w-4 h-4 text-slate-600" />
                      </button>
                    </div>

                    {/* Sélecteur de date de la semaine */}
                    <div className="flex items-center gap-1.5 bg-white px-2.5 py-1.5 rounded-xl border border-slate-200 shadow-2xs">
                      <Calendar className="w-4 h-4 text-[#337AB7] shrink-0" />
                      <span className="text-xs font-bold text-slate-700 shrink-0">Changer Semaine :</span>
                      <input
                        type="date"
                        id="filter-timetable-week-date"
                        className="bg-transparent border-0 text-xs font-bold text-slate-800 focus:outline-none cursor-pointer"
                      />
                    </div>

                    {/* Filtre Portée / Mode (Semaine sélectionnée vs Archives) */}
                    <div className="flex items-center gap-1.5 bg-white px-2.5 py-1.5 rounded-xl border border-slate-200 shadow-2xs">
                      <label htmlFor="filter-timetable-week-mode" className="text-xs font-bold text-slate-700 shrink-0">Affichage :</label>
                      <select
                        id="filter-timetable-week-mode"
                        className="bg-transparent border-0 text-xs font-extrabold text-[#004080] focus:outline-none cursor-pointer"
                      >
                        <option value="selected_week">Semaine sélectionnée uniquement</option>
                        <option value="all_weeks">Toutes les semaines (Archives Globales)</option>
                      </select>
                    </div>
                  </div>

                  {/* Badge de la Semaine Active */}
                  <div className="flex items-center gap-2 self-stretch lg:self-auto justify-between lg:justify-end">
                    <div id="timetable-week-badge-info" className="w-full lg:w-auto px-3 py-1.5 bg-white rounded-xl border border-blue-200 text-[#004080] font-black text-xs sm:text-sm flex items-center justify-between lg:justify-start gap-2 shadow-2xs">
                      <span className="flex items-center gap-1.5">
                        <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                        <span id="timetable-week-range-text">Semaine en cours...</span>
                      </span>
                    </div>
                  </div>
                </div>

                {/* Vue 1: Grille des Cadres Rectangles par Jour (Ultra Responsive Layout) */}
                <div className="w-full">
                  <div id="timetable-days-grid" className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 2xl:grid-cols-7 gap-2.5 sm:gap-3 w-full">
                    {/* Généré dynamiquement sous forme de cadres rectangles */}
                  </div>
                </div>

                {/* Vue 2: Tableau (Facultatif / Secondaire) */}
                <div id="timetable-table-container" className="hidden overflow-x-auto border border-slate-200/80 rounded-xl bg-white shadow-2xs">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-slate-50 border-b border-slate-200 text-[11px] font-bold text-slate-600 uppercase tracking-wider">
                        <th className="py-3 px-3">Jour</th>
                        <th className="py-3 px-3">Créneau</th>
                        <th className="py-3 px-3">Date</th>
                        <th className="py-3 px-3">Classe</th>
                        <th className="py-3 px-3">Matière</th>
                        <th className="py-3 px-3">Enseignant</th>
                        <th className="py-3 px-3">Salle</th>
                        <th className="py-3 px-3">Statut</th>
                        <th className="py-3 px-3 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody id="timetable-table-body" className="divide-y divide-slate-100 text-xs text-slate-800">
                      {/* Inséré dynamiquement */}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>

          {/* SECTION DPE 3: GESTION DE L'EMPLOI DU TEMPS PAR CLASSE */}
          <div id="section-attributions" className="space-y-6 hidden">
            <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-xs space-y-6">
              <div className="border-b border-slate-100 pb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 bg-emerald-50 text-emerald-600 rounded-2xl border border-emerald-100">
                    <CheckSquare className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-extrabold text-slate-900 text-lg">Gestion de l'emploi du temps par classe</h3>
                    <p className="text-xs text-slate-500 font-medium">Espace DPE — Visualisez les classes de l'annexe, le nombre d'étudiants inscrits et gérez l'emploi du temps et les cours par classe.</p>
                  </div>
                </div>

                <div className="flex items-center gap-2 flex-wrap">
                  <span id="dpe-classes-count-badge" className="text-xs font-bold bg-emerald-50 text-emerald-700 px-3 py-1 rounded-full border border-emerald-200 shadow-2xs">
                    0 classe(s)
                  </span>
                  <span id="dpe-total-students-badge" className="text-xs font-bold bg-blue-50 text-blue-800 px-3 py-1 rounded-full border border-blue-200 shadow-2xs">
                    0 étudiant(s) au total
                  </span>
                </div>
              </div>

              {/* Barre de recherche et de filtrage des classes DPE */}
              <div className="flex flex-col sm:flex-row items-center justify-between gap-3 bg-slate-50/80 p-3.5 rounded-2xl border border-slate-200/80">
                <div className="relative w-full sm:w-80">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    id="dpe-classes-search-input"
                    placeholder="Rechercher une classe, filière..."
                    className="w-full pl-9 pr-3 py-2 bg-white border border-slate-200 rounded-xl text-xs font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600"
                  />
                </div>

                <div className="flex items-center gap-2 w-full sm:w-auto">
                  <Filter className="w-4 h-4 text-slate-500 shrink-0" />
                  <select
                    id="dpe-classes-filiere-filter"
                    className="w-full sm:w-48 px-3 py-2 bg-white border border-slate-200 rounded-xl text-xs font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600 cursor-pointer"
                  >
                    <option value="ALL">Toutes les filières</option>
                  </select>
                </div>
              </div>

              {/* Grille dynamique des classes avec nombre d'étudiants et boutons emploi du temps */}
              <div id="dpe-classes-cards-grid" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {/* Cartes de classes insérées dynamiquement */}
              </div>

              {/* Accordéon / Section secondaire : Affectation directe d'enseignant à une classe */}
              <details className="group bg-slate-50/60 rounded-2xl border border-slate-200/80 transition-all">
                <summary className="p-4 font-bold text-xs text-slate-800 cursor-pointer flex items-center justify-between select-none hover:text-slate-900">
                  <div className="flex items-center gap-2">
                    <List className="w-4 h-4 text-emerald-600" />
                    <span>Affectations & Attributions des Enseignants aux Classes / Matières (Optionnel)</span>
                  </div>
                  <span className="text-slate-400 group-open:rotate-180 transition-transform">▼</span>
                </summary>

                <div className="p-5 border-t border-slate-200/80 grid grid-cols-1 lg:grid-cols-12 gap-8 bg-white rounded-b-2xl">
                  {/* Formulaire d'attribution */}
                  <div className="lg:col-span-5 bg-slate-50/80 p-5 rounded-2xl border border-slate-200/80 space-y-4">
                    <h4 className="font-bold text-slate-900 text-sm flex items-center gap-2 border-b border-slate-200 pb-2">
                      <Plus className="w-4 h-4 text-emerald-600" />
                      Nouvelle Attribution
                    </h4>

                    <form id="add-attribution-form" onSubmit={(e) => e.preventDefault()} className="space-y-3.5">
                      <div>
                        <label htmlFor="attr-enseignant-select" className="block text-xs font-semibold text-slate-700 mb-1">
                          Enseignant / Professeur *
                        </label>
                        <select id="attr-enseignant-select" className="w-full px-3 py-2 bg-white border border-slate-200 rounded-xl text-xs font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600 cursor-pointer">
                          <option value="">-- Sélectionnez un enseignant --</option>
                          <option value="Dr. Ibrahim Ousmane">Dr. Ibrahim Ousmane (Permanent - Info)</option>
                          <option value="Mme. Amina Souley">Mme. Amina Souley (Vacataire - Gestion)</option>
                          <option value="M. Moussa Mahamadou">M. Moussa Mahamadou (Permanent - Droit)</option>
                        </select>
                      </div>

                      <div>
                        <label htmlFor="attr-classe-select" className="block text-xs font-semibold text-slate-700 mb-1">
                          Classe Attribuée *
                        </label>
                        <select id="attr-classe-select" className="w-full px-3 py-2 bg-white border border-slate-200 rounded-xl text-xs font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600 cursor-pointer">
                          <option value="">Chargement des classes...</option>
                        </select>
                      </div>

                      <div>
                        <label htmlFor="attr-matiere-select" className="block text-xs font-semibold text-slate-700 mb-1">
                          Matière / UV à Enseigner *
                        </label>
                        <select id="attr-matiere-select" className="w-full px-3 py-2 bg-white border border-slate-200 rounded-xl text-xs font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600 cursor-pointer">
                          <option value="Algorithmique & C++">Algorithmique & C++</option>
                          <option value="Mathématiques Appliquées">Mathématiques Appliquées</option>
                          <option value="Comptabilité Générale">Comptabilité Générale</option>
                          <option value="Droit Commercial">Droit Commercial</option>
                        </select>
                      </div>

                      <div>
                        <label htmlFor="attr-heures-hebdo" className="block text-xs font-semibold text-slate-700 mb-1">
                          Heures Hebdomadaires *
                        </label>
                        <input
                          type="number"
                          id="attr-heures-hebdo"
                          min="1"
                          max="20"
                          defaultValue="4"
                          placeholder="ex: 4 heures/semaine"
                          className="w-full px-3 py-2 bg-white border border-slate-200 rounded-xl text-xs font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600"
                          required
                        />
                      </div>

                      <div id="attr-status-msg" className="empty:hidden text-xs font-medium p-2.5 rounded-xl border"></div>

                      <button
                        type="button"
                        id="btn-add-attribution"
                        className="w-full bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 text-white font-bold text-xs py-2.5 px-4 rounded-xl shadow-xs transition-all flex items-center justify-center gap-2 cursor-pointer"
                      >
                        <CheckSquare className="w-4 h-4" />
                        <span>Valider l'Attribution</span>
                      </button>
                    </form>
                  </div>

                  {/* Table des attributions actives */}
                  <div className="lg:col-span-7 space-y-4">
                    <div className="flex items-center justify-between border-b border-slate-200 pb-2">
                      <h4 className="font-bold text-slate-900 text-sm flex items-center gap-2">
                        <List className="w-4 h-4 text-emerald-600" />
                        Tableau des Attributions Actives
                      </h4>
                      <span id="attributions-count-badge" className="text-xs font-bold bg-emerald-50 text-emerald-700 px-2.5 py-0.5 rounded-full border border-emerald-200">
                        0 attribution(s)
                      </span>
                    </div>

                    <div className="overflow-x-auto border border-slate-200/80 rounded-xl bg-white shadow-2xs">
                      <table className="w-full text-left border-collapse">
                        <thead>
                          <tr className="bg-slate-50 border-b border-slate-200 text-[11px] font-bold text-slate-600 uppercase tracking-wider">
                            <th className="py-2.5 px-3">Enseignant</th>
                            <th className="py-2.5 px-3">Classe</th>
                            <th className="py-2.5 px-3">Matière</th>
                            <th className="py-2.5 px-3 text-center">Vol. Hebdo</th>
                            <th className="py-2.5 px-3 text-right">Actions</th>
                          </tr>
                        </thead>
                        <tbody id="attributions-table-body" className="divide-y divide-slate-100 text-xs text-slate-800">
                          {/* Inséré dynamiquement */}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              </details>
            </div>
          </div>

          {/* SECTION ESPACE ENSEIGNANT */}
          {/* SECTION ESPACE ENSEIGNANT */}
          <div id="section-espace-enseignant" className="space-y-6 hidden">
            <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-xs space-y-6">
              <div className="border-b border-slate-100 pb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-purple-50 text-purple-600 rounded-xl">
                    <GraduationCap className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900 text-lg">Espace Enseignant — Mon Portail Personnel</h3>
                    <p className="text-xs text-slate-500">Consultez votre emploi du temps, gérez vos classes & notes, et saisissez votre cahier de texte</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span id="enseignant-name-badge" className="text-xs font-bold bg-purple-50 text-purple-700 px-3 py-1 rounded-full border border-purple-200">
                    Professeur
                  </span>
                </div>
              </div>

              {/* Navigation des Sous-Onglets Enseignant */}
              <div className="flex flex-wrap items-center gap-2 border-b border-slate-200 pb-3">
                <button
                  type="button"
                  id="ens-btn-tab-timetable"
                  className="px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 cursor-pointer bg-[#004080] text-white shadow-xs"
                >
                  <Calendar className="w-4 h-4" />
                  <span>Emploi du Temps & Planning</span>
                </button>

                <button
                  type="button"
                  id="ens-btn-tab-classes-notes"
                  className="px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 cursor-pointer bg-slate-100 text-slate-700 hover:bg-slate-200/80"
                >
                  <GraduationCap className="w-4 h-4 text-indigo-600" />
                  <span>Gestions des classes et notes</span>
                </button>

                <button
                  type="button"
                  id="ens-btn-tab-cahier-texte"
                  className="px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 cursor-pointer bg-slate-100 text-slate-700 hover:bg-slate-200/80"
                >
                  <BookOpen className="w-4 h-4 text-emerald-600" />
                  <span>Cahier de texte</span>
                </button>

                <button
                  type="button"
                  id="ens-btn-tab-remuneration"
                  className="px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 cursor-pointer bg-slate-100 text-slate-700 hover:bg-slate-200/80"
                >
                  <Coins className="w-4 h-4 text-amber-600" />
                  <span>Rémunération</span>
                </button>
              </div>

              {/* KPI Enseignant */}
              <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
                <div className="bg-slate-50/80 border border-slate-200/80 rounded-xl p-4 flex items-center gap-3">
                  <div className="p-2.5 bg-purple-100 text-purple-700 rounded-xl font-bold">
                    <Users className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-[11px] font-medium text-slate-500">Classes Attribuées</div>
                    <div id="ens-my-classes-count" className="text-lg font-bold text-slate-900">0 classe(s)</div>
                  </div>
                </div>

                <div className="bg-slate-50/80 border border-slate-200/80 rounded-xl p-4 flex items-center gap-3">
                  <div className="p-2.5 bg-blue-100 text-blue-700 rounded-xl font-bold">
                    <Calendar className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-[11px] font-medium text-slate-500">Séances au Planning</div>
                    <div id="ens-my-sessions-count" className="text-lg font-bold text-blue-900">0 séance(s)</div>
                  </div>
                </div>

                <div className="bg-slate-50/80 border border-slate-200/80 rounded-xl p-4 flex items-center gap-3">
                  <div className="p-2.5 bg-emerald-100 text-emerald-700 rounded-xl font-bold">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-[11px] font-medium text-slate-500">Volume Horaire Hebdo</div>
                    <div id="ens-my-heures-count" className="text-lg font-bold text-emerald-900">0 h/sem</div>
                  </div>
                </div>

                <div className="bg-slate-50/80 border border-slate-200/80 rounded-xl p-4 flex items-center gap-3">
                  <div className="p-2.5 bg-amber-100 text-amber-700 rounded-xl font-bold">
                    <CheckSquare className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-[11px] font-medium text-slate-500">Statut des Cours</div>
                    <div id="ens-my-status-summary" className="text-xs font-bold text-slate-800">
                      <span className="text-slate-500">0 terminés</span> • <span className="text-[#337AB7]">0 à venir</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* SUBPANEL 1: EMPLOI DU TEMPS */}
              <div id="ens-subpanel-timetable" className="space-y-6">
                {/* SECTION: Mes Classes & Matières Attribuées */}
                <div className="space-y-4">
                  <h4 className="font-bold text-slate-900 text-sm flex items-center gap-2 border-b border-slate-200 pb-2">
                    <CheckSquare className="w-4 h-4 text-purple-600" />
                    Mes Classes & Matières Attribuées
                  </h4>
                  <div className="overflow-x-auto border border-slate-200/80 rounded-xl bg-white shadow-2xs">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="bg-slate-50 border-b border-slate-200 text-[11px] font-bold text-slate-600 uppercase tracking-wider">
                          <th className="py-2.5 px-3">Classe</th>
                          <th className="py-2.5 px-3">Matière</th>
                          <th className="py-2.5 px-3 text-center">Volume Horaire</th>
                        </tr>
                      </thead>
                      <tbody id="ens-my-classes-tbody" className="divide-y divide-slate-100 text-xs text-slate-800">
                        <tr><td colSpan={3} className="text-center py-6 text-slate-400 italic">Aucune classe attribuée.</td></tr>
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* SECTION: Mon Emploi du Temps Hebdomadaire avec Navigation par Date & Archives */}
                <div className="space-y-4 pt-4 border-t border-slate-200">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 border-b border-slate-200 pb-3">
                    <h4 className="font-black text-[#004080] text-base sm:text-lg flex items-center gap-2">
                      <Calendar className="w-5 h-5 text-[#337AB7]" />
                      Mon Emploi du Temps Hebdomadaire & Archives
                    </h4>
                    <span className="text-xs text-slate-500 font-medium italic">
                      Visualisation chronologique, cours passés et séances à venir
                    </span>
                  </div>

                  {/* Barre de Navigation de la Semaine Enseignant */}
                  <div className="bg-blue-50/70 p-3 sm:p-3.5 rounded-2xl border border-blue-200/80 flex flex-col lg:flex-row lg:items-center justify-between gap-3 shadow-2xs">
                    <div className="flex flex-wrap items-center gap-2">
                      {/* Boutons de Navigation Semaine */}
                      <div className="inline-flex items-center rounded-xl bg-white border border-slate-200 shadow-2xs p-1">
                        <button
                          type="button"
                          id="btn-ens-prev-week"
                          className="px-2.5 py-1.5 rounded-lg hover:bg-slate-100 text-slate-700 font-bold text-xs flex items-center gap-1 transition-all cursor-pointer"
                          title="Semaine précédente"
                        >
                          <ChevronLeft className="w-4 h-4 text-slate-600" />
                          <span className="hidden sm:inline">Précédente</span>
                        </button>
                        <button
                          type="button"
                          id="btn-ens-current-week"
                          className="px-2.5 py-1.5 rounded-lg bg-[#337AB7] text-white font-bold text-xs transition-all cursor-pointer shadow-2xs hover:bg-[#286090]"
                          title="Revenir à la semaine en cours"
                        >
                          Aujourd'hui
                        </button>
                        <button
                          type="button"
                          id="btn-ens-next-week"
                          className="px-2.5 py-1.5 rounded-lg hover:bg-slate-100 text-slate-700 font-bold text-xs flex items-center gap-1 transition-all cursor-pointer"
                          title="Semaine suivante"
                        >
                          <span className="hidden sm:inline">Suivante</span>
                          <ChevronRight className="w-4 h-4 text-slate-600" />
                        </button>
                      </div>

                      {/* Sélecteur de Date de la Semaine */}
                      <div className="flex items-center gap-1.5 bg-white px-2.5 py-1.5 rounded-xl border border-slate-200 shadow-2xs">
                        <Calendar className="w-4 h-4 text-[#337AB7] shrink-0" />
                        <span className="text-xs font-bold text-slate-700 shrink-0">Changer Semaine :</span>
                        <input
                          type="date"
                          id="filter-ens-timetable-week-date"
                          className="bg-transparent border-0 text-xs font-bold text-slate-800 focus:outline-none cursor-pointer"
                        />
                      </div>

                      {/* Filtre Mode (Semaine courante vs Archives) */}
                      <div className="flex items-center gap-1.5 bg-white px-2.5 py-1.5 rounded-xl border border-slate-200 shadow-2xs">
                        <label htmlFor="filter-ens-timetable-week-mode" className="text-xs font-bold text-slate-700 shrink-0">Mode :</label>
                        <select
                          id="filter-ens-timetable-week-mode"
                          className="bg-transparent border-0 text-xs font-extrabold text-[#004080] focus:outline-none cursor-pointer"
                        >
                          <option value="selected_week">Semaine sélectionnée</option>
                          <option value="all_weeks">Toutes les semaines (Archives)</option>
                        </select>
                      </div>
                    </div>

                    {/* Range Text Badge */}
                    <div className="flex items-center gap-2 self-stretch lg:self-auto justify-between lg:justify-end">
                      <div className="w-full lg:w-auto px-3 py-1.5 bg-white rounded-xl border border-blue-200 text-[#004080] font-black text-xs sm:text-sm flex items-center justify-between lg:justify-start gap-2 shadow-2xs">
                        <span className="flex items-center gap-1.5">
                          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                          <span id="ens-timetable-week-range-text">Semaine en cours...</span>
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Vue 1: Grille des Cadres Rectangles par Jour de la semaine Enseignant */}
                  <div className="w-full space-y-2">
                    <div className="flex items-center justify-between">
                      <h5 className="font-bold text-slate-800 text-xs uppercase tracking-wider flex items-center gap-1.5">
                        <span className="w-2 h-2 rounded-full bg-[#FF6600]"></span>
                        Vue Planning en Cadres Quotidiens (Classé par horaire & Statut)
                      </h5>
                    </div>
                    <div id="ens-timetable-days-grid" className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 2xl:grid-cols-7 gap-2.5 sm:gap-3 w-full">
                      {/* Généré dynamiquement */}
                    </div>
                  </div>

                  {/* Vue 2: Tableau récapitulatif détaillé avec Statuts */}
                  <div className="space-y-2 pt-2">
                    <h5 className="font-bold text-slate-800 text-xs uppercase tracking-wider">Liste Détaillée des Séances</h5>
                    <div className="overflow-x-auto border border-slate-200/80 rounded-xl bg-white shadow-2xs">
                      <table className="w-full text-left border-collapse">
                        <thead>
                          <tr className="bg-slate-50 border-b border-slate-200 text-[11px] font-bold text-slate-600 uppercase tracking-wider">
                            <th className="py-2.5 px-3">Jour & Date</th>
                            <th className="py-2.5 px-3">Créneau</th>
                            <th className="py-2.5 px-3">Statut</th>
                            <th className="py-2.5 px-3">Classe</th>
                            <th className="py-2.5 px-3">Matière</th>
                            <th className="py-2.5 px-3">Salle</th>
                          </tr>
                        </thead>
                        <tbody id="ens-my-timetable-tbody" className="divide-y divide-slate-100 text-xs text-slate-800">
                          <tr><td colSpan={6} className="text-center py-6 text-slate-400 italic">Aucun cours planifié.</td></tr>
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              </div>

              {/* SUBPANEL 2: GESTION DES CLASSES & NOTES */}
              <div id="ens-subpanel-classes-notes" className="space-y-6 hidden">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-200 pb-3">
                  <div>
                    <h4 className="font-bold text-slate-900 text-base flex items-center gap-2">
                      <GraduationCap className="w-5 h-5 text-indigo-600" />
                      Gestions des classes et notes
                    </h4>
                    <p className="text-xs text-slate-500">Cliquez sur une classe pour afficher la liste des élèves et saisir les notes avec appréciation</p>
                  </div>
                </div>

                {/* Grid des cartes de classes attribuées */}
                <div id="ens-classes-cards-grid" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {/* Généré dynamiquement */}
                </div>

                {/* Panneau Élèves de la classe sélectionnée */}
                <div id="ens-class-students-panel" className="space-y-4 hidden border border-indigo-100 bg-indigo-50/20 p-4 sm:p-5 rounded-2xl shadow-2xs">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-indigo-100 pb-3">
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        id="btn-ens-close-students-panel"
                        className="px-3 py-1.5 bg-white border border-slate-200 rounded-xl text-xs font-bold text-slate-700 hover:bg-slate-100 flex items-center gap-1 cursor-pointer shadow-2xs"
                      >
                        <ChevronLeft className="w-4 h-4" />
                        <span>Retour aux classes</span>
                      </button>
                      <div>
                        <h5 id="ens-selected-class-title" className="font-black text-[#004080] text-sm sm:text-base">
                          Classe: ...
                        </h5>
                        <p id="ens-selected-class-subject" className="text-xs text-slate-500 font-medium">
                          Matières enseignées: ...
                        </p>
                      </div>
                    </div>

                    <div className="w-full sm:w-64">
                      <input
                        type="text"
                        id="ens-students-search-input"
                        placeholder="🔍 Rechercher un élève..."
                        className="w-full px-3 py-1.5 bg-white border border-slate-200 rounded-xl text-xs font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      />
                    </div>
                  </div>

                  {/* Tableau des Élèves */}
                  <div className="overflow-x-auto border border-slate-200 rounded-xl bg-white shadow-2xs">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="bg-slate-50 border-b border-slate-200 text-[11px] font-bold text-slate-600 uppercase tracking-wider">
                          <th className="py-2.5 px-3">Élève (Nom & Prénom)</th>
                          <th className="py-2.5 px-3">Matricule</th>
                          <th className="py-2.5 px-3 text-center">Dernières Notes Saisies</th>
                          <th className="py-2.5 px-3 text-center">Action</th>
                        </tr>
                      </thead>
                      <tbody id="ens-class-students-tbody" className="divide-y divide-slate-100 text-xs text-slate-800">
                        <tr><td colSpan={4} className="text-center py-6 text-slate-400 italic">Sélectionnez une classe ci-dessus.</td></tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>

              {/* SUBPANEL 3: CAHIER DE TEXTE */}
              <div id="ens-subpanel-cahier-texte" className="space-y-6 hidden">
                <div className="bg-emerald-50/50 border border-emerald-200/80 rounded-2xl p-5 space-y-4">
                  <div className="flex items-center justify-between border-b border-emerald-200/60 pb-3">
                    <div>
                      <h4 className="font-extrabold text-[#004080] text-base flex items-center gap-2">
                        <BookOpen className="w-5 h-5 text-emerald-600" />
                        Saisie du Cahier de Texte Électronique
                      </h4>
                      <p className="text-xs text-slate-600">Remplissez le déroulement de votre séance. La matière et son volume horaire prédéfini sont chargés automatiquement.</p>
                    </div>
                    <span className="text-xs font-bold px-3 py-1 bg-emerald-100 text-emerald-800 rounded-full border border-emerald-300">
                      Cahier de Texte
                    </span>
                  </div>

                  <form id="ens-cahier-form" className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                      {/* Date */}
                      <div>
                        <label htmlFor="ens-cahier-date" className="block text-xs font-bold text-slate-700 mb-1">
                          Date de la séance <span className="text-rose-500">*</span>
                        </label>
                        <input
                          type="date"
                          id="ens-cahier-date"
                          required
                          className="w-full px-3 py-2 bg-white border border-slate-300 rounded-xl text-xs font-bold text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                        />
                      </div>

                      {/* Classe */}
                      <div>
                        <label htmlFor="ens-cahier-classe" className="block text-xs font-bold text-slate-700 mb-1">
                          Classe <span className="text-rose-500">*</span>
                        </label>
                        <select
                          id="ens-cahier-classe"
                          required
                          className="w-full px-3 py-2 bg-white border border-slate-300 rounded-xl text-xs font-bold text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                        >
                          <option value="">-- Choisir une classe --</option>
                        </select>
                      </div>

                      {/* Matière */}
                      <div>
                        <label htmlFor="ens-cahier-matiere" className="block text-xs font-bold text-slate-700 mb-1">
                          Matière enseignée <span className="text-rose-500">*</span>
                        </label>
                        <select
                          id="ens-cahier-matiere"
                          required
                          className="w-full px-3 py-2 bg-white border border-slate-300 rounded-xl text-xs font-bold text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                        >
                          <option value="">-- Sélectionner matière --</option>
                        </select>
                      </div>

                      {/* Volume Horaire Prédéfini */}
                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1">
                          Volume Horaire Prédéfini
                        </label>
                        <div id="ens-cahier-volume-display" className="w-full px-3 py-2 bg-white border border-emerald-300 rounded-xl text-xs font-extrabold text-emerald-800 flex items-center justify-between shadow-2xs">
                          <span>Non spécifié</span>
                          <Clock className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      {/* Horaire */}
                      <div>
                        <label htmlFor="ens-cahier-horaire" className="block text-xs font-bold text-slate-700 mb-1">
                          Horaire / Créneau
                        </label>
                        <input
                          type="text"
                          id="ens-cahier-horaire"
                          placeholder="ex: 08h00 - 10h00"
                          className="w-full px-3 py-2 bg-white border border-slate-300 rounded-xl text-xs font-bold text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                        />
                      </div>

                      {/* Titre du Chapitre */}
                      <div className="sm:col-span-2">
                        <label htmlFor="ens-cahier-titre" className="block text-xs font-bold text-slate-700 mb-1">
                          Titre du Chapitre / Leçon <span className="text-rose-500">*</span>
                        </label>
                        <input
                          type="text"
                          id="ens-cahier-titre"
                          required
                          placeholder="ex: Chapitre 4 : Fonctions trigonométriques"
                          className="w-full px-3 py-2 bg-white border border-slate-300 rounded-xl text-xs font-bold text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                        />
                      </div>
                    </div>

                    {/* Contenu */}
                    <div>
                      <label htmlFor="ens-cahier-contenu" className="block text-xs font-bold text-slate-700 mb-1">
                        Contenu du cours & Activités réalisées <span className="text-rose-500">*</span>
                      </label>
                      <textarea
                        id="ens-cahier-contenu"
                        rows={3}
                        required
                        placeholder="Détail des notions abordées, résumés théoriques, exercices pratiques effectués..."
                        className="w-full px-3 py-2 bg-white border border-slate-300 rounded-xl text-xs font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                      ></textarea>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      {/* Devoirs */}
                      <div className="sm:col-span-2">
                        <label htmlFor="ens-cahier-devoirs" className="block text-xs font-bold text-slate-700 mb-1">
                          Devoir / Travail à faire pour la prochaine séance
                        </label>
                        <textarea
                          id="ens-cahier-devoirs"
                          rows={2}
                          placeholder="ex: Exercices 12 et 14 page 85, relecture du cours..."
                          className="w-full px-3 py-2 bg-white border border-slate-300 rounded-xl text-xs font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                        ></textarea>
                      </div>

                      {/* Date remise */}
                      <div>
                        <label htmlFor="ens-cahier-date-remise" className="block text-xs font-bold text-slate-700 mb-1">
                          Date de remise du devoir
                        </label>
                        <input
                          type="date"
                          id="ens-cahier-date-remise"
                          className="w-full px-3 py-2 bg-white border border-slate-300 rounded-xl text-xs font-bold text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                        />
                      </div>
                    </div>

                    <div className="flex justify-end pt-2">
                      <button
                        type="submit"
                        className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs rounded-xl shadow-xs transition-all cursor-pointer flex items-center gap-2"
                      >
                        <CheckSquare className="w-4 h-4" />
                        <span>Valider & Enregistrer dans le Cahier de Texte</span>
                      </button>
                    </div>
                  </form>
                </div>

                {/* Historique Cahier de Texte */}
                <div className="space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-200 pb-3">
                    <h4 className="font-extrabold text-slate-900 text-sm flex items-center gap-2">
                      <BookOpen className="w-4 h-4 text-emerald-600" />
                      Historique du Cahier de Texte
                    </h4>
                    <span id="ens-cahier-count-badge" className="text-xs font-bold px-2.5 py-1 bg-slate-100 text-slate-700 rounded-full">
                      0 séance(s) enregistrée(s)
                    </span>
                  </div>

                  <div id="ens-cahier-history-container" className="space-y-3">
                    {/* Généré dynamiquement */}
                  </div>
                </div>
              </div>

              {/* SUBPANEL 4: RÉMUNÉRATION & SALAIRES */}
              <div id="ens-subpanel-remuneration" className="space-y-6 hidden">
                <div className="bg-gradient-to-r from-amber-500/10 via-amber-500/5 to-slate-50 border border-amber-200/80 rounded-2xl p-5 space-y-4">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-amber-200/60 pb-3">
                    <div>
                      <h4 className="font-extrabold text-[#004080] text-base flex items-center gap-2">
                        <Coins className="w-5 h-5 text-amber-600" />
                        Décompte des Heures Effectuées & Rémunération
                      </h4>
                      <p className="text-xs text-slate-600">
                        Votre salaire est calculé automatiquement sur la base des heures de cours dûment renseignées dans le cahier de texte et de votre taux horaire prédéfini.
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        id="btn-ens-print-remun"
                        className="px-3.5 py-2 bg-[#004080] hover:bg-[#002B57] text-white font-bold text-xs rounded-xl shadow-xs transition-all cursor-pointer flex items-center gap-2"
                      >
                        <Printer className="w-4 h-4 text-amber-400" />
                        <span>Imprimer Décompte & Fiche</span>
                      </button>
                    </div>
                  </div>

                  {/* Cartes Métriques Rémunération */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    {/* Taux horaire */}
                    <div className="bg-white border border-amber-200/80 rounded-2xl p-4 shadow-2xs">
                      <div className="text-[11px] font-bold uppercase tracking-wider text-amber-700 flex items-center gap-1.5 mb-1">
                        <Clock className="w-3.5 h-3.5 text-amber-600" />
                        <span>Taux Horaire Prédéfini</span>
                      </div>
                      <div id="ens-remun-rate-display" className="text-xl font-black text-slate-900">
                        5 000 FCFA <span className="text-xs font-semibold text-slate-500">/ heure</span>
                      </div>
                      <div className="text-[10px] text-slate-500 font-medium mt-1 italic">
                        Fixé lors de la gestion des enseignants
                      </div>
                    </div>

                    {/* Heures effectuées */}
                    <div className="bg-white border border-blue-200/80 rounded-2xl p-4 shadow-2xs">
                      <div className="text-[11px] font-bold uppercase tracking-wider text-blue-700 flex items-center gap-1.5 mb-1">
                        <CheckSquare className="w-3.5 h-3.5 text-blue-600" />
                        <span>Heures Saisies (Cahier)</span>
                      </div>
                      <div id="ens-remun-hours-display" className="text-xl font-black text-blue-900">
                        0.0 <span className="text-xs font-semibold text-blue-600">heures</span>
                      </div>
                      <div id="ens-remun-sessions-count" className="text-[10px] text-slate-500 font-medium mt-1">
                        0 séance(s) remplie(s)
                      </div>
                    </div>

                    {/* Rémunération Totale */}
                    <div className="bg-white border border-emerald-300 rounded-2xl p-4 shadow-2xs bg-emerald-50/30">
                      <div className="text-[11px] font-bold uppercase tracking-wider text-emerald-800 flex items-center gap-1.5 mb-1">
                        <Coins className="w-3.5 h-3.5 text-emerald-600" />
                        <span>Salaire / Rémunération Totale</span>
                      </div>
                      <div id="ens-remun-total-display" className="text-2xl font-black text-emerald-700">
                        0 FCFA
                      </div>
                      <div className="text-[10px] text-emerald-800 font-extrabold mt-1">
                        Calcul : Heures Cahier × Taux Horaire
                      </div>
                    </div>

                    {/* Statut Enseignant */}
                    <div className="bg-white border border-slate-200/80 rounded-2xl p-4 shadow-2xs">
                      <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1.5 mb-1">
                        <UserCheck className="w-3.5 h-3.5 text-slate-600" />
                        <span>Statut Enseignant</span>
                      </div>
                      <div id="ens-remun-prof-status" className="text-xs font-extrabold text-slate-800 truncate">
                        Permanent
                      </div>
                      <div id="ens-remun-prof-name" className="text-[11px] text-slate-500 truncate mt-1">
                        --
                      </div>
                    </div>
                  </div>
                </div>

                {/* Filtres & Tableau des séances rémunérées */}
                <div className="bg-white border border-slate-200/80 rounded-2xl p-5 shadow-2xs space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-3">
                    <div className="flex items-center gap-2">
                      <Filter className="w-4 h-4 text-amber-600" />
                      <h4 className="font-extrabold text-slate-900 text-sm">Filtres du Décompte Salarial</h4>
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                      <select
                        id="ens-remun-month-filter"
                        className="px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-800 focus:outline-none focus:ring-2 focus:ring-amber-500"
                      >
                        <option value="ALL">Tous les mois de l'année</option>
                        <option value="0">Janvier</option>
                        <option value="1">Février</option>
                        <option value="2">Mars</option>
                        <option value="3">Avril</option>
                        <option value="4">Mai</option>
                        <option value="5">Juin</option>
                        <option value="6">Juillet</option>
                        <option value="7">Août</option>
                        <option value="8">Septembre</option>
                        <option value="9">Octobre</option>
                        <option value="10">Novembre</option>
                        <option value="11">Décembre</option>
                      </select>

                      <select
                        id="ens-remun-classe-filter"
                        className="px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-800 focus:outline-none focus:ring-2 focus:ring-amber-500"
                      >
                        <option value="ALL">Toutes les classes</option>
                      </select>
                    </div>
                  </div>

                  {/* Ventilation par Classe & Matière */}
                  <div className="space-y-3">
                    <h5 className="text-xs font-bold uppercase tracking-wider text-slate-600">Récapitulatif par Classe & Matière</h5>
                    <div id="ens-remun-summary-grid" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                      {/* Inséré dynamiquement */}
                    </div>
                  </div>

                  {/* Détail exhaustif des séances du Cahier de Texte */}
                  <div className="space-y-3 pt-2">
                    <h5 className="text-xs font-bold uppercase tracking-wider text-slate-600 flex items-center justify-between">
                      <span>Détail des séances validées dans le Cahier de Texte</span>
                      <span id="ens-remun-details-count" className="text-[11px] font-bold text-amber-700 bg-amber-50 px-2.5 py-0.5 rounded-full border border-amber-200">
                        0 séance(s)
                      </span>
                    </h5>

                    <div className="overflow-x-auto border border-slate-200 rounded-2xl bg-white">
                      <table className="w-full text-left border-collapse">
                        <thead>
                          <tr className="bg-slate-50 border-b border-slate-200 text-[11px] font-extrabold text-slate-600 uppercase tracking-wider">
                            <th className="py-2.5 px-3">Date</th>
                            <th className="py-2.5 px-3">Classe</th>
                            <th className="py-2.5 px-3">Matière</th>
                            <th className="py-2.5 px-3">Titre de la leçon</th>
                            <th className="py-2.5 px-3 text-center">Durée (h)</th>
                            <th className="py-2.5 px-3 text-right">Taux Horaire</th>
                            <th className="py-2.5 px-3 text-right">Montant FCFA</th>
                          </tr>
                        </thead>
                        <tbody id="ens-remun-tbody" className="divide-y divide-slate-100 text-xs text-slate-800 font-medium">
                          <tr><td colSpan={7} className="text-center py-6 text-slate-400 italic">Aucune séance saisie pour l'instant dans le cahier de texte.</td></tr>
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Modal Modalité Ajouter Note pour Enseignant */}
          <div id="ens-add-note-modal" className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs z-50 flex items-center justify-center p-4 hidden">
            <div className="bg-white rounded-2xl border border-slate-200 shadow-2xl w-full max-w-lg overflow-hidden">
              <div className="bg-[#004080] px-5 py-4 text-white flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <GraduationCap className="w-5 h-5 text-amber-400" />
                  <h4 className="font-extrabold text-sm sm:text-base">Saisie d'une Note d'Évaluation</h4>
                </div>
                <button type="button" id="btn-close-ens-note-modal" className="p-1 hover:bg-white/10 rounded-lg transition-colors cursor-pointer text-white font-bold">
                  ✕
                </button>
              </div>

              <form id="ens-add-note-form" className="p-5 space-y-4">
                <input type="hidden" id="ens-modal-student-id" />
                <input type="hidden" id="ens-modal-class-nom" />

                <div className="bg-slate-50 border border-slate-200 rounded-xl p-3 space-y-1">
                  <div className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Élève concerné</div>
                  <div id="ens-modal-student-name" className="font-extrabold text-slate-900 text-sm">Nom de l'élève</div>
                  <div className="flex items-center justify-between text-xs text-slate-600 pt-1">
                    <span id="ens-modal-student-matricule">Matricule: ...</span>
                    <span id="ens-modal-student-classe" className="font-bold text-[#337AB7]">Classe: ...</span>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Matière <span className="text-rose-500">*</span></label>
                    <select id="ens-note-matiere" required className="w-full px-3 py-2 bg-white border border-slate-300 rounded-xl text-xs font-bold text-slate-800 focus:ring-2 focus:ring-indigo-500">
                      {/* Options dynamiques */}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Période / Trimestre <span className="text-rose-500">*</span></label>
                    <select id="ens-note-periode" required className="w-full px-3 py-2 bg-white border border-slate-300 rounded-xl text-xs font-bold text-slate-800 focus:ring-2 focus:ring-indigo-500">
                      <option value="Trimestre 1">Trimestre 1</option>
                      <option value="Trimestre 2">Trimestre 2</option>
                      <option value="Trimestre 3">Trimestre 3</option>
                      <option value="Semestre 1">Semestre 1</option>
                      <option value="Semestre 2">Semestre 2</option>
                      <option value="Examen Final">Examen Final</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Type d'Éval <span className="text-rose-500">*</span></label>
                    <select id="ens-note-type" required className="w-full px-3 py-2 bg-white border border-slate-300 rounded-xl text-xs font-bold text-slate-800 focus:ring-2 focus:ring-indigo-500">
                      <option value="Devoir de classe">Devoir de classe</option>
                      <option value="Contrôle continu">Contrôle continu</option>
                      <option value="Interrogation">Interrogation</option>
                      <option value="Examen partiel">Examen partiel</option>
                      <option value="Travaux Pratiques">TP</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Note (/20) <span className="text-rose-500">*</span></label>
                    <input type="number" id="ens-note-val" min="0" max="20" step="0.25" required placeholder="ex: 15.5" className="w-full px-3 py-2 bg-white border border-slate-300 rounded-xl text-xs font-extrabold text-slate-900 focus:ring-2 focus:ring-indigo-500" />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Coefficient</label>
                    <input type="number" id="ens-note-coeff" min="1" max="10" defaultValue="1" step="1" className="w-full px-3 py-2 bg-white border border-slate-300 rounded-xl text-xs font-bold text-slate-800 focus:ring-2 focus:ring-indigo-500" />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Appréciation / Observation</label>
                  <input type="text" id="ens-note-appreciation" placeholder="ex: Bon travail, notion assimilée..." className="w-full px-3 py-2 bg-white border border-slate-300 rounded-xl text-xs font-medium text-slate-800 focus:ring-2 focus:ring-indigo-500" />
                </div>

                <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-200">
                  <button type="button" id="btn-cancel-ens-note-modal" className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs rounded-xl cursor-pointer">
                    Annuler
                  </button>
                  <button type="submit" className="px-5 py-2 bg-[#004080] hover:bg-[#003366] text-white font-extrabold text-xs rounded-xl shadow-xs cursor-pointer flex items-center gap-1.5">
                    <span>💾 Valider & Enregistrer la Note</span>
                  </button>
                </div>
              </form>
            </div>
          </div>

          {/* SECTION DPE 4: GESTION DU CORPS ENSEIGNANT */}
          <div id="section-enseignants" className="space-y-6 hidden">
            <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-xs space-y-6">
              <div className="border-b border-slate-100 pb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-purple-50 text-purple-600 rounded-xl">
                    <UserCheck className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900 text-lg">Gestion du Corps Enseignant</h3>
                    <p className="text-xs text-slate-500">Espace DPE — Répertoire des professeurs permanents & vacataires et suivi de leur statut</p>
                  </div>
                </div>
              </div>

              {/* KPI Enseignants */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="bg-slate-50/80 border border-slate-200/80 rounded-xl p-4 flex items-center gap-3">
                  <div className="p-2.5 bg-purple-100 text-purple-700 rounded-xl font-bold">
                    <Users className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-[11px] font-medium text-slate-500">Total Enseignants</div>
                    <div id="kpi-enseignants-total" className="text-lg font-bold text-slate-900">0 prof(s)</div>
                  </div>
                </div>

                <div className="bg-slate-50/80 border border-slate-200/80 rounded-xl p-4 flex items-center gap-3">
                  <div className="p-2.5 bg-emerald-100 text-emerald-700 rounded-xl font-bold">
                    <GraduationCap className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-[11px] font-medium text-slate-500">Permanents</div>
                    <div id="kpi-enseignants-permanents" className="text-lg font-bold text-emerald-800">0 prof(s)</div>
                  </div>
                </div>

                <div className="bg-slate-50/80 border border-slate-200/80 rounded-xl p-4 flex items-center gap-3">
                  <div className="p-2.5 bg-amber-100 text-amber-700 rounded-xl font-bold">
                    <UserCheck className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-[11px] font-medium text-slate-500">Vacataires</div>
                    <div id="kpi-enseignants-vacataires" className="text-lg font-bold text-amber-800">0 prof(s)</div>
                  </div>
                </div>

                <div className="bg-slate-50/80 border border-slate-200/80 rounded-xl p-4 flex items-center gap-3">
                  <div className="p-2.5 bg-blue-100 text-blue-700 rounded-xl font-bold">
                    <FileText className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-[11px] font-medium text-slate-500">Volume Horaire Hebdo</div>
                    <div id="kpi-enseignants-heures" className="text-lg font-bold text-blue-900">0h / sem</div>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                {/* Formulaire d'enregistrement d'enseignant */}
                <div className="lg:col-span-5 bg-slate-50/80 p-5 rounded-2xl border border-slate-200/80 space-y-4">
                  <h4 className="font-bold text-slate-900 text-sm flex items-center gap-2 border-b border-slate-200 pb-2">
                    <Plus className="w-4 h-4 text-purple-600" />
                    Enregistrer un Enseignant
                  </h4>

                  <form id="add-enseignant-form" onSubmit={(e) => e.preventDefault()} className="space-y-3.5">
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label htmlFor="ens-identifiant" className="block text-xs font-semibold text-slate-700 mb-1">
                          Identifiant / Matricule *
                        </label>
                        <input
                          type="text"
                          id="ens-identifiant"
                          placeholder="ex: ENS-2026-01"
                          className="w-full px-3 py-2 bg-white border border-slate-200 rounded-xl text-xs font-mono font-bold text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-purple-500/20 focus:border-purple-600"
                          required
                        />
                      </div>

                      <div>
                        <label htmlFor="ens-matiere" className="block text-xs font-semibold text-slate-700 mb-1">
                          Matière Enseignée *
                        </label>
                        <input
                          type="text"
                          id="ens-matiere"
                          placeholder="ex: Mathématiques"
                          className="w-full px-3 py-2 bg-white border border-slate-200 rounded-xl text-xs font-semibold text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-purple-500/20 focus:border-purple-600"
                          required
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="ens-nom-prenom" className="block text-xs font-semibold text-slate-700 mb-1">
                        Nom & Prénom *
                      </label>
                      <input
                        type="text"
                        id="ens-nom-prenom"
                        placeholder="ex: Dr. Ibrahim Ousmane"
                        className="w-full px-3 py-2 bg-white border border-slate-200 rounded-xl text-xs font-semibold text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-purple-500/20 focus:border-purple-600"
                        required
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label htmlFor="ens-specialite" className="block text-xs font-semibold text-slate-700 mb-1">
                          Discipline / Spécialité *
                        </label>
                        <input
                          type="text"
                          id="ens-specialite"
                          placeholder="ex: Informatique"
                          className="w-full px-3 py-2 bg-white border border-slate-200 rounded-xl text-xs font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-purple-500/20 focus:border-purple-600"
                          required
                        />
                      </div>

                      <div>
                        <label htmlFor="ens-statut" className="block text-xs font-semibold text-slate-700 mb-1">
                          Statut *
                        </label>
                        <select id="ens-statut" className="w-full px-3 py-2 bg-white border border-slate-200 rounded-xl text-xs font-semibold text-slate-900 focus:outline-none cursor-pointer">
                          <option value="Permanent">Permanent</option>
                          <option value="Vacataire">Vacataire</option>
                          <option value="Intervenant">Intervenant Extérieur</option>
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label htmlFor="ens-telephone" className="block text-xs font-semibold text-slate-700 mb-1">
                          Téléphone *
                        </label>
                        <input
                          type="tel"
                          id="ens-telephone"
                          placeholder="+227 90 00 00 00"
                          className="w-full px-3 py-2 bg-white border border-slate-200 rounded-xl text-xs font-medium text-slate-900 focus:outline-none"
                        />
                      </div>

                      <div>
                        <label htmlFor="ens-email" className="block text-xs font-semibold text-slate-700 mb-1">
                          Email Officiel
                        </label>
                        <input
                          type="email"
                          id="ens-email"
                          placeholder="prof@assifa.ne"
                          className="w-full px-3 py-2 bg-white border border-slate-200 rounded-xl text-xs font-medium text-slate-900 focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="ens-taux-horaire" className="block text-xs font-semibold text-slate-700 mb-1">
                        Taux Horaire Vacations (FCFA/h)
                      </label>
                      <input
                        type="number"
                        id="ens-taux-horaire"
                        min="0"
                        placeholder="ex: 5000"
                        defaultValue="5000"
                        className="w-full px-3 py-2 bg-white border border-slate-200 rounded-xl text-xs font-bold text-slate-900 focus:outline-none"
                      />
                    </div>

                    <div id="ens-status-msg" className="empty:hidden text-xs font-medium p-2.5 rounded-xl border"></div>

                    <button
                      type="button"
                      id="btn-add-enseignant"
                      className="w-full bg-purple-600 hover:bg-purple-700 active:bg-purple-800 text-white font-bold text-xs py-2.5 px-4 rounded-xl shadow-xs transition-all flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <UserPlus className="w-4 h-4" />
                      <span>Enregistrer l'Enseignant</span>
                    </button>
                  </form>
                </div>

                {/* Table de répertoire des enseignants */}
                <div className="lg:col-span-7 space-y-4">
                  <div className="flex items-center justify-between border-b border-slate-200 pb-2">
                    <h4 className="font-bold text-slate-900 text-sm flex items-center gap-2">
                      <List className="w-4 h-4 text-purple-600" />
                      Répertoire des Enseignants Actifs
                    </h4>
                  </div>

                  <div className="overflow-x-auto border border-slate-200/80 rounded-xl bg-white shadow-2xs">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="bg-slate-50 border-b border-slate-200 text-[11px] font-bold text-slate-600 uppercase tracking-wider">
                          <th className="py-2.5 px-3">Enseignant</th>
                          <th className="py-2.5 px-3">Spécialité</th>
                          <th className="py-2.5 px-3">Statut</th>
                          <th className="py-2.5 px-3 text-center">Contact</th>
                          <th className="py-2.5 px-3 text-right">Actions</th>
                        </tr>
                      </thead>
                      <tbody id="enseignants-table-body" className="divide-y divide-slate-100 text-xs text-slate-800">
                        {/* Inséré dynamiquement */}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* SECTION DPE 5: CAHIER DE TEXTE (MODE CONSULTATION DPE) */}
          <div id="section-cahier-dpe" className="space-y-6 hidden">
            <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-xs space-y-6">
              {/* En-tête */}
              <div className="border-b border-slate-100 pb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 bg-emerald-50 text-emerald-700 rounded-2xl border border-emerald-100">
                    <BookOpen className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="text-lg font-black text-slate-900">
                        Cahier de Texte des Enseignants
                      </h3>
                      <span className="px-2.5 py-0.5 bg-emerald-100 text-emerald-800 text-[11px] font-extrabold rounded-full border border-emerald-200">
                        👁️ Mode Consultation DPE
                      </span>
                    </div>
                    <p className="text-xs text-slate-500 font-medium mt-0.5">
                      Consultation et suivi en temps réel de toutes les fiches de leçons, contenus et devoirs saisis par les enseignants de l'annexe.
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <span id="dpe-cahier-total-badge" className="px-3 py-1.5 bg-slate-100 text-slate-700 font-extrabold text-xs rounded-xl border border-slate-200">
                    0 séance(s) au total
                  </span>
                </div>
              </div>

              {/* Cartes KPI Synthèse */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="bg-slate-50/80 border border-slate-200/80 rounded-xl p-4 flex items-center gap-3">
                  <div className="p-2.5 bg-blue-100 text-blue-700 rounded-xl font-bold">
                    <BookOpen className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-[11px] font-medium text-slate-500">Séances Remplies</div>
                    <div id="dpe-cahier-stat-sessions" className="text-lg font-extrabold text-slate-900">0</div>
                  </div>
                </div>

                <div className="bg-slate-50/80 border border-slate-200/80 rounded-xl p-4 flex items-center gap-3">
                  <div className="p-2.5 bg-emerald-100 text-emerald-700 rounded-xl font-bold">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-[11px] font-medium text-slate-500">Volume Horaire Effectué</div>
                    <div id="dpe-cahier-stat-hours" className="text-lg font-extrabold text-emerald-700">0h</div>
                  </div>
                </div>

                <div className="bg-slate-50/80 border border-slate-200/80 rounded-xl p-4 flex items-center gap-3">
                  <div className="p-2.5 bg-purple-100 text-purple-700 rounded-xl font-bold">
                    <Users className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-[11px] font-medium text-slate-500">Enseignants Contributeurs</div>
                    <div id="dpe-cahier-stat-teachers" className="text-lg font-extrabold text-purple-700">0</div>
                  </div>
                </div>

                <div className="bg-slate-50/80 border border-slate-200/80 rounded-xl p-4 flex items-center gap-3">
                  <div className="p-2.5 bg-amber-100 text-amber-700 rounded-xl font-bold">
                    <GraduationCap className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-[11px] font-medium text-slate-500">Classes Couvertes</div>
                    <div id="dpe-cahier-stat-classes" className="text-lg font-extrabold text-amber-800">0</div>
                  </div>
                </div>
              </div>

              {/* Barre de Filtres de Recherche */}
              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200/80 grid grid-cols-1 md:grid-cols-4 gap-3">
                {/* Recherche textuelle */}
                <div className="relative">
                  <input
                    type="text"
                    id="dpe-cahier-search"
                    placeholder="Rechercher par titre, leçon, devoir..."
                    className="w-full pl-9 pr-3 py-2 bg-white border border-slate-300 rounded-xl text-xs font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                  <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                </div>

                {/* Filtre Enseignant */}
                <div>
                  <select
                    id="dpe-cahier-filter-teacher"
                    className="w-full px-3 py-2 bg-white border border-slate-300 rounded-xl text-xs font-bold text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500 cursor-pointer"
                  >
                    <option value="ALL">Tous les enseignants</option>
                  </select>
                </div>

                {/* Filtre Classe */}
                <div>
                  <select
                    id="dpe-cahier-filter-class"
                    className="w-full px-3 py-2 bg-white border border-slate-300 rounded-xl text-xs font-bold text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500 cursor-pointer"
                  >
                    <option value="ALL">Toutes les classes</option>
                  </select>
                </div>

                {/* Filtre Matière */}
                <div>
                  <select
                    id="dpe-cahier-filter-subject"
                    className="w-full px-3 py-2 bg-white border border-slate-300 rounded-xl text-xs font-bold text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500 cursor-pointer"
                  >
                    <option value="ALL">Toutes les matières</option>
                  </select>
                </div>
              </div>

              {/* Conteneur des fiches du Cahier de Texte */}
              <div id="dpe-cahier-container" className="space-y-4">
                {/* Rempli dynamiquement par renderDPECahierDeTexteUI() */}
              </div>
            </div>
          </div>

          {/* SECTION ESPACE PARENTS */}
          <div id="section-espace-parents" className="space-y-6 hidden">
            <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-xs space-y-6">
              {/* En-tête Espace Parents */}
              <div className="border-b border-slate-100 pb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 bg-emerald-50 text-emerald-600 rounded-xl">
                    <Users className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900 text-lg">Espace Parents — Suivi de la Scolarité</h3>
                    <p className="text-xs text-slate-500">Consultez les résultats scolaires, les paiements et l'emploi du temps de votre enfant</p>
                  </div>
                </div>

                {/* Sélecteur d'enfant */}
                <div className="flex items-center gap-2 bg-slate-50 p-2 rounded-xl border border-slate-200">
                  <label htmlFor="parent-child-select" className="text-xs font-bold text-slate-700 whitespace-nowrap">
                    Enfant suivi :
                  </label>
                  <select
                    id="parent-child-select"
                    className="px-3 py-1.5 bg-white border border-slate-200 rounded-lg text-xs font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600 cursor-pointer"
                  >
                    <option value="">Chargement des élèves...</option>
                  </select>
                </div>
              </div>

              {/* Fiche d'identité de l'enfant sélectionné */}
              <div id="parent-child-identity-card" className="bg-emerald-900 text-white rounded-2xl p-5 shadow-sm space-y-4 relative overflow-hidden">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 relative z-10">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center font-bold text-xl text-white shadow-inner">
                      🎓
                    </div>
                    <div>
                      <h4 id="parent-child-name" className="text-xl font-bold tracking-tight text-white">Sélectionnez un élève</h4>
                      <p id="parent-child-details" className="text-xs text-emerald-200 mt-0.5">Matricule: — | Classe: — | Filière: —</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span id="parent-child-status-badge" className="px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-400/30 text-emerald-100 text-xs font-bold">
                      Actif & Inscrit
                    </span>
                    <button
                      type="button"
                      id="parent-btn-print-certificat"
                      className="px-3 py-1.5 rounded-xl bg-white text-emerald-950 font-bold text-xs hover:bg-emerald-50 transition-colors flex items-center gap-1.5 cursor-pointer shadow-xs"
                    >
                      <Printer className="w-3.5 h-3.5" />
                      <span>Certificat Scolaire</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* KPIs de l'enfant */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="bg-slate-50/80 border border-slate-200/80 rounded-xl p-4 flex items-center gap-3">
                  <div className="p-2.5 bg-blue-100 text-blue-700 rounded-xl font-bold">
                    <Award className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-[11px] font-medium text-slate-500">Moyenne Générale</div>
                    <div id="parent-kpi-moyenne" className="text-lg font-bold text-slate-900">— / 20</div>
                  </div>
                </div>

                <div className="bg-slate-50/80 border border-slate-200/80 rounded-xl p-4 flex items-center gap-3">
                  <div className="p-2.5 bg-emerald-100 text-emerald-700 rounded-xl font-bold">
                    <Wallet className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-[11px] font-medium text-slate-500">Statut Financier</div>
                    <div id="parent-kpi-scolarite" className="text-lg font-bold text-emerald-800">À jour</div>
                  </div>
                </div>

                <div className="bg-slate-50/80 border border-slate-200/80 rounded-xl p-4 flex items-center gap-3">
                  <div className="p-2.5 bg-purple-100 text-purple-700 rounded-xl font-bold">
                    <CheckCircle2 className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-[11px] font-medium text-slate-500">Assiduité & Présences</div>
                    <div id="parent-kpi-assiduite" className="text-lg font-bold text-purple-900">100% Présent</div>
                  </div>
                </div>

                <div className="bg-slate-50/80 border border-slate-200/80 rounded-xl p-4 flex items-center gap-3">
                  <div className="p-2.5 bg-amber-100 text-amber-700 rounded-xl font-bold">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-[11px] font-medium text-slate-500">Volume Horaire</div>
                    <div id="parent-kpi-heures" className="text-lg font-bold text-amber-900">0 h/semaine</div>
                  </div>
                </div>
              </div>

              {/* Grid 2 colonnes: Notes & Emploi du Temps */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* 1. Bulletins & Notes de l'enfant */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between border-b border-slate-200 pb-2">
                    <h4 className="font-bold text-slate-900 text-sm flex items-center gap-2">
                      <FileSpreadsheet className="w-4 h-4 text-emerald-600" />
                      Relevé des Notes par Matières
                    </h4>
                  </div>
                  <div className="overflow-x-auto border border-slate-200/80 rounded-xl bg-white shadow-2xs">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="bg-slate-50 border-b border-slate-200 text-[11px] font-bold text-slate-600 uppercase tracking-wider">
                          <th className="py-2.5 px-3">Matière / UV</th>
                          <th className="py-2.5 px-3 text-center">Coeff</th>
                          <th className="py-2.5 px-3 text-center">Note / 20</th>
                          <th className="py-2.5 px-3 text-right">Statut</th>
                        </tr>
                      </thead>
                      <tbody id="parent-grades-tbody" className="divide-y divide-slate-100 text-xs text-slate-800">
                        <tr><td colSpan={4} className="text-center py-6 text-slate-400 italic">Veuillez sélectionner un élève.</td></tr>
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* 2. Emploi du temps de l'enfant */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between border-b border-slate-200 pb-2">
                    <h4 className="font-bold text-slate-900 text-sm flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-blue-600" />
                      Emploi du Temps de la Classe
                    </h4>
                  </div>
                  <div className="overflow-x-auto border border-slate-200/80 rounded-xl bg-white shadow-2xs">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="bg-slate-50 border-b border-slate-200 text-[11px] font-bold text-slate-600 uppercase tracking-wider">
                          <th className="py-2.5 px-3">Jour</th>
                          <th className="py-2.5 px-3">Créneau</th>
                          <th className="py-2.5 px-3">Matière</th>
                          <th className="py-2.5 px-3">Salle</th>
                        </tr>
                      </thead>
                      <tbody id="parent-timetable-tbody" className="divide-y divide-slate-100 text-xs text-slate-800">
                        <tr><td colSpan={4} className="text-center py-6 text-slate-400 italic">Aucun cours planifié.</td></tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>

              {/* Suivi détaillé des règlements financiers */}
              <div className="border border-slate-200/80 rounded-xl p-5 bg-slate-50/50 space-y-4">
                <h4 className="font-bold text-slate-900 text-sm flex items-center gap-2">
                  <Receipt className="w-4 h-4 text-emerald-600" />
                  Détail du Règlement de la Scolarité
                </h4>
                <div id="parent-finance-container" className="space-y-3 text-xs text-slate-700">
                  <p className="text-slate-400 italic text-center py-2">Sélectionnez un élève pour afficher l'état de la scolarité.</p>
                </div>
              </div>
            </div>
          </div>

          {/* SECTION ESPACE ÉLÈVES */}
          <div id="section-espace-eleves" className="space-y-6 hidden">
            <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-xs space-y-6">
              {/* En-tête Espace Élèves */}
              <div className="border-b border-slate-100 pb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 bg-blue-50 text-blue-600 rounded-xl">
                    <GraduationCap className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900 text-lg">Espace Élèves — Mon Portail Personnel</h3>
                    <p className="text-xs text-slate-500">Accédez à votre relevé de notes, votre calendrier de cours et votre carte d'étudiant</p>
                  </div>
                </div>

                {/* Sélecteur Élève (Permet le switch pour démo / profil) */}
                <div className="flex items-center gap-2 bg-slate-50 p-2 rounded-xl border border-slate-200">
                  <label htmlFor="eleve-student-select" className="text-xs font-bold text-slate-700 whitespace-nowrap">
                    Profil Élève :
                  </label>
                  <select
                    id="eleve-student-select"
                    className="px-3 py-1.5 bg-white border border-slate-200 rounded-lg text-xs font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 cursor-pointer"
                  >
                    <option value="">Chargement...</option>
                  </select>
                </div>
              </div>

              {/* Banner Élève de l'établissement */}
              <div id="eleve-profile-banner" className="bg-gradient-to-r from-blue-900 via-indigo-900 to-slate-900 text-white rounded-2xl p-6 shadow-sm relative overflow-hidden space-y-4">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 relative z-10">
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 rounded-2xl bg-blue-600/30 border border-blue-400/30 flex items-center justify-center font-bold text-2xl text-white shadow-inner">
                      👨‍🎓
                    </div>
                    <div>
                      <h4 id="eleve-profile-name" className="text-2xl font-bold tracking-tight text-white">Chargement...</h4>
                      <p id="eleve-profile-meta" className="text-xs text-blue-200 mt-1">Matricule: — | Classe: — | Annexe: —</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      id="eleve-btn-print-carte"
                      className="px-4 py-2 rounded-xl bg-white text-blue-950 font-bold text-xs hover:bg-blue-50 transition-colors flex items-center gap-2 cursor-pointer shadow-sm"
                    >
                      <Printer className="w-4 h-4" />
                      <span>Imprimer ma Carte Scolaire</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* KPIs Élève */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="bg-slate-50/80 border border-slate-200/80 rounded-xl p-4 flex items-center gap-3">
                  <div className="p-2.5 bg-indigo-100 text-indigo-700 rounded-xl font-bold">
                    <Award className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-[11px] font-medium text-slate-500">Moyenne Générale</div>
                    <div id="eleve-kpi-moyenne" className="text-lg font-bold text-slate-900">— / 20</div>
                  </div>
                </div>

                <div className="bg-slate-50/80 border border-slate-200/80 rounded-xl p-4 flex items-center gap-3">
                  <div className="p-2.5 bg-emerald-100 text-emerald-700 rounded-xl font-bold">
                    <UserCheck className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-[11px] font-medium text-slate-500">Statut Inscription</div>
                    <div id="eleve-kpi-statut" className="text-lg font-bold text-emerald-800">Inscrit & Valide</div>
                  </div>
                </div>

                <div className="bg-slate-50/80 border border-slate-200/80 rounded-xl p-4 flex items-center gap-3">
                  <div className="p-2.5 bg-purple-100 text-purple-700 rounded-xl font-bold">
                    <Wallet className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-[11px] font-medium text-slate-500">Reste à Payer</div>
                    <div id="eleve-kpi-solde" className="text-lg font-bold text-purple-900">0 FCFA</div>
                  </div>
                </div>

                <div className="bg-slate-50/80 border border-slate-200/80 rounded-xl p-4 flex items-center gap-3">
                  <div className="p-2.5 bg-blue-100 text-blue-700 rounded-xl font-bold">
                    <Calendar className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-[11px] font-medium text-slate-500">Séances / Semaine</div>
                    <div id="eleve-kpi-cours" className="text-lg font-bold text-blue-900">0 séance(s)</div>
                  </div>
                </div>
              </div>

              {/* Grid 2 colonnes: Notes & Emploi du Temps */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* 1. Relevé de Notes Personnelles */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between border-b border-slate-200 pb-2">
                    <h4 className="font-bold text-slate-900 text-sm flex items-center gap-2">
                      <FileSpreadsheet className="w-4 h-4 text-indigo-600" />
                      Mes Notes & Unités d'Enseignement
                    </h4>
                  </div>
                  <div className="overflow-x-auto border border-slate-200/80 rounded-xl bg-white shadow-2xs">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="bg-slate-50 border-b border-slate-200 text-[11px] font-bold text-slate-600 uppercase tracking-wider">
                          <th className="py-2.5 px-3">Matière / UV</th>
                          <th className="py-2.5 px-3 text-center">Coeff</th>
                          <th className="py-2.5 px-3 text-center">Note / 20</th>
                          <th className="py-2.5 px-3 text-right">Validation</th>
                        </tr>
                      </thead>
                      <tbody id="eleve-grades-tbody" className="divide-y divide-slate-100 text-xs text-slate-800">
                        <tr><td colSpan={4} className="text-center py-6 text-slate-400 italic">Chargement des données élève...</td></tr>
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* 2. Emploi du Temps Personnel */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between border-b border-slate-200 pb-2">
                    <h4 className="font-bold text-slate-900 text-sm flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-blue-600" />
                      Mon Emploi du Temps Hebdomadaire
                    </h4>
                  </div>
                  <div className="overflow-x-auto border border-slate-200/80 rounded-xl bg-white shadow-2xs">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="bg-slate-50 border-b border-slate-200 text-[11px] font-bold text-slate-600 uppercase tracking-wider">
                          <th className="py-2.5 px-3">Jour</th>
                          <th className="py-2.5 px-3">Créneau</th>
                          <th className="py-2.5 px-3">Matière</th>
                          <th className="py-2.5 px-3">Enseignant</th>
                          <th className="py-2.5 px-3">Salle</th>
                        </tr>
                      </thead>
                      <tbody id="eleve-timetable-tbody" className="divide-y divide-slate-100 text-xs text-slate-800">
                        <tr><td colSpan={5} className="text-center py-6 text-slate-400 italic">Aucun cours disponible.</td></tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>

              {/* Situation de paiement scolarité */}
              <div className="border border-slate-200/80 rounded-xl p-5 bg-slate-50/50 space-y-4">
                <h4 className="font-bold text-slate-900 text-sm flex items-center gap-2">
                  <Receipt className="w-4 h-4 text-purple-600" />
                  Ma Situation Financière & Frais de Scolarité
                </h4>
                <div id="eleve-finance-container" className="space-y-3 text-xs text-slate-700">
                  {/* Généré dynamiquement */}
                </div>
              </div>
            </div>
          </div>

          {/* MODAL 1 : IMPRESSION FICHE / CARTE SCOLAIRE OFFICIELLE */}
          <div id="student-print-modal" className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 hidden">
            <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 w-full max-w-2xl max-h-[90vh] overflow-y-auto p-6 sm:p-8 space-y-6 relative">
              
              {/* En-tête Modal Non-Imprimable */}
              <div className="no-print flex items-center justify-between pb-4 border-b border-slate-100">
                <div className="flex items-center gap-2.5">
                  <div className="p-2 bg-blue-50 text-blue-600 rounded-xl">
                    <FileText className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900 text-base">Aperçu Fiche d'Inscription Scolaire</h3>
                    <p className="text-xs text-slate-500">Document officiel généré pour impression et archivage</p>
                  </div>
                </div>
                <button
                  type="button"
                  id="close-print-modal-btn"
                  className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-xl transition-colors cursor-pointer"
                  title="Fermer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* CARTE / FICHE SCOLAIRE OFFICIELLE IMPRIMABLE */}
              <div id="student-print-card-content" className="bg-white rounded-2xl border-2 border-slate-900 p-6 sm:p-8 space-y-6">
                
                {/* En-tête Officiel Établissement */}
                <div className="text-center border-b-2 border-slate-900 pb-5 space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="text-left text-[10px] font-bold text-slate-600 uppercase tracking-wider">
                      République du Niger<br />
                      Ministère de l'Éducation
                    </div>
                    <div className="w-12 h-12 bg-blue-900 text-white font-black rounded-xl flex items-center justify-center text-lg shadow-sm">
                      GS
                    </div>
                    <div className="text-right text-[10px] font-bold text-slate-600 uppercase tracking-wider">
                      Réseau Scolaire Assifa<br />
                      Année Scolaire : <span id="print-student-annee">2025-2026</span>
                    </div>
                  </div>

                  <h2 className="text-xl sm:text-2xl font-black text-slate-900 uppercase tracking-tight pt-2">
                    GROUPE SCOLAIRE ASSIFA
                  </h2>
                  <p className="text-xs font-bold text-blue-900 bg-blue-50 px-3 py-1 rounded-full inline-block border border-blue-200">
                    FICHE D'INSCRIPTION OFFICIELLE & CARTE SCOLAIRE
                  </p>
                </div>

                {/* Grid Informations Élève & Cursus */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 items-start">
                  
                  {/* Colonne Gauche : Badge Matricule & Statut */}
                  <div className="sm:col-span-1 bg-slate-50 p-4 rounded-xl border border-slate-200 text-center space-y-3">
                    <div className="w-20 h-24 bg-slate-200 rounded-xl mx-auto flex flex-col items-center justify-center text-slate-400 font-bold text-xs border border-dashed border-slate-300">
                      <span>PHOTO</span>
                      <span className="text-[9px]">ÉLÈVE</span>
                    </div>
                    <div>
                      <div className="text-[10px] uppercase font-bold text-slate-500">MATRICULE UNIQUE</div>
                      <div id="print-student-matricule" className="text-xs font-black font-mono text-emerald-800 bg-emerald-100 px-2.5 py-1 rounded-lg border border-emerald-300 mt-0.5">
                        ASS-2026-XXXX
                      </div>
                    </div>
                    <div>
                      <div className="text-[10px] uppercase font-bold text-slate-500">STATUT SCOLAIRE</div>
                      <span id="print-student-statut" className="text-[10px] font-bold bg-emerald-100 text-emerald-800 px-2.5 py-0.5 rounded-full border border-emerald-200 inline-block mt-0.5">
                        Actif
                      </span>
                    </div>
                  </div>

                  {/* Colonne Droite : Données de l'élève */}
                  <div className="sm:col-span-2 space-y-4">
                    {/* Identité */}
                    <div className="bg-slate-50/70 p-3.5 rounded-xl border border-slate-200 space-y-1.5">
                      <h4 className="text-[10px] font-black uppercase text-blue-900 tracking-wider border-b border-slate-200 pb-1">
                        1. Identité de l'Élève
                      </h4>
                      <div className="grid grid-cols-2 gap-2 text-xs">
                        <div>
                          <span className="text-slate-500 block text-[10px]">Nom :</span>
                          <strong id="print-student-nom" className="text-slate-900 uppercase">DIALLO</strong>
                        </div>
                        <div>
                          <span className="text-slate-500 block text-[10px]">Prénom :</span>
                          <strong id="print-student-prenom" className="text-slate-900 capitalize">Amadou</strong>
                        </div>
                        <div>
                          <span className="text-slate-500 block text-[10px]">Date de naissance :</span>
                          <span id="print-student-dob" className="text-slate-800 font-semibold">2010-05-15</span>
                        </div>
                        <div>
                          <span className="text-slate-500 block text-[10px]">Genre :</span>
                          <span id="print-student-genre" className="text-slate-800 font-semibold">Masculin (M)</span>
                        </div>
                      </div>
                    </div>

                    {/* Cursus Académique */}
                    <div className="bg-slate-50/70 p-3.5 rounded-xl border border-slate-200 space-y-1.5">
                      <h4 className="text-[10px] font-black uppercase text-blue-900 tracking-wider border-b border-slate-200 pb-1">
                        2. Orientation & Établissement
                      </h4>
                      <div className="grid grid-cols-2 gap-2 text-xs">
                        <div>
                          <span className="text-slate-500 block text-[10px]">Classe :</span>
                          <strong id="print-student-classe" className="text-slate-900">6ème B</strong>
                        </div>
                        <div>
                          <span className="text-slate-500 block text-[10px]">Frais de scolarité :</span>
                          <strong id="print-student-frais" className="text-indigo-700">150 000 FCFA</strong>
                        </div>
                        <div className="col-span-2">
                          <span className="text-slate-500 block text-[10px]">Annexe d'Affectation :</span>
                          <span id="print-student-annexe" className="text-slate-900 font-bold">Annexe Niamey Central</span>
                        </div>
                      </div>
                    </div>

                    {/* Tuteur */}
                    <div className="bg-slate-50/70 p-3.5 rounded-xl border border-slate-200 space-y-1">
                      <h4 className="text-[10px] font-black uppercase text-blue-900 tracking-wider border-b border-slate-200 pb-1">
                        3. Contact du Tuteur Légal
                      </h4>
                      <div className="text-xs">
                        <span className="text-slate-500 text-[10px]">Téléphone Tuteur : </span>
                        <strong id="print-student-phone" className="text-slate-900 font-mono">+227 90 00 00 00</strong>
                      </div>
                    </div>

                  </div>
                </div>

                {/* Pied de Page & Cachet Officiel */}
                <div className="pt-4 border-t-2 border-slate-900 flex justify-between items-end text-xs">
                  <div>
                    <p className="text-[10px] text-slate-500 italic">Délivré le <span id="print-student-date">30/07/2026</span></p>
                    <p className="text-[10px] text-slate-600 font-semibold mt-1">Scolarité Groupe Scolaire Assifa</p>
                  </div>
                  <div className="text-center">
                    <div className="text-[10px] font-bold text-slate-700 uppercase mb-8">Cachet & Signature de la Direction</div>
                    <div className="text-[9px] text-slate-400 italic">Document officiel sans rature</div>
                  </div>
                </div>

              </div>

              {/* Boutons d'action Modal */}
              <div className="no-print flex items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  id="cancel-print-modal-btn"
                  className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-semibold transition-colors cursor-pointer"
                >
                  Fermer
                </button>
                <button
                  type="button"
                  id="trigger-print-btn"
                  className="px-5 py-2 bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white rounded-xl text-xs font-bold shadow-sm transition-all flex items-center gap-2 cursor-pointer"
                >
                  <FileText className="w-4 h-4" />
                  <span>Imprimer / Télécharger PDF</span>
                </button>
              </div>

            </div>
          </div>

          {/* MODAL 2 : MODIFIER ÉLÈVE ET STATUT */}
          <div id="student-edit-modal" className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 hidden">
            <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 w-full max-w-md p-6 sm:p-8 space-y-5 relative">
              
              <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                <div className="flex items-center gap-2.5">
                  <div className="p-2 bg-amber-50 text-amber-600 rounded-xl">
                    <UserCheck className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900 text-base">Modifier la Fiche Élève</h3>
                    <p className="text-xs text-slate-500">Mise à jour des informations et du statut</p>
                  </div>
                </div>
                <button
                  type="button"
                  id="close-edit-modal-btn"
                  className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-xl transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form id="edit-student-form" onSubmit={(e) => e.preventDefault()} className="space-y-4">
                <input type="hidden" id="edit-student-id" />

                <div>
                  <label htmlFor="edit-student-nom" className="block text-xs font-semibold text-slate-700 mb-1">
                    Nom de l'Élève *
                  </label>
                  <input
                    type="text"
                    id="edit-student-nom"
                    className="w-full px-3 py-2 bg-white border border-slate-200 rounded-xl text-xs font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-600 transition-all uppercase"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="edit-student-prenom" className="block text-xs font-semibold text-slate-700 mb-1">
                    Prénom de l'Élève *
                  </label>
                  <input
                    type="text"
                    id="edit-student-prenom"
                    className="w-full px-3 py-2 bg-white border border-slate-200 rounded-xl text-xs font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-600 transition-all capitalize"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="edit-student-phone" className="block text-xs font-semibold text-slate-700 mb-1">
                    Téléphone du Tuteur *
                  </label>
                  <input
                    type="tel"
                    id="edit-student-phone"
                    className="w-full px-3 py-2 bg-white border border-slate-200 rounded-xl text-xs font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-600 transition-all"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="edit-student-statut" className="block text-xs font-semibold text-slate-700 mb-1">
                    Statut de l'Élève *
                  </label>
                  <select
                    id="edit-student-statut"
                    className="w-full px-3 py-2 bg-white border border-slate-200 rounded-xl text-xs font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-600 transition-all cursor-pointer font-bold"
                    required
                  >
                    <option value="Actif">🟢 Actif (Élève régulièrement inscrit)</option>
                    <option value="Transféré">🔵 Transféré (Transféré dans une autre annexe/école)</option>
                    <option value="Abandon">🔴 Abandon (Élève ayant abandonné)</option>
                  </select>
                </div>

                <div id="edit-student-msg" className="empty:hidden text-xs font-medium p-2.5 rounded-xl border transition-all"></div>

                <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-100">
                  <button
                    type="button"
                    id="cancel-edit-student-btn"
                    className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-semibold transition-colors cursor-pointer"
                  >
                    Annuler
                  </button>
                  <button
                    type="button"
                    id="save-edit-student-btn"
                    className="px-5 py-2 bg-amber-600 hover:bg-amber-700 active:bg-amber-800 text-white rounded-xl text-xs font-bold shadow-sm transition-all flex items-center gap-2 cursor-pointer"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Enregistrer les modifications</span>
                  </button>
                </div>
              </form>

            </div>
          </div>

          {/* MODAL 3 : REÇU DE PAIEMENT IMPRIMABLE (DAF / COMPTABILITÉ) */}
          <div id="receipt-print-modal" className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 hidden">
            <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 w-full max-w-xl p-6 sm:p-8 space-y-6 relative max-h-[90vh] overflow-y-auto">
              
              <div className="no-print flex items-center justify-between pb-4 border-b border-slate-100">
                <div className="flex items-center gap-2.5">
                  <div className="p-2 bg-emerald-100 text-emerald-800 rounded-xl">
                    <Receipt className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900 text-base">Aperçu du Reçu de Paiement</h3>
                    <p className="text-xs text-slate-500">Document comptable officiel imprimable</p>
                  </div>
                </div>
                <button
                  type="button"
                  id="close-receipt-modal-btn"
                  className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-xl transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Contenu du reçu pour impression */}
              <div id="receipt-print-content" className="bg-white rounded-2xl border-2 border-slate-900 p-6 sm:p-8 space-y-6">
                
                {/* En-tête Officiel */}
                <div className="border-b-2 border-slate-900 pb-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl bg-slate-900 text-white flex items-center justify-center font-black text-xl shadow-md">
                      GSA
                    </div>
                    <div>
                      <h2 className="font-black text-slate-900 text-base uppercase tracking-tight">Groupe Scolaire Assifa</h2>
                      <p className="text-[11px] font-bold text-emerald-800">
                        Espace Comptabilité & Direction Financière
                      </p>
                      <p className="text-[10px] text-slate-500">Annexe : <span id="print-receipt-annexe" className="font-bold text-slate-800">Assifa Central</span></p>
                    </div>
                  </div>

                  <div className="text-right">
                    <span className="inline-block px-3 py-1 bg-slate-100 border border-slate-300 rounded-lg text-xs font-mono font-bold text-slate-900">
                      N° <span id="print-receipt-num">REC-2026-001</span>
                    </span>
                    <p className="text-[10px] text-slate-500 mt-1">
                      Date : <strong id="print-receipt-date" className="text-slate-800">01/08/2026</strong>
                    </p>
                  </div>
                </div>

                {/* Titre du document */}
                <div className="text-center py-1 bg-emerald-50 border border-emerald-200 rounded-xl">
                  <h3 className="text-sm font-black text-emerald-950 uppercase tracking-wide">
                    REÇU DE PAIEMENT SCOLARITÉ
                  </h3>
                </div>

                {/* Identité Élève */}
                <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-2">
                  <div className="text-[10px] font-bold uppercase text-slate-400 tracking-wider">Informations Élève</div>
                  <div className="grid grid-cols-2 gap-3 text-xs">
                    <div>
                      <span className="text-slate-500 block text-[10px]">Nom & Prénom</span>
                      <strong className="text-slate-900 uppercase">
                        <span id="print-receipt-nom">NOM</span> <span id="print-receipt-prenom">Prénom</span>
                      </strong>
                    </div>
                    <div>
                      <span className="text-slate-500 block text-[10px]">Matricule</span>
                      <strong id="print-receipt-matricule" className="font-mono text-emerald-800">ASS-2026-0000</strong>
                    </div>
                    <div>
                      <span className="text-slate-500 block text-[10px]">Classe Attribuée</span>
                      <strong id="print-receipt-classe" className="text-slate-800">6ème A</strong>
                    </div>
                  </div>
                </div>

                {/* Détail du Règlement */}
                <div className="border border-slate-200 rounded-xl overflow-hidden text-xs">
                  <table className="w-full text-left">
                    <thead className="bg-slate-100 border-b border-slate-200 text-[10px] uppercase font-bold text-slate-700">
                      <tr>
                        <th className="py-2.5 px-3">Désignation / Tranche</th>
                        <th className="py-2.5 px-3">Mode Règlement</th>
                        <th className="py-2.5 px-3 text-right">Montant Versé</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200">
                      <tr>
                        <td className="py-3 px-3 font-bold text-slate-900" id="print-receipt-tranche">1ère Tranche (Inscription)</td>
                        <td className="py-3 px-3 font-semibold text-slate-700" id="print-receipt-mode">Espèces (Caisse)</td>
                        <td className="py-3 px-3 text-right text-base font-black text-emerald-800" id="print-receipt-montant">50 000 FCFA</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                {/* Bilan de la Scolarité */}
                <div className="bg-slate-900 text-white p-4 rounded-xl space-y-2">
                  <div className="text-[10px] font-bold uppercase text-slate-400 tracking-wider">Bilan Financier Scolarité</div>
                  <div className="grid grid-cols-3 gap-2 text-center text-xs">
                    <div className="border-r border-white/10 pr-2">
                      <span className="block text-[10px] text-slate-400">Total Classe</span>
                      <strong id="print-receipt-total-scolarite" className="text-white">150 000 FCFA</strong>
                    </div>
                    <div className="border-r border-white/10 px-2">
                      <span className="block text-[10px] text-emerald-300">Cumul Payé à ce jour</span>
                      <strong id="print-receipt-cumul-paye" className="text-emerald-400 font-bold">50 000 FCFA</strong>
                    </div>
                    <div className="pl-2">
                      <span className="block text-[10px] text-amber-300">Reste / Reliquat</span>
                      <strong id="print-receipt-reste-payer" className="text-amber-400 font-bold">100 000 FCFA</strong>
                    </div>
                  </div>
                </div>

                {/* Signatures & Tampon */}
                <div className="pt-4 border-t border-slate-200 flex justify-between items-end text-xs">
                  <div>
                    <p className="text-[10px] text-slate-500">Document généré électroniquement par le système.</p>
                    <p className="text-[10px] font-semibold text-slate-700">Agent : <span id="print-receipt-agent">Comptabilité Assifa</span></p>
                  </div>
                  <div className="text-center">
                    <div className="w-32 h-16 border-2 border-dashed border-slate-300 rounded-xl flex items-center justify-center text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                      Sceau / Signature
                    </div>
                    <span className="block text-[10px] font-bold text-slate-800 mt-1 uppercase">La Comptabilité</span>
                  </div>
                </div>

              </div>

              {/* Action Modal */}
              <div className="no-print flex items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  id="cancel-receipt-modal-btn"
                  className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-semibold transition-colors cursor-pointer"
                >
                  Fermer
                </button>
                <button
                  type="button"
                  id="trigger-receipt-print-btn"
                  className="px-5 py-2 bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 text-white rounded-xl text-xs font-bold shadow-sm transition-all flex items-center gap-2 cursor-pointer"
                >
                  <Receipt className="w-4 h-4" />
                  <span>Imprimer Reçu (PDF)</span>
                </button>
              </div>

            </div>
          </div>

          {/* MODAL 4 : RÉMUNÉRATION ENSEIGNANT IMPRIMABLE */}
          <div id="remun-print-modal" className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 hidden">
            <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 w-full max-w-3xl p-6 sm:p-8 space-y-6 relative max-h-[90vh] overflow-y-auto">
              
              <div className="no-print flex items-center justify-between pb-4 border-b border-slate-100">
                <div className="flex items-center gap-2.5">
                  <div className="p-2 bg-amber-100 text-amber-800 rounded-xl">
                    <Coins className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900 text-base">Fiche de Rémunération Enseignant</h3>
                    <p className="text-xs text-slate-500">Document imprimable du décompte des heures de cours</p>
                  </div>
                </div>
                <button
                  type="button"
                  id="close-remun-print-modal-btn"
                  className="p-1.5 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-xl transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Zone imprimable générée dynamiquement */}
              <div id="remun-print-content" className="space-y-4">
                {/* Dynamique */}
              </div>

              {/* Action Modal */}
              <div className="no-print flex items-center justify-end gap-3 pt-2 border-t border-slate-100">
                <button
                  type="button"
                  id="cancel-remun-modal-btn"
                  className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-semibold transition-colors cursor-pointer"
                >
                  Fermer
                </button>
                <button
                  type="button"
                  id="trigger-remun-print-btn"
                  className="px-5 py-2 bg-[#004080] hover:bg-[#002B57] text-white rounded-xl text-xs font-bold shadow-sm transition-all flex items-center gap-2 cursor-pointer"
                >
                  <Printer className="w-4 h-4 text-amber-400" />
                  <span>Imprimer le Décompte (PDF)</span>
                </button>
              </div>

            </div>
          </div>

          {/* MODAL : DETAIL & SUIVI DES TRANCHES D'UNE CLASSE (ESPACE DAF) */}
          <div id="daf-class-detail-modal" className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 hidden">
            <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 w-full max-w-4xl p-6 sm:p-8 space-y-6 relative max-h-[90vh] overflow-y-auto">
              
              <div className="flex items-center justify-between pb-4 border-b border-slate-100">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 bg-indigo-100 text-indigo-800 rounded-xl">
                    <GraduationCap className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900 text-base sm:text-lg flex items-center gap-2">
                      <span>Analyse Financière & Suivi des Tranches</span>
                      <span id="daf-modal-class-name" className="text-emerald-800 font-extrabold bg-emerald-50 px-2.5 py-0.5 rounded-lg border border-emerald-200">
                        Classe
                      </span>
                    </h3>
                    <p className="text-xs text-slate-500">
                      Frais fixés : <strong id="daf-modal-class-price" className="text-slate-800">0 FCFA</strong> | Annexe : <strong id="daf-modal-class-annexe" className="text-slate-800">Toutes</strong>
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  id="close-daf-class-modal-btn"
                  className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-xl transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Synthèse par tranche de la classe */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-200 text-center">
                  <span className="block text-[10px] font-bold uppercase text-slate-500">Effectif Total</span>
                  <strong id="daf-modal-kpi-effectif" className="text-lg font-black text-slate-900">0 élève(s)</strong>
                </div>
                <div className="bg-emerald-50 p-3.5 rounded-xl border border-emerald-200 text-center">
                  <span className="block text-[10px] font-bold uppercase text-emerald-800">Soldés à 100%</span>
                  <strong id="daf-modal-kpi-solde" className="text-lg font-black text-emerald-900">0 élève(s)</strong>
                </div>
                <div className="bg-blue-50 p-3.5 rounded-xl border border-blue-200 text-center">
                  <span className="block text-[10px] font-bold uppercase text-blue-800">1ère Tranche Payée</span>
                  <strong id="daf-modal-kpi-tranche1" className="text-lg font-black text-blue-900">0 élève(s)</strong>
                </div>
                <div className="bg-indigo-50 p-3.5 rounded-xl border border-indigo-200 text-center">
                  <span className="block text-[10px] font-bold uppercase text-indigo-800">2ème Tranche Payée</span>
                  <strong id="daf-modal-kpi-tranche2" className="text-lg font-black text-indigo-900">0 élève(s)</strong>
                </div>
              </div>

              {/* Bilan Financier de la classe */}
              <div className="bg-gradient-to-r from-slate-900 to-indigo-950 text-white p-4 rounded-xl flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
                <div>
                  <span className="text-slate-400 block text-[10px] uppercase font-bold">Encaissements de la classe</span>
                  <div className="flex items-center gap-3 mt-0.5">
                    <span>Collecté : <strong id="daf-modal-collected" className="text-emerald-400 font-extrabold text-sm">0 FCFA</strong></span>
                    <span>/</span>
                    <span>Attendu : <strong id="daf-modal-expected" className="text-slate-200 font-bold">0 FCFA</strong></span>
                  </div>
                </div>
                <div className="text-right">
                  <span className="text-amber-300 block text-[10px] uppercase font-bold">Reste à recouvrir</span>
                  <strong id="daf-modal-remaining" className="text-amber-400 font-black text-sm sm:text-base">0 FCFA</strong>
                </div>
              </div>

              {/* Liste détaillée des élèves de la classe */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-bold uppercase text-slate-800 tracking-wider">
                    Liste des élèves de la classe et état des règlements
                  </h4>
                  <span id="daf-modal-students-count" className="text-[11px] text-slate-500 font-medium">0 élève(s)</span>
                </div>

                <div className="border border-slate-200 rounded-xl overflow-hidden max-h-72 overflow-y-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-slate-100 border-b border-slate-200 text-[10px] uppercase font-bold text-slate-700 sticky top-0">
                      <tr>
                        <th className="py-2.5 px-3">Matricule & Élève</th>
                        <th className="py-2.5 px-3">Scolarité</th>
                        <th className="py-2.5 px-3">Total Payé</th>
                        <th className="py-2.5 px-3">Reste</th>
                        <th className="py-2.5 px-3">Tranches / Statut</th>
                        <th className="py-2.5 px-3 text-right">Action</th>
                      </tr>
                    </thead>
                    <tbody id="daf-modal-students-table-body" className="divide-y divide-slate-200 bg-white">
                      {/* Lignes générées en JS */}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="flex justify-end pt-2">
                <button
                  type="button"
                  id="cancel-daf-class-modal-btn"
                  className="px-5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-semibold transition-colors cursor-pointer"
                >
                  Fermer
                </button>
              </div>

            </div>
          </div>

        </main>
        </div>
      </div>
    </div>
  );
}


