import React, { useState } from 'react';
import { Scale, Star, Phone, MessageCircle, Facebook, LogOut, Search, Filter, MapPin, Clock, Award, Brain, CheckCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { athensLawyers } from '../lib/supabase';

interface DashboardProps {
  user: any;
  userProfile: any;
}

const Dashboard: React.FC<DashboardProps> = ({ user, userProfile }) => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSpecialty, setSelectedSpecialty] = useState('all');

  const handleSignOut = async () => {
    navigate('/');
  };

  const handleContactLawyer = (lawyer: any, method: string) => {
    switch (method) {
      case 'call':
        window.open(`tel:${lawyer.phone}`, '_self');
        break;
      case 'whatsapp':
        const cleanPhone = lawyer.phone.replace(/\D/g, '');
        window.open(`https://wa.me/${cleanPhone}`, '_blank');
        break;
      case 'facebook':
        window.open(lawyer.facebook, '_blank');
        break;
    }
  };

  const filteredLawyers = athensLawyers.filter(lawyer => {
    const matchesSearch = lawyer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         lawyer.specialty.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesSpecialty = selectedSpecialty === 'all' || 
                            lawyer.specialty.toLowerCase().includes(selectedSpecialty.toLowerCase());
    return matchesSearch && matchesSpecialty;
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900 text-white">
      {/* Header */}
      <nav className="flex items-center justify-between p-6 border-b border-white/20">
        <div className="flex items-center">
          <Scale className="w-8 h-8 text-white mr-3" />
          <span className="text-2xl font-bold">Lawsyde</span>
          <span className="ml-2 text-xs bg-gradient-to-r from-green-400 to-blue-400 px-2 py-1 rounded-full text-black font-semibold animate-pulse">
            AI-POWERED
          </span>
        </div>
        <div className="flex items-center space-x-4">
          <span className="text-blue-200">Client Dashboard</span>
          <button 
            onClick={handleSignOut}
            className="bg-red-600 hover:bg-red-500 px-4 py-2 rounded-lg font-bold transition-all duration-300 flex items-center"
          >
            <LogOut className="w-4 h-4 mr-2" />
            Sign Out
          </button>
        </div>
      </nav>

      {/* Search and Filter Section */}
      <div className="p-6 border-b border-white/20">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search lawyers by name or specialty..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-emerald-400 transition-colors"
              />
            </div>
            <div className="relative">
              <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <select
                value={selectedSpecialty}
                onChange={(e) => setSelectedSpecialty(e.target.value)}
                className="pl-10 pr-8 py-3 bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl text-white focus:outline-none focus:border-emerald-400 transition-colors appearance-none"
              >
                <option value="all">All Specialties</option>
                <option value="immigration">Immigration Law</option>
                <option value="corporate">Corporate Law</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Featured Lawyers Section */}
      <div className="py-12 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Featured Lawyers in Athens
            </h1>
            <p className="text-xl text-blue-200 max-w-3xl mx-auto">
              Connect instantly with Athens' top immigration and corporate law specialists
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {filteredLawyers.map((lawyer) => (
              <div key={lawyer.id} className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20 hover:bg-white/15 transition-all duration-300 transform hover:scale-105 shadow-xl hover:shadow-2xl">
                <div className="flex items-center mb-6">
                  <div className="relative">
                    <img
                      src={lawyer.image}
                      alt={lawyer.name}
                      className="w-16 h-16 rounded-full object-cover border-3 border-emerald-300"
                    />
                    <div className="absolute -top-1 -right-1 bg-gradient-to-r from-purple-500 to-blue-500 text-white text-xs px-2 py-1 rounded-full font-bold animate-pulse">
                      <Brain className="w-3 h-3" />
                    </div>
                  </div>
                  <div className="ml-4">
                    <h3 className="text-xl font-bold text-white">{lawyer.name}</h3>
                    <p className="text-emerald-300 font-medium">{lawyer.specialty}</p>
                    <div className="flex items-center mt-1">
                      <Star className="w-4 h-4 text-yellow-400 mr-1" />
                      <span className="font-bold text-white">{lawyer.rating}</span>
                      <span className="text-blue-200 ml-1">({lawyer.reviews})</span>
                    </div>
                  </div>
                </div>

                {/* Lawyer Details */}
                <div className="space-y-3 mb-6">
                  <div className="flex items-center text-sm">
                    <MapPin className="w-4 h-4 text-blue-300 mr-2" />
                    <span className="text-blue-200">{lawyer.location}</span>
                  </div>
                  <div className="flex items-center text-sm">
                    <Clock className="w-4 h-4 text-green-300 mr-2" />
                    <span className="text-green-200">Response: {lawyer.responseTime}</span>
                  </div>
                  <div className="flex items-center text-sm">
                    <Award className="w-4 h-4 text-purple-300 mr-2" />
                    <span className="text-purple-200">{lawyer.experience} years experience</span>
                  </div>
                </div>

                {/* Languages */}
                <div className="mb-4">
                  <div className="flex flex-wrap gap-1">
                    {lawyer.languages.map((lang, index) => (
                      <span key={index} className="text-xs bg-blue-500/30 text-blue-200 px-2 py-1 rounded-full">
                        {lang}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div className="bg-emerald-500/20 rounded-lg p-3 text-center border border-emerald-400/30">
                    <div className="text-xl font-bold text-emerald-300">{lawyer.experience}</div>
                    <div className="text-xs text-emerald-200">Years Exp.</div>
                  </div>
                  <div className="bg-blue-500/20 rounded-lg p-3 text-center border border-blue-400/30">
                    <div className="text-xl font-bold text-blue-300">{lawyer.casesResolved}</div>
                    <div className="text-xs text-blue-200">Cases</div>
                  </div>
                </div>

                {/* Contact Buttons */}
                <div className="grid grid-cols-3 gap-2 mb-4">
                  <button
                    onClick={() => handleContactLawyer(lawyer, 'call')}
                    className="bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-400 hover:to-blue-500 text-white px-3 py-3 rounded-lg font-bold flex items-center justify-center transition-all duration-300 transform hover:scale-110 shadow-lg hover:shadow-blue-500/50"
                    title="Call Now"
                  >
                    <Phone className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => handleContactLawyer(lawyer, 'whatsapp')}
                    className="bg-gradient-to-r from-green-500 to-green-600 hover:from-green-400 hover:to-green-500 text-white px-3 py-3 rounded-lg font-bold flex items-center justify-center transition-all duration-300 transform hover:scale-110 shadow-lg hover:shadow-green-500/50"
                    title="WhatsApp"
                  >
                    <MessageCircle className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => handleContactLawyer(lawyer, 'facebook')}
                    className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-500 hover:to-blue-600 text-white px-3 py-3 rounded-lg font-bold flex items-center justify-center transition-all duration-300 transform hover:scale-110 shadow-lg hover:shadow-blue-500/50"
                    title="Facebook"
                  >
                    <Facebook className="w-4 h-4" />
                  </button>
                </div>

                {/* Free Consultation Badge */}
                {lawyer.freeConsultation && (
                  <div className="mb-4">
                    <span className="inline-flex items-center bg-gradient-to-r from-green-500 to-emerald-500 text-white text-xs px-3 py-1 rounded-full font-bold">
                      <CheckCircle className="w-3 h-3 mr-1" />
                      FREE CONSULTATION
                    </span>
                  </div>
                )}

                <button 
                  onClick={() => handleContactLawyer(lawyer, 'call')}
                  className="w-full bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white py-3 rounded-xl font-bold transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-emerald-500/50 border border-emerald-300/30"
                >
                  Contact Now
                </button>
              </div>
            ))}
          </div>

          {/* No Results */}
          {filteredLawyers.length === 0 && (
            <div className="text-center py-12">
              <div className="text-6xl mb-4">🔍</div>
              <h3 className="text-2xl font-bold mb-2">No lawyers found</h3>
              <p className="text-blue-200">Try adjusting your search or filter criteria</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;