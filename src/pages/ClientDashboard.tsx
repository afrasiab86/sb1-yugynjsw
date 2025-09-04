import React, { useState, useEffect } from 'react';
import { Scale, Star, Phone, MessageCircle, Facebook, LogOut, Search, Filter, MapPin, Clock, Award, Brain, CheckCircle, Calendar, Video, Zap, Globe, Users, Bell } from 'lucide-react';
import BookingModal from '../components/BookingModal';
import { athensLawyers, createAppointment, getClientAppointments, subscribeToAppointmentUpdates, formatPhoneForWhatsApp, signOut } from '../lib/supabase';

interface ClientDashboardProps {
  user: any;
  userProfile: any;
  onSignOut: () => void;
  lawyers: any[];
}

const ClientDashboard: React.FC<ClientDashboardProps> = ({ user, userProfile, onSignOut, lawyers }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSpecialty, setSelectedSpecialty] = useState('all');
  const [selectedCountry, setSelectedCountry] = useState('Greece');
  const [selectedLawyer, setSelectedLawyer] = useState<any>(null);
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [myBookings, setMyBookings] = useState<any[]>([]);
  const [onlineLawyers, setOnlineLawyers] = useState(new Set(['nikos-paterakis', 'ria-stavraka', 'advalaw-firm', 'expat-law', 'oganov-partners', 'nefeli-makrynikola']));
  const [newNotifications, setNewNotifications] = useState(0);
  const [loading, setLoading] = useState(false);

  const handleSignOut = async () => {
    try {
      await signOut();
      onSignOut();
    } catch (error) {
      console.error('Sign out error:', error);
      onSignOut(); // Still call parent sign out even if Supabase fails
    }
  };

  // Use database lawyers if available, fallback to Athens lawyers
  const availableLawyers = lawyers.length > 0 ? lawyers.map(lawyer => ({
    id: lawyer.id,
    full_name: lawyer.name,
    email: lawyer.email || '',
    phone: lawyer.phone || '',
    specialization: lawyer.specialty,
    experience_years: 5,
    rating: 4.8,
    total_reviews: 50,
    whatsapp: lawyer.phone || '',
    facebook_profile: lawyer.facebook_link || '',
    country: 'Athens, Greece',
    languages: ['Greek', 'English'],
    bio: lawyer.contact_info || '',
    total_cases: 100,
    image: lawyer.profile_photo_url || 'https://images.pexels.com/photos/5668858/pexels-photo-5668858.jpeg?auto=compress&cs=tinysrgb&w=400',
    responseTime: '< 30 sec',
    freeConsultation: true
  })) : athensLawyers;

  const loadBookings = async () => {
    try {
      const { data, error } = await getClientAppointments(user?.id || '');
      if (error) {
        console.error('Error loading bookings:', error);
        // Don't return early, just log the error and continue with empty array
        setMyBookings([]);
        return;
      }
      setMyBookings(data || []);
    } catch (error) {
      console.error('Error loading bookings:', error);
      setMyBookings([]);
    }
  };

  useEffect(() => {
    if (user?.id) {
      loadBookings();
      
      // Subscribe to real-time booking updates
      const subscription = subscribeToAppointmentUpdates(user.id, (payload) => {
        console.log('Booking update received:', payload);
        setNewNotifications(prev => prev + 1);
        loadBookings();
        
        // Auto-clear notification after 5 seconds
        setTimeout(() => setNewNotifications(0), 5000);
      });

      return () => {
        subscription.unsubscribe();
      };
    }

    // Simulate real-time lawyer presence updates
    const presenceInterval = setInterval(() => {
      setOnlineLawyers(prev => {
        const lawyers = Array.from(prev);
        // Randomly toggle one lawyer's status for demo
        const randomIndex = Math.floor(Math.random() * lawyers.length);
        const newSet = new Set(lawyers);
        
        if (Math.random() > 0.8) { // 20% chance to change status
          if (newSet.has(lawyers[randomIndex])) {
            newSet.delete(lawyers[randomIndex]);
          } else {
            newSet.add(lawyers[randomIndex]);
          }
        }
        return newSet;
      });
    }, 10000);

    return () => clearInterval(presenceInterval);
  }, [user?.id]);

  const handleContactLawyer = async (lawyer: any, method: string) => {
    try {
      switch (method) {
        case 'call':
          window.open(`tel:${lawyer.phone}`, '_self');
          break;
        case 'whatsapp':
          const cleanPhone = formatPhoneForWhatsApp(lawyer.whatsapp);
          const message = encodeURIComponent(`Hi ${lawyer.full_name}, I found you on Lawsyde and would like to discuss my legal needs.`);
          window.open(`https://wa.me/${cleanPhone}?text=${message}`, '_blank');
          break;
        case 'facebook':
          window.open(lawyer.facebook_profile, '_blank');
          break;
      }
    } catch (error) {
      console.error('Contact error:', error);
    }
  };

  const handleBookAppointment = (lawyer: any) => {
    setSelectedLawyer(lawyer);
    setShowBookingModal(true);
  };

  const handleBookingComplete = async (bookingData: any) => {
    try {
      setLoading(true);
      
      // Set the client_id for the appointment
      const appointmentData = {
        ...bookingData,
        client_id: user?.id
      };
      
      const { data, error } = await createAppointment(appointmentData);
      
      if (error) {
        console.error('Appointment error:', error);
        alert('Error creating appointment. Please try again.');
        setLoading(false);
        return;
      }

      await loadBookings();
      alert(`Appointment request sent to ${selectedLawyer?.full_name}! They will contact you soon.`);
      setShowBookingModal(false);
    } catch (error) {
      console.error('Appointment error:', error);
      alert('Error creating appointment. Please try again.');
    }
    setLoading(false);
  };

  const filteredLawyers = availableLawyers.filter(lawyer => {
    const matchesSearch = lawyer.full_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         lawyer.specialization?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesSpecialty = selectedSpecialty === 'all' || 
                            lawyer.specialization?.toLowerCase().includes(selectedSpecialty.toLowerCase());
    const matchesCountry = selectedCountry === 'all' || 
                          lawyer.country.toLowerCase().includes(selectedCountry.toLowerCase());
    return matchesSearch && matchesSpecialty && matchesCountry;
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900 text-white">
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl animate-pulse delay-2000"></div>
      </div>

      {/* Header */}
      <nav className="relative z-10 flex items-center justify-between p-6 border-b border-white/20 backdrop-blur-sm">
        <div className="flex items-center">
          <Scale className="w-8 h-8 text-white mr-3" />
          <span className="text-2xl font-bold">Lawsyde</span>
          <span className="ml-2 text-xs bg-gradient-to-r from-green-400 to-blue-400 px-3 py-1 rounded-full text-black font-semibold animate-pulse">
            CLIENT
          </span>
        </div>
        <div className="flex items-center space-x-4">
          {newNotifications > 0 && (
            <div className="bg-gradient-to-r from-green-500 to-emerald-500 text-white px-3 py-1 rounded-full text-sm font-bold animate-bounce flex items-center">
              <Bell className="w-4 h-4 mr-1" />
              {newNotifications}
            </div>
          )}
          <div className="text-right">
            <p className="text-white font-medium">{userProfile?.full_name}</p>
            <p className="text-blue-200 text-sm">Client Dashboard</p>
          </div>
          <button 
            onClick={handleSignOut}
            className="bg-red-600 hover:bg-red-500 px-4 py-2 rounded-lg font-bold transition-all duration-300 flex items-center transform hover:scale-105"
          >
            <LogOut className="w-4 h-4 mr-2" />
            Sign Out
          </button>
        </div>
      </nav>

      {/* Search and Filter Section */}
      <div className="relative z-10 p-6 border-b border-white/20">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col lg:flex-row gap-4">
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
                className="pl-10 pr-8 py-3 bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl text-white focus:outline-none focus:border-emerald-400 transition-colors appearance-none min-w-[200px]"
              >
                <option value="all">All Specialties</option>
                <option value="immigration">Immigration Law</option>
                <option value="corporate">Corporate Law</option>
              </select>
            </div>
            <div className="relative">
              <Globe className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <select
                value={selectedCountry}
                onChange={(e) => setSelectedCountry(e.target.value)}
                className="pl-10 pr-8 py-3 bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl text-white focus:outline-none focus:border-emerald-400 transition-colors appearance-none min-w-[150px]"
              >
                <option value="Greece">🇬🇷 Greece</option>
                <option value="all">🌍 All Countries</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Live Status Bar */}
      <div className="relative z-10 bg-gradient-to-r from-emerald-500/20 to-teal-500/20 border-b border-emerald-300/30 p-4">
        <div className="max-w-6xl mx-auto flex items-center justify-center space-x-8">
          <div className="flex items-center">
            <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse mr-3"></div>
            <span className="text-emerald-200 font-semibold">{onlineLawyers.size} Lawyers Online</span>
          </div>
          <div className="flex items-center">
            <Zap className="w-4 h-4 text-yellow-300 mr-2 animate-bounce" />
            <span className="text-yellow-200 font-semibold">Instant Response</span>
          </div>
          <div className="flex items-center">
            <CheckCircle className="w-4 h-4 text-green-300 mr-2" />
            <span className="text-green-200 font-semibold">Free Platform</span>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 py-12 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Athens Legal Experts
            </h1>
            <p className="text-xl text-blue-200 max-w-3xl mx-auto">
              Connect instantly with Athens' top immigration and corporate law specialists
            </p>
          </div>

          {/* Lawyers Grid */}
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {filteredLawyers.map((lawyer) => (
              <div key={lawyer.id} className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20 hover:bg-white/15 transition-all duration-300 transform hover:scale-105 shadow-xl hover:shadow-2xl group">
                {/* Online Status */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center">
                    {onlineLawyers.has(lawyer.id) && (
                      <div className="flex items-center bg-green-500/20 rounded-full px-3 py-1 border border-green-400/30">
                        <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse mr-2"></div>
                        <span className="text-green-200 text-xs font-bold">ONLINE</span>
                      </div>
                    )}
                  </div>
                  <div className="bg-gradient-to-r from-purple-500/20 to-blue-500/20 rounded-full p-2 border border-purple-400/30">
                    <Brain className="w-4 h-4 text-purple-300" />
                  </div>
                </div>

                {/* Lawyer Info */}
                <div className="flex items-center mb-6">
                  <div className="relative">
                    <img
                      src={lawyer.image}
                      alt={lawyer.full_name}
                      className="w-16 h-16 rounded-full object-cover border-3 border-emerald-300"
                    />
                    {onlineLawyers.has(lawyer.id) && (
                      <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-green-400 rounded-full border-2 border-white animate-pulse"></div>
                    )}
                  </div>
                  <div className="ml-4">
                    <h3 className="text-xl font-bold text-white group-hover:text-emerald-300 transition-colors">{lawyer.full_name}</h3>
                    <p className="text-emerald-300 font-medium">{lawyer.specialization}</p>
                    <div className="flex items-center mt-1">
                      <Star className="w-4 h-4 text-yellow-400 mr-1" />
                      <span className="font-bold text-white">{lawyer.rating}</span>
                      <span className="text-blue-200 ml-1">({lawyer.total_reviews})</span>
                    </div>
                  </div>
                </div>

                {/* Quick Stats */}
                <div className="space-y-3 mb-6">
                  <div className="flex items-center text-sm">
                    <MapPin className="w-4 h-4 text-blue-300 mr-2" />
                    <span className="text-blue-200">{lawyer.country}</span>
                  </div>
                  <div className="flex items-center text-sm">
                    <Clock className="w-4 h-4 text-green-300 mr-2" />
                    <span className="text-green-200">Response: &lt; 30 sec</span>
                  </div>
                  <div className="flex items-center text-sm">
                    <Award className="w-4 h-4 text-purple-300 mr-2" />
                    <span className="text-purple-200">{lawyer.experience_years} years experience</span>
                  </div>
                </div>

                {/* Languages */}
                <div className="mb-6">
                  <div className="flex flex-wrap gap-1">
                    {lawyer.languages.map((lang: string, index: number) => (
                      <span key={index} className="text-xs bg-blue-500/30 text-blue-200 px-2 py-1 rounded-full border border-blue-400/30">
                        {lang}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Performance Stats */}
                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div className="bg-emerald-500/20 rounded-lg p-3 text-center border border-emerald-400/30">
                    <div className="text-xl font-bold text-emerald-300">{lawyer.experience_years}</div>
                    <div className="text-xs text-emerald-200">Years</div>
                  </div>
                  <div className="bg-blue-500/20 rounded-lg p-3 text-center border border-blue-400/30">
                    <div className="text-xl font-bold text-blue-300">{lawyer.total_cases}</div>
                    <div className="text-xs text-blue-200">Cases</div>
                  </div>
                </div>

                {/* Contact Methods */}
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
                <div className="mb-4">
                  <span className="inline-flex items-center bg-gradient-to-r from-green-500 to-emerald-500 text-white text-xs px-3 py-1 rounded-full font-bold">
                    <CheckCircle className="w-3 h-3 mr-1" />
                    FREE CONSULTATION
                  </span>
                </div>

                {/* Book Appointment Button */}
                <button 
                  onClick={() => handleBookAppointment(lawyer)}
                  disabled={loading}
                  className="w-full bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white py-3 rounded-xl font-bold transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-emerald-500/50 border border-emerald-300/30 group-hover:border-emerald-200 disabled:opacity-50"
                >
                  {loading ? 'Processing...' : 'Book Consultation'}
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

          {/* My Appointments Section */}
          {myBookings.length > 0 && (
            <div className="mt-16">
              <h2 className="text-3xl font-bold mb-8 text-center flex items-center justify-center">
                <Calendar className="w-8 h-8 text-emerald-400 mr-3" />
                My Appointments
              </h2>
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {myBookings.map((appointment) => (
                  <div key={appointment.id} className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20 hover:bg-white/15 transition-all duration-300 transform hover:scale-105">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="font-bold text-white">{appointment.lawyer?.full_name || 'Lawyer'}</h3>
                      <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                        appointment.status === 'confirmed' ? 'bg-green-500/20 text-green-300 border border-green-400/30' :
                        appointment.status === 'pending' ? 'bg-yellow-500/20 text-yellow-300 border border-yellow-400/30' :
                        appointment.status === 'completed' ? 'bg-blue-500/20 text-blue-300 border border-blue-400/30' :
                        'bg-red-500/20 text-red-300 border border-red-400/30'
                      }`}>
                        {appointment.status.toUpperCase()}
                      </span>
                    </div>
                    <div className="space-y-2 text-sm text-blue-200">
                      <p><span className="text-white">Type:</span> {appointment.appointment_type}</p>
                      <p><span className="text-white">Date:</span> {new Date(appointment.appointment_date).toLocaleDateString()}</p>
                      <p><span className="text-white">Time:</span> {new Date(appointment.appointment_date).toLocaleTimeString()}</p>
                      {appointment.appointment_type === 'video_call' && appointment.status === 'confirmed' && appointment.meeting_link && (
                        <button 
                          onClick={() => window.open(appointment.meeting_link, '_blank')}
                          className="w-full mt-3 bg-blue-600 hover:bg-blue-500 text-white py-2 rounded-lg font-bold transition-colors flex items-center justify-center transform hover:scale-105"
                        >
                          <Video className="w-4 h-4 mr-2" />
                          Join Meeting
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Booking Modal */}
      <BookingModal
        lawyer={selectedLawyer}
        isOpen={showBookingModal}
        onClose={() => setShowBookingModal(false)}
        onBookingComplete={handleBookingComplete}
      />
    </div>
  );
};

export default ClientDashboard;