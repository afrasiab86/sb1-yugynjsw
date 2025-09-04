import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Scale, ArrowRight, Users, CheckCircle, Brain, Star, Globe, Shield, Zap, Clock, Phone, MessageCircle, Video, MapPin, Award, TrendingUp } from 'lucide-react';

const LandingPage: React.FC = () => {
  const navigate = useNavigate();
  const [onlineLawyers, setOnlineLawyers] = useState(6);
  const [totalCases, setTotalCases] = useState(9561);
  const [avgResponse, setAvgResponse] = useState('< 30 sec');

  useEffect(() => {
    // Simulate real-time stats updates
    const interval = setInterval(() => {
      setOnlineLawyers(prev => Math.max(4, Math.min(6, prev + (Math.random() > 0.5 ? 1 : -1))));
      setTotalCases(prev => prev + Math.floor(Math.random() * 3));
      
      const responses = ['< 10 sec', '< 15 sec', '< 30 sec', '< 45 sec'];
      setAvgResponse(responses[Math.floor(Math.random() * responses.length)]);
    }, 8000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900 text-white overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-emerald-500/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-blue-500/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse delay-2000"></div>
        
        {/* Floating particles */}
        <div className="absolute top-20 left-20 w-2 h-2 bg-emerald-400 rounded-full animate-bounce delay-300"></div>
        <div className="absolute top-40 right-32 w-1 h-1 bg-teal-400 rounded-full animate-bounce delay-700"></div>
        <div className="absolute bottom-32 left-1/3 w-1.5 h-1.5 bg-blue-400 rounded-full animate-bounce delay-1000"></div>
      </div>

      {/* Header */}
      <nav className="relative z-50 flex items-center justify-between p-6 backdrop-blur-md bg-slate-900/40 border-b border-white/10">
        <div className="flex items-center">
          <Scale className="w-8 h-8 text-white mr-3" />
          <span className="text-2xl font-bold">Lawsyde</span>
          <span className="ml-2 text-xs bg-gradient-to-r from-green-400 to-blue-400 px-3 py-1 rounded-full text-black font-semibold animate-pulse">
            GLOBAL NETWORK
          </span>
        </div>
        <div className="flex items-center space-x-4 relative z-50">
          <button
            onClick={(e) => {
              e.stopPropagation();
              console.log("Sign In clicked");
              window.location.href = "/auth";
            }}
            className="bg-slate-700/90 hover:bg-slate-600/90 text-white hover:text-emerald-300 px-6 py-3 rounded-xl font-bold transition-all duration-300 border-2 border-slate-500/50 hover:border-emerald-400/60 shadow-lg hover:shadow-emerald-400/30 backdrop-blur-sm transform hover:scale-105"
            style={{ zIndex: 9999 }}
          >
            Sign In
          </button>
          
          <button
            onClick={(e) => {
              e.stopPropagation();
              console.log("Get Started clicked");
              window.location.href = "/auth";
            }}
            className="bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white px-8 py-3 rounded-xl font-bold transition-all duration-300 border-2 border-emerald-400/40 hover:border-emerald-300/70 shadow-xl hover:shadow-emerald-400/50 transform hover:scale-110 backdrop-blur-sm"
            style={{ zIndex: 9999 }}
          >
            Get Started
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-6 py-20">
        <div className="text-center max-w-6xl mx-auto">
          {/* AI Badge */}
          <div className="inline-flex items-center bg-gradient-to-r from-emerald-500/20 to-teal-500/20 backdrop-blur-sm border border-emerald-300/30 rounded-full px-8 py-4 mb-8 animate-fade-in-up">
            <Brain className="w-6 h-6 text-emerald-300 mr-3 animate-pulse" />
            <span className="text-emerald-200 font-bold text-lg">REAL-TIME LEGAL NETWORK</span>
            <Zap className="w-5 h-5 text-yellow-300 ml-3 animate-bounce" />
          </div>
          
          {/* Main Headline */}
          <h1 className="text-5xl md:text-7xl font-bold mb-8 leading-tight animate-fade-in-up-delay">
            Connect with Top Lawyers
            <br />
            <span className="bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-400 bg-clip-text text-transparent">
              Worldwide
            </span>
          </h1>
          
          <p className="text-xl md:text-2xl text-blue-200 mb-12 max-w-4xl mx-auto leading-relaxed animate-fade-in-up-delay">
            Instant connections with qualified lawyers globally. Starting with Athens' top specialists in immigration and corporate law.
          </p>

          {/* Live Stats */}
          <div className="flex justify-center items-center space-x-8 mb-12 animate-fade-in-up-delay">
            <div className="flex items-center bg-white/10 backdrop-blur-sm rounded-full px-6 py-3 border border-white/30">
              <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse mr-3"></div>
              <span className="text-white font-semibold">{onlineLawyers} Lawyers Online</span>
            </div>
            <div className="flex items-center bg-white/10 backdrop-blur-sm rounded-full px-6 py-3 border border-white/30">
              <Clock className="w-4 h-4 text-emerald-300 mr-2" />
              <span className="text-white font-semibold">{avgResponse} response</span>
            </div>
            <div className="flex items-center bg-white/10 backdrop-blur-sm rounded-full px-6 py-3 border border-white/30">
              <TrendingUp className="w-4 h-4 text-blue-300 mr-2" />
              <span className="text-white font-semibold">{totalCases.toLocaleString()} cases</span>
            </div>
          </div>

          {/* Contact Methods */}
          <div className="flex flex-wrap justify-center gap-4 mb-12 animate-fade-in-up-delay">
            <div className="bg-white/15 backdrop-blur-sm rounded-full px-6 py-3 border border-white/30 flex items-center hover:bg-white/20 transition-colors">
              <Phone className="w-4 h-4 text-blue-300 mr-2" />
              <span className="text-white font-semibold">Instant Calls</span>
            </div>
            <div className="bg-white/15 backdrop-blur-sm rounded-full px-6 py-3 border border-white/30 flex items-center hover:bg-white/20 transition-colors">
              <MessageCircle className="w-4 h-4 text-green-300 mr-2" />
              <span className="text-white font-semibold">WhatsApp</span>
            </div>
            <div className="bg-white/15 backdrop-blur-sm rounded-full px-6 py-3 border border-white/30 flex items-center hover:bg-white/20 transition-colors">
              <Video className="w-4 h-4 text-purple-300 mr-2" />
              <span className="text-white font-semibold">Video Calls</span>
            </div>
            <div className="bg-white/15 backdrop-blur-sm rounded-full px-6 py-3 border border-white/30 flex items-center hover:bg-white/20 transition-colors">
              <MapPin className="w-4 h-4 text-orange-300 mr-2" />
              <span className="text-white font-semibold">On-site Visits</span>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-6 mb-16 animate-fade-in-up-delay">
            <button 
              onClick={() => navigate('/auth')}
              className="bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white px-12 py-5 rounded-xl text-xl font-bold transition-all duration-300 flex items-center justify-center shadow-xl hover:shadow-emerald-500/60 transform hover:scale-105 border-2 border-emerald-300/30 hover:border-emerald-200 relative overflow-hidden group"
            >
              <span className="relative z-10 flex items-center">
                Find Your Lawyer
                <ArrowRight className="ml-3 w-6 h-6 group-hover:translate-x-1 transition-transform" />
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-emerald-400 to-teal-400 opacity-0 group-hover:opacity-30 transition-opacity duration-300"></div>
            </button>
            
            <button 
              onClick={() => navigate('/auth')}
              className="bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-500 hover:to-orange-500 px-12 py-5 rounded-xl text-xl font-bold transition-all duration-300 flex items-center justify-center shadow-xl hover:shadow-amber-500/60 transform hover:scale-105 border-2 border-amber-300/30 hover:border-amber-200 relative overflow-hidden group"
            >
              <span className="relative z-10 flex items-center">
                <Scale className="mr-3 w-6 h-6 group-hover:rotate-12 transition-transform" />
                Join as Lawyer
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-amber-400 to-orange-400 opacity-0 group-hover:opacity-30 transition-opacity duration-300"></div>
            </button>
          </div>

          {/* Live Stats Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16 animate-fade-in-up-delay">
            <div className="text-center bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20 hover:bg-white/15 transition-all duration-300 transform hover:scale-105">
              <div className="text-4xl font-bold text-emerald-400 mb-2">{onlineLawyers}</div>
              <div className="text-emerald-200 text-sm">Athens Lawyers</div>
              <div className="w-2 h-2 bg-green-400 rounded-full mx-auto mt-2 animate-pulse"></div>
            </div>
            <div className="text-center bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20 hover:bg-white/15 transition-all duration-300 transform hover:scale-105">
              <div className="text-4xl font-bold text-teal-400 mb-2">24/7</div>
              <div className="text-teal-200 text-sm">Available</div>
              <Clock className="w-4 h-4 text-teal-300 mx-auto mt-2" />
            </div>
            <div className="text-center bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20 hover:bg-white/15 transition-all duration-300 transform hover:scale-105">
              <div className="text-4xl font-bold text-cyan-400 mb-2">Free</div>
              <div className="text-cyan-200 text-sm">Platform</div>
              <CheckCircle className="w-4 h-4 text-cyan-300 mx-auto mt-2" />
            </div>
            <div className="text-center bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20 hover:bg-white/15 transition-all duration-300 transform hover:scale-105">
              <div className="text-4xl font-bold text-blue-400 mb-2">Global</div>
              <div className="text-blue-200 text-sm">Network</div>
              <Globe className="w-4 h-4 text-blue-300 mx-auto mt-2 animate-spin" style={{ animationDuration: '8s' }} />
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="relative z-10 py-20 px-6">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-16">
            Why Choose Lawsyde?
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20 hover:bg-white/15 transition-all duration-300 transform hover:scale-105 group">
              <div className="bg-gradient-to-br from-emerald-400 to-teal-500 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                <Zap className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Instant Connection</h3>
              <p className="text-blue-200 leading-relaxed">
                Connect with lawyers in under 30 seconds through phone, WhatsApp, or video calls
              </p>
            </div>
            
            <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20 hover:bg-white/15 transition-all duration-300 transform hover:scale-105 group">
              <div className="bg-gradient-to-br from-purple-400 to-blue-500 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                <Brain className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Smart Matching</h3>
              <p className="text-blue-200 leading-relaxed">
                Advanced filtering by specialty, location, and language to find your perfect legal match
              </p>
            </div>
            
            <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20 hover:bg-white/15 transition-all duration-300 transform hover:scale-105 group">
              <div className="bg-gradient-to-br from-amber-400 to-orange-500 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                <CheckCircle className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-4">100% Free Platform</h3>
              <p className="text-blue-200 leading-relaxed">
                No platform fees, no hidden costs. Direct connection with verified legal professionals
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Athens Launch Section */}
      <div className="relative z-10 py-20 px-6 bg-white/5">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center bg-gradient-to-r from-blue-500/20 to-purple-500/20 backdrop-blur-sm border border-blue-300/30 rounded-full px-8 py-4 mb-8">
            <MapPin className="w-6 h-6 text-blue-300 mr-3" />
            <span className="text-blue-200 font-bold text-lg">LAUNCHING IN ATHENS</span>
          </div>
          
          <h2 className="text-3xl md:text-4xl font-bold mb-8">
            Starting with Athens' Top Legal Experts
          </h2>
          <p className="text-xl text-blue-200 mb-12 leading-relaxed">
            We've carefully selected 6 premier law firms and independent lawyers specializing in immigration and corporate law to serve our initial client base.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="flex flex-col items-center">
              <Shield className="w-12 h-12 text-emerald-400 mb-4" />
              <h3 className="text-xl font-bold mb-2">Verified Professionals</h3>
              <p className="text-blue-200">All lawyers are licensed and verified by our team</p>
            </div>
            <div className="flex flex-col items-center">
              <Globe className="w-12 h-12 text-teal-400 mb-4" />
              <h3 className="text-xl font-bold mb-2">Global Expansion</h3>
              <p className="text-blue-200">Athens is just the beginning of our worldwide network</p>
            </div>
            <div className="flex flex-col items-center">
              <Star className="w-12 h-12 text-amber-400 mb-4" />
              <h3 className="text-xl font-bold mb-2">Premium Service</h3>
              <p className="text-blue-200">Only the highest rated lawyers join our platform</p>
            </div>
          </div>
        </div>
      </div>

      {/* How It Works */}
      <div className="relative z-10 py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-8">How It Works</h2>
            <p className="text-xl text-blue-200">Simple, fast, and effective</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-gradient-to-br from-emerald-500 to-teal-600 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 text-white text-2xl font-bold">
                1
              </div>
              <h3 className="text-xl font-bold mb-4">Browse & Search</h3>
              <p className="text-blue-200">Filter lawyers by specialty, location, and language preferences</p>
            </div>
            
            <div className="text-center">
              <div className="bg-gradient-to-br from-purple-500 to-blue-600 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 text-white text-2xl font-bold">
                2
              </div>
              <h3 className="text-xl font-bold mb-4">Connect Instantly</h3>
              <p className="text-blue-200">Call, WhatsApp, or book a video/in-person consultation</p>
            </div>
            
            <div className="text-center">
              <div className="bg-gradient-to-br from-amber-500 to-orange-600 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 text-white text-2xl font-bold">
                3
              </div>
              <h3 className="text-xl font-bold mb-4">Get Legal Help</h3>
              <p className="text-blue-200">Receive professional legal advice and services</p>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="relative z-10 py-12 px-6 border-t border-white/20 bg-slate-900/90 backdrop-blur-sm">
        <div className="max-w-6xl mx-auto text-center">
          <div className="flex items-center justify-center mb-6">
            <Scale className="w-8 h-8 text-emerald-400 mr-3" />
            <span className="text-2xl font-bold">Lawsyde</span>
          </div>
          <p className="text-blue-200 mb-6">
            Connecting legal professionals with clients worldwide
          </p>
          <div className="text-sm text-blue-300">
            © 2025 Lawsyde. All rights reserved. • Starting in Athens, Greece
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;