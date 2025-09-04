import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Scale } from 'lucide-react';

// Error boundary for better error handling
class ErrorBoundary extends React.Component<{children: React.ReactNode}, {hasError: boolean}> {
  constructor(props: {children: React.ReactNode}) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error: Error) {
    return { hasError: true };
  }

  componentDidCatch(error: Error, errorInfo: any) {
    console.error('App Error:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900 flex items-center justify-center text-white p-6">
          <div className="text-center">
            <Scale className="w-16 h-16 text-emerald-400 mx-auto mb-6" />
            <h1 className="text-3xl font-bold mb-4">Lawsyde</h1>
            <p className="text-blue-200 mb-6">Loading application...</p>
            <button 
              onClick={() => window.location.reload()} 
              className="bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 px-6 py-3 rounded-xl font-bold transition-all duration-300 transform hover:scale-105"
            >
              Refresh Application
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

import LandingPage from './pages/LandingPage';
import AuthPage from './pages/AuthPage';
import RoleSelection from './pages/RoleSelection';
import ClientDashboard from './pages/ClientDashboard';
import LawyerDashboard from './pages/LawyerDashboard';
import LawyerOnboarding from './components/LawyerOnboarding';
import TestPage from './pages/TestPage';
import { 
  supabase, 
  signIn, 
  signUp, 
  signOut, 
  createProfile, 
  getUserProfile,
  getLawyerByEmail,
  fetchAllLawyers
} from './lib/supabase';

function App() {
  const [user, setUser] = useState<any>(null);
  const [userProfile, setUserProfile] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [authLoading, setAuthLoading] = useState(false);
  const [error, setError] = useState('');
  const [dbLawyers, setDbLawyers] = useState<any[]>([]);
  const [initError, setInitError] = useState<string | null>(null);
  const [appReady, setAppReady] = useState(false);

  useEffect(() => {
    const init = async () => {
      try {
        console.log('Starting app initialization...');
        await initializeAuth();
        console.log('Auth initialized');
        await loadLawyers();
        console.log('Lawyers loaded');
        setAppReady(true);
      } catch (error: any) {
        console.error('App initialization error:', error);
        setInitError(error.message);
        // Still mark app as ready even if there are errors
        setAppReady(true);
      }
    };
    init();
  }, []);

  const loadLawyers = async () => {
    try {
      console.log('Loading lawyers from database...');
      const result = await fetchAllLawyers();
      const { data, error } = result;
      if (!error && data) {
        setDbLawyers(data);
        console.log('Loaded lawyers from database:', data);
      } else {
        console.log('No lawyers found in database or error occurred:', error);
        setDbLawyers([]);
      }
    } catch (error) {
      console.error('Database connection failed:', error);
      setDbLawyers([]);
    }
  };

  const initializeAuth = async () => {
    try {
      console.log('Initializing auth...');
      
      // Check for existing session
      const { data: { session }, error: sessionError } = await supabase.auth.getSession();
      
      if (sessionError) {
        console.error('Session error:', sessionError);
        // Don't block app initialization for session errors
        setUser(null);
        setUserProfile(null);
        return;
      }
      
      if (session?.user) {
        console.log('Found existing session for:', session.user.email);
        setUser(session.user);
        await loadUserProfile(session.user);
      } else {
        console.log('No existing session found');
      }
      
      // Listen for auth changes
      const { data: { subscription } } = supabase.auth.onAuthStateChange(async (event, session) => {
        console.log('Auth state changed:', event, session?.user?.email);
        
        if (session?.user) {
          setUser(session.user);
          await loadUserProfile(session.user);
        } else {
          setUser(null);
          setUserProfile(null);
        }
      });

      return () => subscription.unsubscribe();
    } catch (error) {
      console.error('Auth initialization error:', error);
      // Don't block the app if auth fails
      setUser(null);
      setUserProfile(null);
    }
  };

  const loadUserProfile = async (authUser: any) => {
    try {
      console.log('Loading profile for:', authUser.email);
      
      // Check if this is one of our Athens lawyers
      const lawyerData = getLawyerByEmail(authUser.email);
      if (lawyerData) {
        console.log('Found Athens lawyer:', lawyerData.full_name);
        
        // Check if profile exists in database
        const { data: existingProfile } = await getUserProfile(authUser.id);
        
        if (!existingProfile) {
          // Create profile for lawyer
          await createProfile({
            id: authUser.id,
            full_name: lawyerData.full_name,
            email: authUser.email,
            role: 'lawyer',
            phone: lawyerData.phone
          });
        }
        
        // Set complete lawyer profile
        setUserProfile({
          id: authUser.id,
          full_name: lawyerData.full_name,
          email: authUser.email,
          role: 'lawyer',
          phone: lawyerData.phone,
          ...lawyerData
        });
        return;
      }

      // Check for regular user profile
      const { data: profileData, error } = await getUserProfile(authUser.id);
      
      if (profileData && !error) {
        console.log('Found user profile:', profileData);
        setUserProfile(profileData);
      } else {
        console.log('No profile found, needs role selection');
        setUserProfile(null);
      }
    } catch (error) {
      console.error('Error loading user profile:', error);
      setUserProfile(null);
    }
  };

  const handleAuth = async (email: string, password: string, fullName?: string, isSignUp?: boolean) => {
    setAuthLoading(true);
    setError('');
    
    try {
      if (isSignUp && fullName) {
        console.log('Attempting sign up for:', email);
        const { data, error } = await signUp(email, password, fullName);
        if (error) {
          console.error('Sign up error:', error);
          setError(error.message);
          setAuthLoading(false);
          return;
        }
        
        if (data.user) {
          console.log('Sign up successful:', data.user.email);
          setUser(data.user);
          await loadUserProfile(data.user);
        }
      } else {
        console.log('Attempting sign in for:', email);
        const { data, error } = await signIn(email, password);
        if (error) {
          console.error('Sign in error:', error);
          setError(error.message);
          setAuthLoading(false);
          return;
        }
        
        if (data.user) {
          console.log('Sign in successful:', data.user.email);
          setUser(data.user);
          await loadUserProfile(data.user);
        }
      }
    } catch (error: any) {
      console.error('Auth error:', error);
      setError('Authentication failed. Please try again.');
    }
    
    setAuthLoading(false);
  };

  const handleRoleSelect = async (role: 'client' | 'lawyer') => {
    if (!user) return;
    
    try {
      const profileData = {
        id: user.id,
        full_name: user.user_metadata?.full_name || user.email?.split('@')[0] || 'User',
        role: role,
        email: user.email || ''
      };
      
      const { data, error } = await createProfile(profileData);
      if (error) {
        console.error('Error creating profile:', error);
        alert('Error creating profile. Please try again.');
        return;
      }
      
      setUserProfile(data || profileData);
    } catch (error) {
      console.error('Role selection error:', error);
      alert('Error setting up profile. Please try again.');
    }
  };

  const handleLawyerOnboardingComplete = async (lawyerData: any) => {
    setUserProfile({ ...lawyerData, role: 'lawyer' });
  };

  const handleSignOut = async () => {
    try {
      await signOut();
      setUser(null);
      setUserProfile(null);
    } catch (error) {
      console.error('Sign out error:', error);
    }
  };

  // Show loading screen until app is ready
  if (!appReady) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900 flex items-center justify-center p-6">
        <div className="text-center">
          <Scale className="w-16 h-16 text-emerald-400 mx-auto mb-6 animate-pulse" />
          <h1 className="text-3xl font-bold text-white mb-4">Lawsyde</h1>
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-emerald-400 mx-auto mb-4"></div>
          <p className="text-blue-200 text-lg">Connecting to legal network...</p>
          {initError && (
            <div className="mt-4 p-4 bg-red-500/20 border border-red-400/30 rounded-xl max-w-md mx-auto">
              <p className="text-red-200 text-sm">Connection issue detected. App will continue with limited functionality.</p>
              <button 
                onClick={() => window.location.reload()} 
                className="mt-2 bg-red-600 hover:bg-red-500 px-4 py-2 rounded-lg text-sm font-bold transition-colors"
              >
                Retry
              </button>
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <ErrorBoundary>
      <Router>
        <Routes>
          {/* Public routes */}
          <Route path="/" element={<LandingPage />} />
          <Route 
            path="/auth" 
            element={
              user && userProfile ? (
                userProfile.role === 'lawyer' ? (
                  <Navigate to="/lawyer-dashboard" replace />
                ) : (
                  <Navigate to="/client-dashboard" replace />
                )
              ) : (
                <AuthPage onAuth={handleAuth} loading={authLoading} error={error} />
              )
            } 
          />
          
          {/* Protected routes */}
          <Route 
            path="/role-selection" 
            element={
              user ? (
                userProfile ? (
                  userProfile.role === 'lawyer' ? (
                    <Navigate to="/lawyer-dashboard" replace />
                  ) : (
                    <Navigate to="/client-dashboard" replace />
                  )
                ) : (
                  <RoleSelection user={user} onRoleSelect={handleRoleSelect} />
                )
              ) : (
                <Navigate to="/auth" replace />
              )
            } 
          />
          
          {/* OAuth callback route */}
          <Route 
            path="/auth/callback" 
            element={
              user ? (
                userProfile ? (
                  userProfile.role === 'lawyer' ? (
                    <Navigate to="/lawyer-dashboard" replace />
                  ) : (
                    <Navigate to="/client-dashboard" replace />
                  )
                ) : (
                  <Navigate to="/role-selection" replace />
                )
              ) : (
                <Navigate to="/auth" replace />
              )
            } 
          />
          
          <Route 
            path="/lawyer-onboarding" 
            element={
              user && !userProfile ? (
                <LawyerOnboarding 
                  user={user} 
                  onComplete={handleLawyerOnboardingComplete}
                />
              ) : user && userProfile?.role === 'lawyer' ? (
                <Navigate to="/lawyer-dashboard" replace />
              ) : (
                <Navigate to="/auth" replace />
              )
            } 
          />
          
          <Route 
            path="/client-dashboard" 
            element={
              user && userProfile?.role === 'client' ? (
                <ClientDashboard 
                  user={user} 
                  userProfile={userProfile} 
                  onSignOut={handleSignOut}
                  lawyers={dbLawyers}
                />
              ) : user && !userProfile ? (
                <Navigate to="/role-selection" replace />
              ) : (
                <Navigate to="/auth" replace />
              )
            } 
          />
          
          <Route 
            path="/lawyer-dashboard" 
            element={
              user && userProfile?.role === 'lawyer' ? (
                <LawyerDashboard 
                  user={user} 
                  userProfile={userProfile} 
                  onSignOut={handleSignOut} 
                />
              ) : user && !userProfile ? (
                <Navigate to="/role-selection" replace />
              ) : (
                <Navigate to="/auth" replace />
              )
            } 
          />
          
          {/* Catch all */}
          <Route path="/test" element={<TestPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Router>
    </ErrorBoundary>
  );
}

export default App;