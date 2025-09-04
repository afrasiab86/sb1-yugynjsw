import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Scale, Users, User, ArrowRight } from 'lucide-react';

interface RoleSelectionProps {
  user: any;
  onRoleSelect: (role: 'client' | 'lawyer') => void;
}

const RoleSelection: React.FC<RoleSelectionProps> = ({ user, onRoleSelect }) => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const handleRoleSelection = async (role: 'client' | 'lawyer') => {
    setLoading(true);
    
    if (role === 'client') {
      onRoleSelect(role);
      navigate('/client-dashboard');
    } else {
      navigate('/lawyer-onboarding');
    }
    
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900 text-white flex items-center justify-center p-6">
      <div className="max-w-4xl w-full">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center mb-6">
            <Scale className="w-16 h-16 text-emerald-400" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Choose Your Role</h1>
          <p className="text-xl text-blue-200">
            How would you like to use Lawsyde?
          </p>
        </div>

        {/* Role Selection Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Client Card */}
          <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20 hover:bg-white/15 transition-all duration-300 transform hover:scale-105">
            <div className="text-center">
              <div className="bg-gradient-to-br from-emerald-400 to-teal-500 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                <Users className="w-10 h-10 text-white" />
              </div>
              <h2 className="text-2xl font-bold mb-4">I'm a Client</h2>
              <p className="text-blue-200 mb-8 leading-relaxed">
                Find and book appointments with qualified lawyers worldwide
              </p>
              <ul className="text-left text-blue-200 mb-8 space-y-2">
                <li>• Browse verified lawyers</li>
                <li>• Book consultations</li>
                <li>• Track your cases</li>
                <li>• Secure messaging</li>
              </ul>
              <button
                onClick={() => handleRoleSelection('client')}
                disabled={loading}
                className="w-full bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white py-4 rounded-xl font-bold transition-all duration-300 flex items-center justify-center disabled:opacity-50"
              >
                {loading ? 'Setting up...' : (
                  <>
                    Continue as Client
                    <ArrowRight className="ml-2 w-5 h-5" />
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Lawyer Card */}
          <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20 hover:bg-white/15 transition-all duration-300 transform hover:scale-105">
            <div className="text-center">
              <div className="bg-gradient-to-br from-amber-400 to-orange-500 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                <User className="w-10 h-10 text-white" />
              </div>
              <h2 className="text-2xl font-bold mb-4">I'm a Lawyer</h2>
              <p className="text-blue-200 mb-8 leading-relaxed">
                Manage your practice and connect with clients globally
              </p>
              <ul className="text-left text-blue-200 mb-8 space-y-2">
                <li>• Manage your profile</li>
                <li>• Set availability</li>
                <li>• Handle consultations</li>
                <li>• Track earnings</li>
              </ul>
              <button
                onClick={() => handleRoleSelection('lawyer')}
                disabled={loading}
                className="w-full bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-500 hover:to-orange-500 text-white py-4 rounded-xl font-bold transition-all duration-300 flex items-center justify-center disabled:opacity-50"
              >
                {loading ? 'Setting up...' : (
                  <>
                    Continue as Lawyer
                    <ArrowRight className="ml-2 w-5 h-5" />
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Back to Home */}
        <div className="text-center mt-8">
          <button
            onClick={() => navigate('/')}
            className="text-blue-300 hover:text-blue-200 font-medium"
          >
            ← Back to Home
          </button>
        </div>
      </div>
    </div>
  );
};

export default RoleSelection;