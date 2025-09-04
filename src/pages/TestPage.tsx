import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Scale, ArrowLeft } from 'lucide-react';
import TestComponent from '../components/TestComponent';

const TestPage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900 text-white p-6">
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-emerald-500/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-blue-500/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>

      <div className="relative z-10">
        {/* Header */}
        <nav className="flex items-center justify-between mb-8">
          <div className="flex items-center">
            <Scale className="w-8 h-8 text-white mr-3" />
            <span className="text-2xl font-bold">Lawsyde</span>
            <span className="ml-2 text-xs bg-gradient-to-r from-purple-400 to-pink-400 px-3 py-1 rounded-full text-black font-semibold">
              TESTING
            </span>
          </div>
          <button
            onClick={() => navigate('/')}
            className="flex items-center text-blue-300 hover:text-blue-200 font-medium transition-colors"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Home
          </button>
        </nav>

        {/* Test Component */}
        <TestComponent />
      </div>
    </div>
  );
};

export default TestPage;