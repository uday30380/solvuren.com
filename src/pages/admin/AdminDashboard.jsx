import { useCallback, useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertCircle,
  Briefcase,
  Building2,
  ClipboardList,
  Database,
  ExternalLink,
  FileText,
  Home,
  Inbox,
  KeyRound,
  LayoutDashboard,
  Loader2,
  LogOut,
  Mail,
  Menu,
  RefreshCw,
  Search,
  Settings,
  ShieldAlert,
  Sparkles,
  Users,
  X,
} from 'lucide-react';
import { SeoHead } from '../../components/common/SeoHead';
import { BrandLogo } from '../../components/common/BrandLogo';
import { useAuth } from '../../context/AuthContext';
import { useSiteContent } from '../../context/SiteContentContext';
import { DEFAULT_SITE_CONTENT } from '../../data/defaultContent';
import {
  saveSiteContentDoc,
  seedAllDefaultContent,
} from '../../firebase/content';
import {
  addLeadNote,
  COLLECTIONS,
  deleteLead,
  fetchConsultations,
  fetchContactInquiries,
  updateLeadStatus,
} from '../../firebase/firestore';
import {
  formatTimestamp,
  getRevenueLabel,
  getSpecialtyLabel,
  LEAD_STATUS_OPTIONS,
  LEAD_STATUS_STYLES,
} from '../../utils/formatters';
import { AdminLogin } from './AdminLogin';
import { AdminLeadDetail } from './AdminLeadDetail';
import { ConfirmModal, glassPanelClass, Toast } from './components/AdminFields';
import { SettingsEditor } from './editors/SettingsEditor';
import { HomeEditor } from './editors/HomeEditor';
import { AboutEditor } from './editors/AboutEditor';
import { ServicesEditor } from './editors/ServicesEditor';
import { SpecialtiesEditor } from './editors/SpecialtiesEditor';
import {
  ConsultationPageEditor,
  ContactPageEditor,
} from './editors/ConsultationContactEditor';
import { LegalEditor } from './editors/LegalEditor';

const NAV_GROUPS = [
  {
    group: 'Leads & Inbox',
    items: [
      { id: 'leads', label: 'Leads & Inquiries', Icon: Inbox },
    ],
  },
  {
    group: 'Website CMS',
    items: [
      { id: 'settings', label: 'Site Settings & Brand', Icon: Settings },
      { id: 'home', label: 'Home Page', Icon: Home },
      { id: 'about', label: 'About Page', Icon: Building2 },
      { id: 'services', label: 'Services (CRUD)', Icon: Briefcase },
      { id: 'whoWeServe', label: 'Who We Serve', Icon: Users },
      { id: 'consultation', label: 'Consultation Page', Icon: ClipboardList },
      { id: 'contact', label: 'Contact Page', Icon: Mail },
      { id: 'legal', label: 'Privacy & Terms', Icon: FileText },
    ],
  },
];

const CMS_KEYS = [
  'settings',
  'home',
  'about',
  'services',
  'whoWeServe',
  'consultation',
  'contact',
  'legal',
];

export default function AdminDashboard() {
  const {
    user,
    isAdmin,
    loading: authLoading,
    hasPasswordProvider,
    isFirebaseConfigured,
    signIn,
    signInWithGoogle,
    sendPasswordReset,
    setOrUpdatePassword,
    logout,
  } = useAuth();
  const { content, docExists } = useSiteContent();

  const [section, setSection] = useState('leads');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [passwordModalOpen, setPasswordModalOpen] = useState(false);
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [passwordSaving, setPasswordSaving] = useState(false);
  const [dismissPwdBanner, setDismissPwdBanner] = useState(false);

  // Leads state
  const [leadTab, setLeadTab] = useState(COLLECTIONS.CONSULTATIONS);
  const [consultations, setConsultations] = useState([]);
  const [contacts, setContacts] = useState([]);
  const [dataLoading, setDataLoading] = useState(false);
  const [dataError, setDataError] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [specialtyFilter, setSpecialtyFilter] = useState('All');
  const [selectedLead, setSelectedLead] = useState(null);
  const [deleteTargetLead, setDeleteTargetLead] = useState(null);

  // CMS drafts state
  const [drafts, setDrafts] = useState(content);
  const [dirtyMap, setDirtyMap] = useState({});
  const [savingDoc, setSavingDoc] = useState(false);
  const [seeding, setSeeding] = useState(false);
  const [resetTargetKey, setResetTargetKey] = useState(null);
  const [toast, setToast] = useState(null);

  const notify = useCallback((type, message) => {
    setToast({ type, message });
  }, []);

  useEffect(() => {
    if (!toast) return undefined;
    const t = window.setTimeout(() => setToast(null), 4200);
    return () => window.clearTimeout(t);
  }, [toast]);

  // Keep non-dirty CMS drafts synchronized with live Firestore content
  useEffect(() => {
    setDrafts((prev) => {
      const next = { ...prev };
      for (const key of CMS_KEYS) {
        if (!dirtyMap[key]) {
          next[key] = JSON.parse(JSON.stringify(content[key]));
        }
      }
      return next;
    });
  }, [content, dirtyMap]);

  const setDraftFor = useCallback(
    (key) => (updater) => {
      setDrafts((prev) => ({
        ...prev,
        [key]: typeof updater === 'function' ? updater(prev[key]) : updater,
      }));
      setDirtyMap((prev) => ({ ...prev, [key]: true }));
    },
    []
  );

  const handleSaveDoc = async (key) => {
    setSavingDoc(true);
    try {
      await saveSiteContentDoc(key, drafts[key], user?.email || 'admin');
      setDirtyMap((prev) => ({ ...prev, [key]: false }));
      notify('success', 'Published live to Firestore. User site updated immediately.');
    } catch (err) {
      notify(
        'error',
        err?.message || 'Could not save changes. Check Firestore rules and admin access.'
      );
    } finally {
      setSavingDoc(false);
    }
  };

  const handleSeedAll = async () => {
    setSeeding(true);
    try {
      await seedAllDefaultContent(user?.email || 'admin');
      setDirtyMap({});
      notify('success', 'All default website sections initialized in Firestore.');
    } catch (err) {
      notify('error', err?.message || 'Failed to initialize defaults in Firestore.');
    } finally {
      setSeeding(false);
    }
  };

  const handleConfirmReset = async () => {
    if (!resetTargetKey) return;
    const key = resetTargetKey;
    setResetTargetKey(null);
    setSavingDoc(true);
    try {
      const defaultCopy = JSON.parse(JSON.stringify(DEFAULT_SITE_CONTENT[key]));
      await saveSiteContentDoc(key, defaultCopy, user?.email || 'admin');
      setDrafts((prev) => ({ ...prev, [key]: defaultCopy }));
      setDirtyMap((prev) => ({ ...prev, [key]: false }));
      notify('success', `Reset "${key}" section to factory defaults.`);
    } catch (err) {
      notify('error', err?.message || 'Could not reset section.');
    } finally {
      setSavingDoc(false);
    }
  };

  const loadLeads = useCallback(async () => {
    if (!isAdmin || !isFirebaseConfigured) return;
    setDataLoading(true);
    setDataError('');
    try {
      const [consultList, contactList] = await Promise.all([
        fetchConsultations(),
        fetchContactInquiries(),
      ]);
      setConsultations(consultList);
      setContacts(contactList);
    } catch (err) {
      setDataError(
        err?.message || 'Unable to load leads. Deploy firestore.rules and confirm admin access.'
      );
    } finally {
      setDataLoading(false);
    }
  }, [isAdmin, isFirebaseConfigured]);

  useEffect(() => {
    if (isAdmin && isFirebaseConfigured) {
      loadLeads();
    }
  }, [isAdmin, isFirebaseConfigured, loadLeads]);

  const metrics = useMemo(() => {
    const newConsults = consultations.filter((l) => (l.status || 'New') === 'New').length;
    const newContacts = contacts.filter((l) => (l.status || 'New') === 'New').length;
    return {
      totalConsultations: consultations.length,
      newLeads: newConsults + newContacts,
      newConsults,
      totalContacts: contacts.length,
    };
  }, [consultations, contacts]);

  const activeItems = leadTab === COLLECTIONS.CONSULTATIONS ? consultations : contacts;

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return activeItems.filter((item) => {
      if (statusFilter !== 'All' && (item.status || 'New') !== statusFilter) return false;
      if (
        leadTab === COLLECTIONS.CONSULTATIONS &&
        specialtyFilter !== 'All' &&
        item.practiceSpecialty !== specialtyFilter
      ) {
        return false;
      }
      if (!q) return true;
      const haystack =
        leadTab === COLLECTIONS.CONSULTATIONS
          ? `${item.companyName} ${item.firstName} ${item.lastName} ${item.businessEmail} ${item.phoneNumber} ${item.city} ${getSpecialtyLabel(item.practiceSpecialty)}`
          : `${item.name} ${item.email} ${item.phone} ${item.subject} ${item.message}`;
      return haystack.toLowerCase().includes(q);
    });
  }, [activeItems, leadTab, searchQuery, statusFilter, specialtyFilter]);

  const handleUpdateStatus = async (leadId, nextStatus) => {
    await updateLeadStatus(leadTab, leadId, nextStatus);
    const updater = (list) =>
      list.map((item) => (item.id === leadId ? { ...item, status: nextStatus } : item));
    if (leadTab === COLLECTIONS.CONSULTATIONS) setConsultations(updater);
    else setContacts(updater);
    setSelectedLead((prev) =>
      prev && prev.id === leadId ? { ...prev, status: nextStatus } : prev
    );
    notify('success', `Lead status updated to ${nextStatus}.`);
  };

  const handleAddNote = async (leadId, text) => {
    const note = await addLeadNote(leadTab, leadId, text, user?.email);
    const updater = (list) =>
      list.map((item) =>
        item.id === leadId ? { ...item, notes: [...(item.notes || []), note] } : item
      );
    if (leadTab === COLLECTIONS.CONSULTATIONS) setConsultations(updater);
    else setContacts(updater);
    setSelectedLead((prev) =>
      prev && prev.id === leadId ? { ...prev, notes: [...(prev.notes || []), note] } : prev
    );
    notify('success', 'Follow-up note added.');
  };

  const handleConfirmDeleteLead = async () => {
    if (!deleteTargetLead) return;
    const target = deleteTargetLead;
    setDeleteTargetLead(null);
    try {
      await deleteLead(leadTab, target.id);
      if (leadTab === COLLECTIONS.CONSULTATIONS) {
        setConsultations((prev) => prev.filter((item) => item.id !== target.id));
      } else {
        setContacts((prev) => prev.filter((item) => item.id !== target.id));
      }
      if (selectedLead?.id === target.id) setSelectedLead(null);
      notify('success', 'Lead permanently deleted from Firestore.');
    } catch (err) {
      notify('error', err?.message || 'Could not delete lead.');
    }
  };

  const missingCmsDocs = CMS_KEYS.filter((k) => !docExists[k]).length;

  const consultationSpecialtyOptions = Array.isArray(content.whoWeServe.consultationSpecialties)
    ? content.whoWeServe.consultationSpecialties
    : [];

  if (authLoading) {
    return (
      <div className="min-h-screen bg-background-mist flex items-center justify-center px-4">
        <SeoHead title="Admin Portal" path="/admin" noIndex />
        <div className="flex items-center gap-3 text-primary-navy font-label text-label-lg">
          <Loader2 className="h-5 w-5 animate-spin text-primary-teal" aria-hidden="true" />
          <span>Checking authorization...</span>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <>
        <SeoHead title="Admin Sign In" path="/admin" noIndex />
        <AdminLogin
          onSignIn={signIn}
          onSignInWithGoogle={signInWithGoogle}
          onSendPasswordReset={sendPasswordReset}
          isFirebaseConfigured={isFirebaseConfigured}
        />
      </>
    );
  }

  if (!isAdmin) {
    return (
      <div
        className="min-h-screen flex items-center justify-center px-4 py-12"
        style={{
          background:
            'radial-gradient(circle at 12% 18%, rgba(2,150,136,0.12), transparent 42%), radial-gradient(circle at 88% 82%, rgba(0,38,74,0.12), transparent 45%), #F1F5F8',
        }}
      >
        <SeoHead title="Access Denied" path="/admin" noIndex />
        <div className="w-full max-w-md rounded-lg border border-white/80 bg-white/85 backdrop-blur-xl p-8 shadow-xl flex flex-col gap-5 text-center items-center">
          <div className="inline-flex h-12 w-12 items-center justify-center rounded-sm bg-error-container text-on-error-container">
            <ShieldAlert className="h-6 w-6" aria-hidden="true" />
          </div>
          <h1 className="font-headline text-headline-md text-primary-navy">Admin Access Required</h1>
          <p className="font-body text-body-sm text-text-secondary">
            Signed in as <span className="font-semibold text-text-primary">{user.email}</span>. To
            authorize this account in Firestore, create a document at:
          </p>
          <code className="w-full rounded-sm border border-outline bg-background-mist p-3 text-[12px] text-primary-navy break-all">
            admins/{user.uid} → {'{ "active": true }'}
          </code>
          <div className="flex flex-wrap justify-center gap-3 pt-1">
            <button
              type="button"
              onClick={logout}
              className="inline-flex items-center gap-2 rounded-sm bg-primary-navy px-5 py-2.5 font-label text-label-md text-white hover:bg-teal-deep transition-colors"
            >
              <LogOut className="h-4 w-4" aria-hidden="true" />
              <span>Sign Out</span>
            </button>
            <Link
              to="/"
              className="inline-flex items-center gap-2 rounded-sm border border-outline bg-white px-5 py-2.5 font-label text-label-md text-primary-navy hover:bg-background-mist transition-colors"
            >
              <span>Return Home</span>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const renderSidebarNav = () => (
    <div className="flex flex-col h-full gap-6 p-4">
      <div className="flex items-center justify-between gap-2 pb-4 border-b border-outline/80">
        <Link to="/" aria-label="Solvuren home">
          <BrandLogo variant="light" size="sm" />
        </Link>
        <button
          type="button"
          onClick={() => setSidebarOpen(false)}
          aria-label="Close sidebar"
          className="lg:hidden inline-flex h-8 w-8 items-center justify-center rounded-sm border border-outline bg-white text-primary-navy"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      <nav className="flex-1 overflow-y-auto flex flex-col gap-6" aria-label="Admin Navigation">
        {NAV_GROUPS.map((grp) => (
          <div key={grp.group} className="flex flex-col gap-1.5">
            <span className="px-3 font-label text-[11px] uppercase tracking-[0.12em] text-text-secondary">
              {grp.group}
            </span>
            {grp.items.map(({ id, label, Icon }) => {
              const active = section === id;
              const isDirty = Boolean(dirtyMap[id]);
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => {
                    setSection(id);
                    setSidebarOpen(false);
                  }}
                  className={`flex items-center justify-between gap-2 rounded-sm px-3 py-2.5 text-left font-label text-label-md transition-colors ${
                    active
                      ? 'bg-primary-navy text-white shadow-sm'
                      : 'text-text-primary hover:bg-white/80 hover:text-primary-navy'
                  }`}
                >
                  <span className="flex items-center gap-2.5 min-w-0">
                    <Icon
                      className={`h-4 w-4 shrink-0 ${active ? 'text-teal-bright' : 'text-primary-teal'}`}
                      aria-hidden="true"
                    />
                    <span className="truncate">{label}</span>
                  </span>
                  {isDirty && (
                    <span
                      title="Unsaved changes"
                      className={`h-2 w-2 rounded-full shrink-0 ${
                        active ? 'bg-teal-bright' : 'bg-primary-teal'
                      }`}
                    />
                  )}
                </button>
              );
            })}
          </div>
        ))}
      </nav>

      <div className="pt-4 border-t border-outline/80 flex flex-col gap-2">
        <span className="px-2 font-body text-[12px] text-text-secondary truncate">{user.email}</span>
        <button
          type="button"
          onClick={() => {
            setPasswordError('');
            setNewPassword('');
            setConfirmPassword('');
            setPasswordModalOpen(true);
            setSidebarOpen(false);
          }}
          className="inline-flex items-center justify-center gap-1.5 rounded-sm border border-primary-teal/40 bg-teal-tint/60 px-2.5 py-2 font-label text-[12px] text-teal-deep hover:bg-primary-teal hover:text-white transition-colors"
        >
          <KeyRound className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{hasPasswordProvider ? 'Change Password' : 'Set Password'}</span>
        </button>
        <div className="grid grid-cols-2 gap-2">
          <Link
            to="/"
            className="inline-flex items-center justify-center gap-1.5 rounded-sm border border-outline bg-white/80 px-2.5 py-2 font-label text-[12px] text-primary-navy hover:bg-white"
          >
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Site</span>
          </Link>
          <button
            type="button"
            onClick={logout}
            className="inline-flex items-center justify-center gap-1.5 rounded-sm bg-primary-navy px-2.5 py-2 font-label text-[12px] text-white hover:bg-teal-deep"
          >
            <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Logout</span>
          </button>
        </div>
      </div>
    </div>
  );

  const sectionTitle =
    NAV_GROUPS.flatMap((g) => g.items).find((i) => i.id === section)?.label || 'Admin';

  return (
    <div
      className="min-h-screen flex"
      style={{
        background:
          'radial-gradient(circle at 8% 12%, rgba(2,150,136,0.10), transparent 36%), radial-gradient(circle at 92% 10%, rgba(0,38,74,0.09), transparent 34%), radial-gradient(circle at 80% 90%, rgba(2,150,136,0.07), transparent 40%), #F1F5F8',
      }}
    >
      <SeoHead title="Admin CMS & Lead Portal" path="/admin" noIndex />
      <Toast toast={toast} onDismiss={() => setToast(null)} />

      {/* Desktop Glass Sidebar */}
      <aside className="hidden lg:flex w-64 xl:w-72 shrink-0 flex-col border-r border-white/70 bg-white/70 backdrop-blur-xl sticky top-0 h-screen">
        {renderSidebarNav()}
      </aside>

      {/* Mobile Drawer Sidebar */}
      <AnimatePresence>
        {sidebarOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 lg:hidden flex bg-primary-navy/35 backdrop-blur-[2px]"
            onClick={() => setSidebarOpen(false)}
          >
            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-72 max-w-[85vw] h-full bg-white/95 backdrop-blur-xl shadow-2xl border-r border-white/80"
            >
              {renderSidebarNav()}
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Content Area */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Top Glass Bar */}
        <header className="sticky top-0 z-30 border-b border-white/70 bg-white/75 backdrop-blur-xl px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open admin menu"
              className="lg:hidden inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-sm border border-outline bg-white text-primary-navy"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
            <h1 className="font-headline text-title-lg sm:text-headline-md text-primary-navy truncate">
              {sectionTitle}
            </h1>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {section === 'leads' && (
              <button
                type="button"
                onClick={loadLeads}
                disabled={dataLoading}
                className="inline-flex items-center gap-1.5 rounded-sm border border-outline bg-white/90 px-3 py-1.5 font-label text-label-sm text-primary-navy hover:bg-white disabled:opacity-50"
              >
                <RefreshCw
                  className={`h-3.5 w-3.5 ${dataLoading ? 'animate-spin' : ''}`}
                  aria-hidden="true"
                />
                <span className="hidden sm:inline">Refresh</span>
              </button>
            )}
            <Link
              to="/"
              className="hidden sm:inline-flex items-center gap-1.5 rounded-sm border border-outline bg-white/90 px-3 py-1.5 font-label text-label-sm text-primary-navy hover:bg-white"
            >
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Preview Live Site</span>
            </Link>
          </div>
        </header>

        <main className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 flex flex-col gap-6">
          {/* One-click Firestore CMS initialization banner */}
          {missingCmsDocs > 0 && section !== 'leads' && (
            <div className={`${glassPanelClass} p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-l-4 border-l-primary-teal`}>
              <div className="flex items-start gap-3">
                <Database className="h-5 w-5 text-primary-teal shrink-0 mt-0.5" aria-hidden="true" />
                <div className="flex flex-col gap-0.5">
                  <span className="font-title text-title-md font-semibold text-primary-navy">
                    Initialize Live Content in Firestore
                  </span>
                  <span className="font-body text-body-sm text-text-secondary">
                    {missingCmsDocs} of {CMS_KEYS.length} website content documents are not saved
                    in Firestore yet. Seed defaults once so every edit syncs cleanly.
                  </span>
                </div>
              </div>
              <button
                type="button"
                disabled={seeding}
                onClick={handleSeedAll}
                className="inline-flex items-center justify-center gap-2 rounded-sm bg-primary-navy px-4 py-2 font-label text-label-sm text-white hover:bg-teal-deep transition-colors shrink-0 disabled:opacity-60"
              >
                {seeding && <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />}
                <span>Initialize Defaults</span>
              </button>
            </div>
          )}

          {/* Section Content */}
          {section === 'leads' && (
            <>
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
                {[
                  { label: 'Total Consultations', value: metrics.totalConsultations, Icon: Users, accent: 'text-primary-navy' },
                  { label: 'New Leads (All)', value: metrics.newLeads, Icon: Sparkles, accent: 'text-teal-deep' },
                  { label: 'New Consultations', value: metrics.newConsults, Icon: LayoutDashboard, accent: 'text-primary-navy' },
                  { label: 'Contact Enquiries', value: metrics.totalContacts, Icon: Inbox, accent: 'text-primary-navy' },
                ].map(({ label, value, Icon, accent }) => (
                  <div key={label} className={`${glassPanelClass} p-4 sm:p-5 flex items-center justify-between gap-2`}>
                    <div className="flex flex-col gap-1 min-w-0">
                      <span className="font-label text-[11px] uppercase tracking-[0.06em] text-text-secondary truncate">
                        {label}
                      </span>
                      <span className={`font-headline text-[28px] leading-tight tabular-nums ${accent}`}>
                        {value}
                      </span>
                    </div>
                    <Icon className="h-5 w-5 text-primary-teal shrink-0 hidden sm:block" strokeWidth={1.75} aria-hidden="true" />
                  </div>
                ))}
              </div>

              {dataError && (
                <div
                  role="alert"
                  className="flex items-start gap-3 rounded-sm border border-error/40 bg-error-container p-4 text-on-error-container"
                >
                  <AlertCircle className="h-5 w-5 shrink-0 mt-0.5" aria-hidden="true" />
                  <span className="font-body text-body-sm">{dataError}</span>
                </div>
              )}

              <section className={`${glassPanelClass} overflow-hidden`}>
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-outline/80 px-4 sm:px-6 py-4 bg-white/50">
                  <div role="tablist" className="inline-flex rounded-sm border border-outline bg-background-mist/80 p-1">
                    <button
                      type="button"
                      role="tab"
                      aria-selected={leadTab === COLLECTIONS.CONSULTATIONS}
                      onClick={() => {
                        setLeadTab(COLLECTIONS.CONSULTATIONS);
                        setSelectedLead(null);
                        setStatusFilter('All');
                        setSpecialtyFilter('All');
                      }}
                      className={`rounded-sm px-3.5 py-1.5 font-label text-label-sm transition-colors ${
                        leadTab === COLLECTIONS.CONSULTATIONS
                          ? 'bg-primary-navy text-white'
                          : 'text-text-secondary hover:text-primary-navy'
                      }`}
                    >
                      Consultations ({consultations.length})
                    </button>
                    <button
                      type="button"
                      role="tab"
                      aria-selected={leadTab === COLLECTIONS.CONTACT_INQUIRIES}
                      onClick={() => {
                        setLeadTab(COLLECTIONS.CONTACT_INQUIRIES);
                        setSelectedLead(null);
                        setStatusFilter('All');
                        setSpecialtyFilter('All');
                      }}
                      className={`rounded-sm px-3.5 py-1.5 font-label text-label-sm transition-colors ${
                        leadTab === COLLECTIONS.CONTACT_INQUIRIES
                          ? 'bg-primary-navy text-white'
                          : 'text-text-secondary hover:text-primary-navy'
                      }`}
                    >
                      Contact ({contacts.length})
                    </button>
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5">
                    <div className="relative flex-1 sm:flex-none min-w-[180px]">
                      <Search
                        className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-text-secondary"
                        aria-hidden="true"
                      />
                      <input
                        type="search"
                        placeholder="Search..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full rounded-sm border border-outline bg-white/90 pl-9 pr-3 py-1.5 font-body text-body-sm"
                      />
                    </div>
                    <select
                      aria-label="Filter by status"
                      value={statusFilter}
                      onChange={(e) => setStatusFilter(e.target.value)}
                      className="rounded-sm border border-outline bg-white/90 px-3 py-1.5 font-body text-body-sm"
                    >
                      <option value="All">All Statuses</option>
                      {LEAD_STATUS_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                    {leadTab === COLLECTIONS.CONSULTATIONS && (
                      <select
                        aria-label="Filter by specialty"
                        value={specialtyFilter}
                        onChange={(e) => setSpecialtyFilter(e.target.value)}
                        className="rounded-sm border border-outline bg-white/90 px-3 py-1.5 font-body text-body-sm"
                      >
                        <option value="All">All Specialties</option>
                        {consultationSpecialtyOptions.map((opt) => (
                          <option key={opt.value} value={opt.value}>
                            {opt.label}
                          </option>
                        ))}
                      </select>
                    )}
                  </div>
                </div>

                {dataLoading ? (
                  <div className="flex items-center justify-center gap-3 py-16 text-text-secondary">
                    <Loader2 className="h-5 w-5 animate-spin text-primary-teal" />
                    <span>Loading leads...</span>
                  </div>
                ) : filteredItems.length === 0 ? (
                  <div className="py-16 px-6 text-center flex flex-col items-center gap-2">
                    <Inbox className="h-8 w-8 text-outline-strong" aria-hidden="true" />
                    <p className="font-title text-title-md text-primary-navy">No matching records</p>
                    <p className="font-body text-body-sm text-text-secondary">
                      Submissions from the public website will appear here in real time.
                    </p>
                  </div>
                ) : (
                  <>
                    <div className="hidden md:block overflow-x-auto">
                      <table className="w-full text-left border-collapse">
                        <thead>
                          <tr className="border-b border-outline bg-background-mist/70 font-label text-[11px] uppercase tracking-[0.06em] text-text-secondary">
                            <th className="px-5 py-3">
                              {leadTab === COLLECTIONS.CONSULTATIONS ? 'Company / Contact' : 'Sender'}
                            </th>
                            <th className="px-5 py-3">
                              {leadTab === COLLECTIONS.CONSULTATIONS ? 'Specialty' : 'Subject'}
                            </th>
                            <th className="px-5 py-3">
                              {leadTab === COLLECTIONS.CONSULTATIONS ? 'Revenue' : 'Phone'}
                            </th>
                            <th className="px-5 py-3">Status</th>
                            <th className="px-5 py-3">Submitted</th>
                            <th className="px-5 py-3 text-right">Action</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-outline/70 font-body text-body-sm">
                          {filteredItems.map((item) => (
                            <tr key={item.id} className="hover:bg-white/80 transition-colors">
                              <td className="px-5 py-4">
                                <div className="font-semibold text-primary-navy">
                                  {leadTab === COLLECTIONS.CONSULTATIONS ? item.companyName : item.name}
                                </div>
                                <div className="text-text-secondary text-[13px]">
                                  {leadTab === COLLECTIONS.CONSULTATIONS
                                    ? `${item.firstName} ${item.lastName} • ${item.businessEmail}`
                                    : item.email}
                                </div>
                              </td>
                              <td className="px-5 py-4 text-text-primary">
                                {leadTab === COLLECTIONS.CONSULTATIONS
                                  ? getSpecialtyLabel(item.practiceSpecialty)
                                  : item.subject}
                              </td>
                              <td className="px-5 py-4 text-text-secondary">
                                {leadTab === COLLECTIONS.CONSULTATIONS
                                  ? getRevenueLabel(item.monthlyRevenue)
                                  : item.phone}
                              </td>
                              <td className="px-5 py-4">
                                <span
                                  className={`inline-flex items-center rounded-sm border px-2 py-0.5 font-label text-[12px] ${
                                    LEAD_STATUS_STYLES[item.status || 'New'] || LEAD_STATUS_STYLES.New
                                  }`}
                                >
                                  {item.status || 'New'}
                                </span>
                              </td>
                              <td className="px-5 py-4 text-text-secondary whitespace-nowrap">
                                {formatTimestamp(item.createdAt)}
                              </td>
                              <td className="px-5 py-4 text-right">
                                <button
                                  type="button"
                                  onClick={() => setSelectedLead(item)}
                                  className="font-label text-label-sm text-teal-deep hover:text-primary-navy"
                                >
                                  Manage
                                </button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>

                    <div className="md:hidden divide-y divide-outline/80">
                      {filteredItems.map((item) => (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => setSelectedLead(item)}
                          className="w-full text-left p-4 flex flex-col gap-1.5 hover:bg-white/70 transition-colors"
                        >
                          <div className="flex items-start justify-between gap-2">
                            <span className="font-title text-title-md font-semibold text-primary-navy">
                              {leadTab === COLLECTIONS.CONSULTATIONS ? item.companyName : item.name}
                            </span>
                            <span
                              className={`inline-flex shrink-0 items-center rounded-sm border px-2 py-0.5 font-label text-[11px] ${
                                LEAD_STATUS_STYLES[item.status || 'New'] || LEAD_STATUS_STYLES.New
                              }`}
                            >
                              {item.status || 'New'}
                            </span>
                          </div>
                          <span className="font-body text-body-sm text-text-secondary">
                            {leadTab === COLLECTIONS.CONSULTATIONS
                              ? `${getSpecialtyLabel(item.practiceSpecialty)} • ${getRevenueLabel(item.monthlyRevenue)}`
                              : item.subject}
                          </span>
                          <span className="font-label text-[11px] text-text-secondary">
                            {formatTimestamp(item.createdAt)}
                          </span>
                        </button>
                      ))}
                    </div>
                  </>
                )}
              </section>
            </>
          )}

          {section === 'settings' && (
            <SettingsEditor
              draft={drafts.settings}
              setDraft={setDraftFor('settings')}
              saving={savingDoc}
              dirty={dirtyMap.settings}
              onSave={() => handleSaveDoc('settings')}
              onReset={() => setResetTargetKey('settings')}
              onNotify={notify}
            />
          )}

          {section === 'home' && (
            <HomeEditor
              draft={drafts.home}
              setDraft={setDraftFor('home')}
              saving={savingDoc}
              dirty={dirtyMap.home}
              onSave={() => handleSaveDoc('home')}
              onReset={() => setResetTargetKey('home')}
              onNotify={notify}
            />
          )}

          {section === 'about' && (
            <AboutEditor
              draft={drafts.about}
              setDraft={setDraftFor('about')}
              saving={savingDoc}
              dirty={dirtyMap.about}
              onSave={() => handleSaveDoc('about')}
              onReset={() => setResetTargetKey('about')}
              onNotify={notify}
            />
          )}

          {section === 'services' && (
            <ServicesEditor
              draft={drafts.services}
              setDraft={setDraftFor('services')}
              saving={savingDoc}
              dirty={dirtyMap.services}
              onSave={() => handleSaveDoc('services')}
              onReset={() => setResetTargetKey('services')}
              onNotify={notify}
            />
          )}

          {section === 'whoWeServe' && (
            <SpecialtiesEditor
              draft={drafts.whoWeServe}
              setDraft={setDraftFor('whoWeServe')}
              saving={savingDoc}
              dirty={dirtyMap.whoWeServe}
              onSave={() => handleSaveDoc('whoWeServe')}
              onReset={() => setResetTargetKey('whoWeServe')}
            />
          )}

          {section === 'consultation' && (
            <ConsultationPageEditor
              draft={drafts.consultation}
              setDraft={setDraftFor('consultation')}
              saving={savingDoc}
              dirty={dirtyMap.consultation}
              onSave={() => handleSaveDoc('consultation')}
              onReset={() => setResetTargetKey('consultation')}
            />
          )}

          {section === 'contact' && (
            <ContactPageEditor
              draft={drafts.contact}
              setDraft={setDraftFor('contact')}
              saving={savingDoc}
              dirty={dirtyMap.contact}
              onSave={() => handleSaveDoc('contact')}
              onReset={() => setResetTargetKey('contact')}
            />
          )}

          {section === 'legal' && (
            <LegalEditor
              draft={drafts.legal}
              setDraft={setDraftFor('legal')}
              saving={savingDoc}
              dirty={dirtyMap.legal}
              onSave={() => handleSaveDoc('legal')}
              onReset={() => setResetTargetKey('legal')}
            />
          )}
        </main>
      </div>

      <AdminLeadDetail
        lead={selectedLead}
        type={leadTab}
        onClose={() => setSelectedLead(null)}
        onUpdateStatus={handleUpdateStatus}
        onAddNote={handleAddNote}
        onRequestDelete={(lead) => setDeleteTargetLead(lead)}
      />

      <ConfirmModal
        open={Boolean(deleteTargetLead)}
        title="Delete Lead Permanently?"
        message="This will permanently remove the selected lead record from Cloud Firestore. This action cannot be undone."
        confirmLabel="Delete Lead"
        onCancel={() => setDeleteTargetLead(null)}
        onConfirm={handleConfirmDeleteLead}
      />

      <ConfirmModal
        open={Boolean(resetTargetKey)}
        title="Reset Section to Defaults?"
        message={`This will overwrite the live "${resetTargetKey}" content in Firestore back to the original defaults.`}
        confirmLabel="Reset Section"
        onCancel={() => setResetTargetKey(null)}
        onConfirm={handleConfirmReset}
      />

      {passwordModalOpen && (
        <div
          className="fixed inset-0 z-[90] flex items-center justify-center bg-navy-deep/45 backdrop-blur-sm p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="pwd-modal-title"
        >
          <div className="w-full max-w-md rounded-md border border-white/80 bg-white/95 p-6 shadow-2xl flex flex-col gap-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 id="pwd-modal-title" className="font-headline text-title-lg text-primary-navy">
                  {hasPasswordProvider ? 'Change Admin Password' : 'Set Email/Password Login'}
                </h2>
                <p className="font-body text-body-sm text-text-secondary mt-1">
                  Saved securely (hashed) inside Firebase Authentication for{' '}
                  <span className="font-medium text-primary-navy">{user.email}</span> — never stored in Firestore.
                </p>
              </div>
              <button
                type="button"
                aria-label="Close"
                onClick={() => setPasswordModalOpen(false)}
                className="inline-flex h-8 w-8 items-center justify-center rounded-sm border border-outline text-text-secondary hover:text-primary-navy"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {passwordError && (
              <div
                role="alert"
                className="flex items-start gap-2 rounded-sm border border-error/40 bg-error-container p-3 text-on-error-container font-body text-body-sm"
              >
                <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" aria-hidden="true" />
                <span>{passwordError}</span>
              </div>
            )}

            <form
              onSubmit={async (e) => {
                e.preventDefault();
                if (newPassword.length < 10) {
                  setPasswordError('Password must be at least 10 characters long.');
                  return;
                }
                if (newPassword !== confirmPassword) {
                  setPasswordError('New password and confirmation do not match.');
                  return;
                }
                setPasswordError('');
                setPasswordSaving(true);
                try {
                  await setOrUpdatePassword(newPassword);
                  setPasswordModalOpen(false);
                  setNewPassword('');
                  setConfirmPassword('');
                  notify('success', 'Password saved securely in Firebase Authentication.');
                } catch (err) {
                  if (err?.code === 'auth/requires-recent-login') {
                    setPasswordError(
                      'For security, please sign out, sign back in with Google, and try again.'
                    );
                  } else if (err?.code === 'auth/weak-password') {
                    setPasswordError('Please choose a stronger password.');
                  } else if (err?.code === 'auth/operation-not-allowed') {
                    setPasswordError(
                      'Enable Email/Password sign-in inside Firebase Console -> Authentication -> Sign-in method.'
                    );
                  } else {
                    setPasswordError(err?.message || 'Could not update password.');
                  }
                } finally {
                  setPasswordSaving(false);
                }
              }}
              className="flex flex-col gap-3.5"
            >
              <label className="flex flex-col gap-1">
                <span className="font-label text-label-sm uppercase tracking-[0.06em] text-text-secondary">
                  New Password (min 10 characters)
                </span>
                <input
                  type="password"
                  required
                  minLength={10}
                  autoComplete="new-password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  className="w-full rounded-sm border border-outline bg-white px-3.5 py-2.5 font-body text-body-md text-text-primary focus:border-primary-navy focus:outline-none focus:ring-1 focus:ring-primary-navy"
                />
              </label>

              <label className="flex flex-col gap-1">
                <span className="font-label text-label-sm uppercase tracking-[0.06em] text-text-secondary">
                  Confirm New Password
                </span>
                <input
                  type="password"
                  required
                  minLength={10}
                  autoComplete="new-password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="w-full rounded-sm border border-outline bg-white px-3.5 py-2.5 font-body text-body-md text-text-primary focus:border-primary-navy focus:outline-none focus:ring-1 focus:ring-primary-navy"
                />
              </label>

              <div className="flex items-center justify-end gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => setPasswordModalOpen(false)}
                  className="rounded-sm border border-outline bg-white px-4 py-2 font-label text-label-md text-primary-navy hover:bg-background-mist"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={passwordSaving}
                  className="inline-flex items-center gap-2 rounded-sm bg-primary-navy px-4 py-2 font-label text-label-md text-white hover:bg-teal-deep disabled:opacity-60"
                >
                  {passwordSaving ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                      <span>Saving...</span>
                    </>
                  ) : (
                    <span>Save Password</span>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {!hasPasswordProvider && !dismissPwdBanner && (
        <div className="fixed bottom-4 right-4 z-50 max-w-sm rounded-md border border-primary-teal/40 bg-primary-navy text-white p-4 shadow-xl flex flex-col gap-2">
          <div className="flex items-start justify-between gap-2">
            <span className="font-label text-[13px] font-semibold text-teal-bright">
              Optional: Set a backup password
            </span>
            <button
              type="button"
              aria-label="Dismiss"
              onClick={() => setDismissPwdBanner(true)}
              className="text-navy-soft hover:text-white"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
          <p className="font-body text-[12.5px] text-navy-soft leading-snug">
            You signed in with Google. Set a password now if you also want Email/Password login.
          </p>
          <button
            type="button"
            onClick={() => {
              setPasswordError('');
              setNewPassword('');
              setConfirmPassword('');
              setPasswordModalOpen(true);
            }}
            className="self-start rounded-sm bg-primary-teal px-3 py-1.5 font-label text-[12px] text-white hover:bg-teal-deep"
          >
            Set Password Now
          </button>
        </div>
      )}
    </div>
  );
}
