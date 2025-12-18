import React, { useState, Component, ErrorInfo, ReactNode } from 'react';
import { Header } from './components/layout/Header';
import { ModernDashboard } from './components/ModernDashboard';
import { ScannerPage } from './components/ScannerPage';
import { Dashboard } from './components/Dashboard';
import { MinimalViewPage } from './components/MinimalViewPage';
import { LandingPage } from './components/auth/LandingPage';
import { SignUpPage, SignUpData } from './components/auth/SignUpPage';
import { LoginPage } from './components/auth/LoginPage';
import { ToastContainer, ToastProps } from './components/ui/Toast';
import { StatusChip } from './components/ui/StatusChip';
import { mockUsers, mockColleges, mockViolationTypes, mockSanctions, mockStudents, mockViolations, mockTickets, mockAppeals, Violation } from './data/mockData';
import { motion } from 'motion/react';
import { User, Building2, GraduationCap, AlertTriangle, FileText, MessageSquare, Scale, ShieldAlert } from 'lucide-react';

class ErrorBoundary extends Component<{ children: ReactNode }, { hasError: boolean; error: Error | null }> {
  constructor(props: { children: ReactNode }) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: Error) {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error("Uncaught error:", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="p-8 text-red-600 bg-red-50 min-h-screen flex flex-col items-center justify-center">
          <h1 className="text-2xl font-bold mb-4">Something went wrong.</h1>
          <pre className="bg-white p-4 rounded shadow text-sm overflow-auto max-w-full border border-red-200">
            {this.state.error?.toString()}
          </pre>
          <button 
            className="mt-4 px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700"
            onClick={() => window.location.reload()}
          >
            Reload Page
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}

type MainView = 'dashboard' | 'scanner';
type AuthView = 'landing' | 'login' | 'authenticated';

export default function App() {
  return (
    <ErrorBoundary>
      <AppContent />
    </ErrorBoundary>
  );
}

function AppContent() {
  const [authView, setAuthView] = useState<AuthView>('landing');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userEmail, setUserEmail] = useState('');
  const [mainView, setMainView] = useState<MainView>('dashboard');
  const [activeTab, setActiveTab] = useState('home');
  const [toasts, setToasts] = useState<ToastProps[]>([]);
  const [violations, setViolations] = useState<Violation[]>(mockViolations);
  const [newestViolationId, setNewestViolationId] = useState<string | null>(null);

  const handleLogin = (email: string, password: string) => {
    setIsAuthenticated(true);
    setUserEmail(email);
    setAuthView('authenticated');
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setUserEmail('');
    setActiveTab('home');
    setAuthView('landing');
    showToast('Logged out successfully', 'info');
  };

  const addViolation = (newViolation: Violation) => {
    setViolations(prev => [newViolation, ...prev]);
    setNewestViolationId(newViolation.id);
    showToast('Violation recorded successfully!', 'success');
    
    // Clear the newest violation highlight after 3 seconds
    setTimeout(() => {
      setNewestViolationId(null);
    }, 3000);
  };

  const showToast = (message: string, type: 'success' | 'error' | 'warning' | 'info') => {
    const id = `toast-${Date.now()}`;
    setToasts([...toasts, { id, message, type, onClose: removeToast }]);
  };

  const removeToast = (id: string) => {
    setToasts(toasts.filter(toast => toast.id !== id));
  };

  const getPageTitle = () => {
    const titles: Record<string, { title: string; subtitle: string }> = {
      home: { title: 'Dashboard', subtitle: 'Select a module to manage' },
      dashboard: { title: 'System Overview', subtitle: 'Violation & ticketing summary' },
      users: { title: 'Users', subtitle: 'Manage system administrators and staff' },
      colleges: { title: 'Colleges', subtitle: 'Manage university colleges and departments' },
      students: { title: 'Students', subtitle: 'Manage student records and information' },
      'violation-types': { title: 'Violation Types', subtitle: 'Define and manage violation categories' },
      violations: { title: 'Violations', subtitle: 'Track and manage student violations' },
      tickets: { title: 'Tickets', subtitle: 'View and manage issued violation tickets' },
      appeals: { title: 'Appeals', subtitle: 'Review and process violation appeals' },
      sanctions: { title: 'Sanctions', subtitle: 'Manage disciplinary sanctions' }
    };
    return titles[activeTab] || { title: 'CSU Violation System', subtitle: '' };
  };

  const handleNavigate = (tab: string) => {
    setActiveTab(tab);
  };

  const renderContent = () => {
    // Show card navigation on home
    if (activeTab === 'home') {
      if (mainView === 'scanner') {
        return (
          <ScannerPage 
            onNavigateToDashboard={() => {
              setMainView('dashboard');
              setActiveTab('violations');
            }} 
            onAddViolation={addViolation}
          />
        );
      }
      return (
        <ModernDashboard 
          activeTab={activeTab}
          onNavigate={handleNavigate}
          userName="Admin User"
          userRole="System Administrator"
        />
      );
    }

    switch (activeTab) {
      case 'dashboard':
        return <Dashboard onNavigate={setActiveTab} />;
      
      case 'students':
        return (
          <MinimalViewPage 
            title="Students"
            data={mockStudents}
            primaryField="studentNumber"
            primaryLabel="Student Number"
            getSecondaryText={(item) => `${item.firstName} ${item.lastName}`}
            icon={GraduationCap}
            columns={[
              { key: 'studentNumber', label: 'Student Number' },
              { key: 'firstName', label: 'First Name' },
              { key: 'lastName', label: 'Last Name' },
              { key: 'middleName', label: 'Middle Name' },
              { key: 'college', label: 'College' },
              { key: 'program', label: 'Program' },
              { key: 'yearLevel', label: 'Year Level' },
              { key: 'email', label: 'Email' },
              { key: 'contactNumber', label: 'Contact Number' },
              { key: 'status', label: 'Status', render: (item) => <StatusChip status={item.status} /> }
            ]}
          />
        );
      
      case 'violations':
        return (
          <MinimalViewPage 
            title="Violations"
            data={violations}
            primaryField="studentName"
            primaryLabel="Student"
            getSecondaryText={(item) => item.violationType}
            icon={AlertTriangle}
            highlightItemId={newestViolationId}
            columns={[
              { key: 'studentName', label: 'Student Name' },
              { key: 'violationType', label: 'Violation Type' },
              { key: 'description', label: 'Description' },
              { key: 'dateOccurred', label: 'Date Occurred' },
              { key: 'location', label: 'Location' },
              { key: 'reportedBy', label: 'Reported By' },
              { key: 'category', label: 'Category', render: (item) => (
                <span className={`px-3 py-1 rounded-full text-xs ${
                  item.category === 'minor' ? 'bg-blue-100 text-blue-800' :
                  item.category === 'major' ? 'bg-orange-100 text-orange-800' :
                  'bg-red-100 text-red-800'
                }`}>
                  {item.category}
                </span>
              )},
              { key: 'status', label: 'Status', render: (item) => <StatusChip status={item.status} /> }
            ]}
          />
        );
      
      case 'tickets':
        return (
          <MinimalViewPage 
            title="Tickets"
            data={mockTickets}
            primaryField="studentName"
            primaryLabel="Student"
            getSecondaryText={(item) => `Ticket: ${item.ticketNumber}`}
            icon={FileText}
            columns={[
              { key: 'ticketNumber', label: 'Ticket Number' },
              { key: 'studentName', label: 'Student Name' },
              { key: 'violationType', label: 'Violation Type' },
              { key: 'issuedDate', label: 'Issued Date' },
              { key: 'dueDate', label: 'Due Date' },
              { key: 'issuedBy', label: 'Issued By' },
              { key: 'status', label: 'Status', render: (item) => <StatusChip status={item.status} /> }
            ]}
          />
        );
      
      case 'appeals':
        return (
          <MinimalViewPage 
            title="Appeals"
            data={mockAppeals}
            primaryField="studentName"
            primaryLabel="Student"
            getSecondaryText={(item) => `Appeal: ${item.appealNumber}`}
            icon={MessageSquare}
            columns={[
              { key: 'appealNumber', label: 'Appeal Number' },
              { key: 'studentName', label: 'Student Name' },
              { key: 'violationType', label: 'Violation Type' },
              { key: 'reason', label: 'Reason for Appeal' },
              { key: 'submittedDate', label: 'Submitted Date' },
              { key: 'reviewedBy', label: 'Reviewed By' },
              { key: 'reviewedDate', label: 'Reviewed Date' },
              { key: 'status', label: 'Status', render: (item) => <StatusChip status={item.status} /> }
            ]}
          />
        );
      
      case 'users':
        return (
          <MinimalViewPage
            title="Users"
            data={mockUsers}
            primaryField="name"
            primaryLabel="User Name"
            getSecondaryText={(item) => item.role}
            icon={User}
            columns={[
              { key: 'name', label: 'Full Name' },
              { key: 'email', label: 'Email Address' },
              { key: 'role', label: 'Role', render: (item) => <span className="capitalize">{item.role}</span> },
              { key: 'college', label: 'College Assignment' },
              { key: 'status', label: 'Status', render: (item) => <StatusChip status={item.status} /> },
              { key: 'createdAt', label: 'Account Created' }
            ]}
          />
        );
      
      case 'colleges':
        return (
          <MinimalViewPage
            title="Colleges"
            data={mockColleges}
            primaryField="name"
            primaryLabel="College Name"
            getSecondaryText={(item) => `${item.code} • ${item.studentCount} students`}
            icon={Building2}
            columns={[
              { key: 'code', label: 'College Code' },
              { key: 'name', label: 'Full Name' },
              { key: 'dean', label: 'Dean' },
              { key: 'contactEmail', label: 'Contact Email' },
              { key: 'studentCount', label: 'Total Students' },
              { key: 'status', label: 'Status', render: (item) => <StatusChip status={item.status} /> }
            ]}
          />
        );
      
      case 'violation-types':
        return (
          <MinimalViewPage
            title="Violation Types"
            data={mockViolationTypes}
            primaryField="name"
            primaryLabel="Violation Name"
            getSecondaryText={(item) => `${item.code} • ${item.category}`}
            icon={ShieldAlert}
            columns={[
              { key: 'code', label: 'Violation Code' },
              { key: 'name', label: 'Violation Name' },
              { key: 'description', label: 'Description' },
              { key: 'category', label: 'Category', render: (item) => (
                <span className={`px-3 py-1 rounded-full text-xs ${
                  item.category === 'minor' ? 'bg-blue-100 text-blue-800' :
                  item.category === 'major' ? 'bg-orange-100 text-orange-800' :
                  'bg-red-100 text-red-800'
                }`}>
                  {item.category}
                </span>
              )},
              { key: 'severity', label: 'Severity Level', render: (item) => (
                <span className={`px-3 py-1 rounded-full text-xs ${
                  item.severity <= 3 ? 'bg-blue-100 text-blue-800' :
                  item.severity <= 6 ? 'bg-orange-100 text-orange-800' :
                  'bg-red-100 text-red-800'
                }`}>
                  {item.severity}/10
                </span>
              )},
              { key: 'defaultSanction', label: 'Default Sanction' },
              { key: 'status', label: 'Status', render: (item) => <StatusChip status={item.status} /> }
            ]}
          />
        );
      
      case 'sanctions':
        return (
          <MinimalViewPage
            title="Sanctions"
            data={mockSanctions}
            primaryField="studentName"
            primaryLabel="Student"
            getSecondaryText={(item) => item.sanctionType}
            icon={Scale}
            columns={[
              { key: 'studentName', label: 'Student Name' },
              { key: 'sanctionType', label: 'Sanction Type' },
              { key: 'description', label: 'Description' },
              { key: 'startDate', label: 'Start Date' },
              { key: 'endDate', label: 'End Date' },
              { key: 'imposedBy', label: 'Imposed By' },
              { key: 'status', label: 'Status', render: (item) => <StatusChip status={item.status} /> }
            ]}
          />
        );
      
      default:
        return (
          <ModernDashboard 
            activeTab={activeTab}
            onNavigate={handleNavigate}
            userName="Admin User"
            userRole="System Administrator"
          />
        );
    }
  };

  const { title, subtitle } = getPageTitle();
  const isHomePage = activeTab === 'home';

  // Always show landing page if not authenticated (unless on login)
  // Show landing page or login if not authenticated
  if (!isAuthenticated && authView !== 'landing' && authView !== 'login') {
    // Force landing page if somehow not authenticated
    return (
      <>
        <LandingPage onSignIn={() => setAuthView('login')} />
        <ToastContainer toasts={toasts} onClose={removeToast} />
      </>
    );
  }

  if (authView === 'landing') {
    return (
      <>
        <LandingPage onSignIn={() => setAuthView('login')} />
        <ToastContainer toasts={toasts} onClose={removeToast} />
      </>
    );
  } else if (authView === 'login') {
    return (
      <>
        <LoginPage onLogin={handleLogin} showToast={showToast} />
        <ToastContainer toasts={toasts} onClose={removeToast} />
      </>
    );
  }

  // If somehow not authenticated but got past the checks above, show landing page
  if (!isAuthenticated) {
    return (
      <>
        <LandingPage onSignIn={() => setAuthView('login')} />
        <ToastContainer toasts={toasts} onClose={removeToast} />
      </>
    );
  }

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-[#F7F7F7] via-white to-[#E8F5F0]">
      {/* Main Content - Full Width */}
      <div className="flex-1 flex flex-col">
        {/* Modern Pill Tab Navigation - Only show on home page */}
        {isHomePage && (
          <div className="sticky top-0 z-50 bg-white/80 backdrop-blur-lg border-b border-[var(--gray-200)] shadow-sm">
            <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 py-3 sm:py-4">
              <div className="flex items-center justify-between">
                <motion.div 
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4 }}
                  className="flex justify-center flex-1"
                >
                  <div className="inline-flex bg-[#E8F5F0] rounded-full p-1 sm:p-1.5 shadow-sm w-full sm:w-auto max-w-md">
                    <button
                      onClick={() => setMainView('dashboard')}
                      className={`
                        flex-1 sm:flex-none relative px-6 sm:px-8 py-2 sm:py-2.5 rounded-full transition-all duration-300 ease-out text-sm sm:text-base
                        ${mainView === 'dashboard' 
                          ? 'bg-gradient-to-br from-[#0A3D2E] to-[#0D3B2E] text-white shadow-lg shadow-[#0A3D2E]/30' 
                          : 'text-[#0A3D2E] hover:bg-white/60'
                        }
                      `}
                    >
                      <span className="relative z-10">Dashboard</span>
                    </button>
                    <button
                      onClick={() => setMainView('scanner')}
                      className={`
                        flex-1 sm:flex-none relative px-6 sm:px-8 py-2 sm:py-2.5 rounded-full transition-all duration-300 ease-out text-sm sm:text-base
                        ${mainView === 'scanner' 
                          ? 'bg-gradient-to-br from-[#0A3D2E] to-[#0D3B2E] text-white shadow-lg shadow-[#0A3D2E]/30' 
                          : 'text-[#0A3D2E] hover:bg-white/60'
                        }
                      `}
                    >
                      <span className="relative z-10">Scanner</span>
                    </button>
                  </div>
                </motion.div>
                
                {/* Logout button on home page */}
                <button
                  onClick={handleLogout}
                  className="hidden sm:flex items-center gap-2 px-4 py-2 text-[var(--gray-600)] hover:bg-[var(--gray-100)] rounded-xl transition-colors text-sm"
                  title="Sign Out"
                >
                  <User className="w-4 h-4" />
                  <span className="max-w-[100px] truncate text-xs">{userEmail}</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {!isHomePage && <Header title={title} subtitle={subtitle} onHomeClick={() => setActiveTab('home')} onLogout={handleLogout} userEmail={userEmail} />}
        
        <main className={isHomePage ? '' : ''}>
          {renderContent()}
        </main>
      </div>

      {/* Toast Notifications */}
      <ToastContainer toasts={toasts} onClose={removeToast} />
    </div>
  );
}