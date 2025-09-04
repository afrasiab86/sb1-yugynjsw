import React, { useState, useEffect } from 'react';
import { Scale, Calendar, Users, LogOut, Clock, CheckCircle, Phone, MessageCircle, Video, FileText, Star, TrendingUp, Bell, Zap, MapPin, Award, X, Globe, Brain, Facebook } from 'lucide-react';
import { fetchAppointments, updateAppointmentStatus, subscribeToAppointments, athensLawyers, signOut } from '../lib/supabase';

interface LawyerDashboardProps {
  user: any;
  userProfile: any;
  onSignOut: () => void;
}

const LawyerDashboard: React.FC<LawyerDashboardProps> = ({ user, userProfile, onSignOut }) => {
  const [appointments, setAppointments] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [newBookingAlert, setNewBookingAlert] = useState(false);
  const [isOnline, setIsOnline] = useState(true);
  const [responseTime, setResponseTime] = useState('< 30 sec');

  const handleSignOut = async () => {
    try {
      await signOut();
      onSignOut();
    } catch (error) {
      console.error('Sign out error:', error);
      onSignOut(); // Still call parent sign out even if Supabase fails
    }
  };

  // Get lawyer data from Athens lawyers list
  const lawyerData = athensLawyers.find(lawyer => lawyer.email === user?.email) || userProfile;

  const loadAppointments = async () => {
    try {
      setLoading(true);
      if (user?.id) {
        const { data, error } = await fetchAppointments(user.id || '');
        if (error) {
          console.error('Error loading appointments:', error);
          setAppointments([]);
        } else {
          setAppointments(data || []);
        }
      }
    } catch (error) {
      console.error('Error loading appointments:', error);
      setAppointments([]);
    } finally {
      setLoading(false);
    }
  };

  const handleBookingAction = async (bookingId: string, action: 'confirm' | 'reject') => {
    try {
      setLoading(true);
      const status = action === 'confirm' ? 'confirmed' : 'cancelled';
      await updateAppointmentStatus(bookingId, status);
      await loadAppointments();
    } catch (error) {
      console.error('Error updating appointment:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAppointments();
    
    // Subscribe to real-time booking updates
    if (user?.id) {
      const subscription = subscribeToAppointments(user.id, (payload) => {
        console.log('New appointment received:', payload);
        setNewBookingAlert(true);
        loadAppointments();
        
        // Auto-hide alert after 5 seconds
        setTimeout(() => setNewBookingAlert(false), 5000);
      });

      return () => {
        subscription.unsubscribe();
      };
    }

    // Simulate real-time metrics updates
    const metricsInterval = setInterval(() => {
      const responses = ['< 10 sec', '< 15 sec', '< 30 sec', '< 45 sec'];
      setResponseTime(responses[Math.floor(Math.random() * responses.length)]);
    }, 15000);

    return () => clearInterval(metricsInterval);
  }, [user?.id]);

  const todayAppointments = appointments.filter(apt => {
    const today = new Date().toISOString().split('T')[0];
    const aptDate = new Date(apt.appointment_date).toISOString().split('T')[0];
    return aptDate === today;
  });

  const pendingBookings = appointments.filter(apt => apt.status === 'pending');
  const confirmedBookings = appointments.filter(apt => apt.status === 'confirmed');

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900 text-white">
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-amber-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-orange-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl animate-pulse delay-2000"></div>
      </div>

      {/* Header */}
      <nav className="relative z-10 flex items-center justify-between p-6 border-b border-white/20 backdrop-blur-sm">
        <div className="flex items-center">
          <Scale className="w-8 h-8 text-white mr-3" />
          <span className="text-2xl font-bold">Lawsyde</span>
          <span className="ml-2 text-xs bg-gradient-to-r from-amber-400 to-orange-400 text-black px-3 py-1 rounded-full font-semibold">
            LAWYER
          </span>
        </div>
        <div className="flex items-center space-x-4">
          {newBookingAlert && (
            <div className="bg-gradient-to-r from-green-500 to-emerald-500 text-white px-4 py-2 rounded-lg font-bold animate-bounce flex items-center">
              <Bell className="w-4 h-4 mr-2" />
              New Booking!
            </div>
          )}
          <div className="text-right">
            <p className="text-white font-medium">{lawyerData?.full_name}</p>
            <p className="text-blue-200 text-sm">Lawyer Dashboard</p>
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

      {/* Live Status Bar */}
      <div className="relative z-10 bg-gradient-to-r from-amber-500/20 to-orange-500/20 border-b border-amber-300/30 p-4">
        <div className="max-w-6xl mx-auto flex items-center justify-center space-x-8">
          <div className="flex items-center">
            <div className={`w-3 h-3 rounded-full animate-pulse mr-3 ${isOnline ? 'bg-green-400' : 'bg-red-400'}`}></div>
            <span className={`font-semibold ${isOnline ? 'text-green-200' : 'text-red-200'}`}>
              {isOnline ? 'Online & Available' : 'Offline'}
            </span>
          </div>
          <div className="flex items-center">
            <Clock className="w-4 h-4 text-blue-300 mr-2" />
            <span className="text-blue-200 font-semibold">Response: {responseTime}</span>
          </div>
          <div className="flex items-center">
            <Zap className="w-4 h-4 text-yellow-300 mr-2 animate-bounce" />
            <span className="text-yellow-200 font-semibold">{pendingBookings.length} Pending Requests</span>
          </div>
          <button
            onClick={() => setIsOnline(!isOnline)}
            className={`px-4 py-2 rounded-lg font-bold transition-all duration-300 ${
              isOnline 
                ? 'bg-red-600 hover:bg-red-500 text-white' 
                : 'bg-green-600 hover:bg-green-500 text-white'
            }`}
          >
            {isOnline ? 'Go Offline' : 'Go Online'}
          </button>
        </div>
      </div>

      {/* Dashboard Content */}
      <div className="relative z-10 p-6">
        <div className="max-w-7xl mx-auto">
          {/* Welcome Section */}
          <div className="mb-8">
            <h1 className="text-3xl md:text-4xl font-bold mb-4 flex items-center">
              <Brain className="w-8 h-8 text-purple-400 mr-3 animate-pulse" />
              Welcome back, {lawyerData?.full_name}!
            </h1>
            <p className="text-blue-200">Manage your practice and connect with clients worldwide</p>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20 hover:bg-white/15 transition-all duration-300 transform hover:scale-105">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-blue-200 text-sm">Today's Appointments</p>
                  <p className="text-3xl font-bold text-white">{todayAppointments.length}</p>
                </div>
                <Calendar className="w-8 h-8 text-emerald-400" />
              </div>
            </div>
            
            <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20 hover:bg-white/15 transition-all duration-300 transform hover:scale-105">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-blue-200 text-sm">Pending Requests</p>
                  <p className="text-3xl font-bold text-white">{pendingBookings.length}</p>
                  {pendingBookings.length > 0 && (
                    <div className="w-2 h-2 bg-red-400 rounded-full animate-pulse mt-1"></div>
                  )}
                </div>
                <Bell className="w-8 h-8 text-amber-400" />
              </div>
            </div>
            
            <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20 hover:bg-white/15 transition-all duration-300 transform hover:scale-105">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-blue-200 text-sm">Total Cases</p>
                  <p className="text-3xl font-bold text-white">{lawyerData?.total_cases || 0}</p>
                </div>
                <Users className="w-8 h-8 text-teal-400" />
              </div>
            </div>
            
            <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20 hover:bg-white/15 transition-all duration-300 transform hover:scale-105">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-blue-200 text-sm">Rating</p>
                  <p className="text-3xl font-bold text-white">{lawyerData?.rating || 'New'}</p>
                </div>
                <Star className="w-8 h-8 text-yellow-400" />
              </div>
            </div>
          </div>

          {/* Main Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Booking Requests */}
            <div className="lg:col-span-2">
              <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20">
                <h2 className="text-2xl font-bold mb-6 flex items-center">
                  <Bell className="w-6 h-6 text-amber-400 mr-3" />
                  Booking Requests
                  {pendingBookings.length > 0 && (
                    <span className="ml-3 bg-red-500 text-white text-xs px-2 py-1 rounded-full font-bold animate-pulse">
                      {pendingBookings.length}
                    </span>
                  )}
                </h2>
                
                {loading ? (
                  <div className="text-center py-8">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-emerald-400 mx-auto"></div>
                    <p className="text-blue-200 mt-2">Loading requests...</p>
                  </div>
                ) : pendingBookings.length > 0 ? (
                  <div className="space-y-4">
                    {pendingBookings.map((booking) => (
                      <div key={booking.id} className="bg-white/5 rounded-xl p-4 border border-white/10 hover:bg-white/10 transition-colors">
                        <div className="flex items-center justify-between mb-4">
                          <div className="flex items-center">
                            <div className="bg-emerald-500/20 rounded-full p-2 mr-4 border border-emerald-400/30">
                              {booking.type === 'video' && <Video className="w-5 h-5 text-emerald-300" />}
                              {booking.type === 'onsite' && <MapPin className="w-5 h-5 text-emerald-300" />}
                            </div>
                            <div>
                              <h3 className="font-bold text-white">{booking.user?.full_name || 'Client'}</h3>
                              <p className="text-blue-200 text-sm capitalize">{booking.appointment_type.replace('_', ' ')} consultation</p>
                              <p className="text-gray-400 text-xs">
                                {new Date(booking.appointment_date).toLocaleDateString()} at {new Date(booking.appointment_date).toLocaleTimeString()}
                              </p>
                            </div>
                          </div>
                          <div className="w-3 h-3 bg-yellow-400 rounded-full animate-pulse"></div>
                        </div>
                        
                        {booking.notes && (
                          <div className="bg-blue-500/10 rounded-lg p-3 mb-4 border border-blue-400/20">
                            <p className="text-blue-200 text-sm italic">"{booking.notes}"</p>
                          </div>
                        )}
                        
                        <div className="flex space-x-3">
                          <button
                            onClick={() => handleBookingAction(booking.id, 'confirm')}
                            disabled={loading}
                            className="flex-1 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-500 hover:to-emerald-500 text-white py-2 rounded-lg font-bold transition-all duration-300 flex items-center justify-center transform hover:scale-105 disabled:opacity-50"
                          >
                            <CheckCircle className="w-4 h-4 mr-2" />
                            Accept
                          </button>
                          <button
                            onClick={() => handleBookingAction(booking.id, 'reject')}
                            disabled={loading}
                            className="flex-1 bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 text-white py-2 rounded-lg font-bold transition-all duration-300 flex items-center justify-center transform hover:scale-105 disabled:opacity-50"
                          >
                            <X className="w-4 h-4 mr-2" />
                            Decline
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-12">
                    <Bell className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                    <h3 className="text-xl font-bold text-gray-300 mb-2">No pending requests</h3>
                    <p className="text-blue-200">
                      New booking requests will appear here in real-time
                    </p>
                  </div>
                )}

                {/* Confirmed Appointments */}
                {confirmedBookings.length > 0 && (
                  <div className="mt-8">
                    <h3 className="text-xl font-bold mb-4 flex items-center">
                      <Calendar className="w-5 h-5 text-emerald-400 mr-2" />
                      Confirmed Appointments
                    </h3>
                    <div className="space-y-3">
                      {confirmedBookings.map((booking) => (
                        <div key={booking.id} className="bg-emerald-500/10 rounded-xl p-4 border border-emerald-400/20 hover:bg-emerald-500/15 transition-colors">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center">
                              <div className="bg-emerald-500/20 rounded-full p-2 mr-4 border border-emerald-400/30">
                                {booking.appointment_type === 'video_call' && <Video className="w-4 h-4 text-emerald-300" />}
                                {booking.appointment_type === 'in_person' && <MapPin className="w-4 h-4 text-emerald-300" />}
                              </div>
                              <div>
                                <h4 className="font-bold text-white">{booking.user?.full_name || 'Client'}</h4>
                                <p className="text-emerald-200 text-sm">
                                  {new Date(booking.appointment_date).toLocaleDateString()} at {new Date(booking.appointment_date).toLocaleTimeString()}
                                </p>
                                <p className="text-emerald-300 text-xs capitalize">{booking.appointment_type.replace('_', ' ')}</p>
                              </div>
                            </div>
                            {booking.appointment_type === 'video_call' && booking.meeting_link && (
                              <button 
                                onClick={() => window.open(booking.meeting_link, '_blank')}
                                className="bg-blue-600 hover:bg-blue-500 px-4 py-2 rounded-lg text-sm font-bold transition-colors flex items-center transform hover:scale-105"
                              >
                                <Video className="w-4 h-4 mr-2" />
                                Join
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

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Profile Summary */}
              <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20">
                <div className="text-center mb-6">
                  <img
                    src={lawyerData?.image || "https://images.pexels.com/photos/5668858/pexels-photo-5668858.jpeg?auto=compress&cs=tinysrgb&w=400"}
                    alt={lawyerData?.full_name}
                    className="w-20 h-20 rounded-full object-cover border-3 border-amber-300 mx-auto mb-4"
                  />
                  <h3 className="text-xl font-bold text-white">{lawyerData?.full_name}</h3>
                  <p className="text-amber-300">{lawyerData?.specialization}</p>
                  <div className="flex items-center justify-center mt-2">
                    <Star className="w-4 h-4 text-yellow-400 mr-1" />
                    <span className="font-bold text-white">{lawyerData?.rating || 'New'}</span>
                    <span className="text-blue-200 ml-1">({lawyerData?.total_reviews || 0})</span>
                  </div>
                </div>
                
                <div className="space-y-3">
                  <div className="flex items-center text-sm">
                    <MapPin className="w-4 h-4 text-blue-300 mr-2" />
                    <span className="text-blue-200">{lawyerData?.country}</span>
                  </div>
                  <div className="flex items-center text-sm">
                    <Award className="w-4 h-4 text-purple-300 mr-2" />
                    <span className="text-purple-200">{lawyerData?.experience_years} years experience</span>
                  </div>
                  <div className="flex items-center text-sm">
                    <Users className="w-4 h-4 text-teal-300 mr-2" />
                    <span className="text-teal-200">{lawyerData?.total_cases || 0} cases handled</span>
                  </div>
                  {lawyerData?.languages && (
                    <div className="flex items-center text-sm">
                      <Globe className="w-4 h-4 text-cyan-300 mr-2" />
                      <span className="text-cyan-200">{lawyerData.languages.join(', ')}</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Quick Actions */}
              <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20">
                <h3 className="text-xl font-bold mb-4">Quick Actions</h3>
                <div className="space-y-3">
                  <button className="w-full bg-emerald-600 hover:bg-emerald-500 text-white py-3 rounded-lg font-bold transition-colors flex items-center justify-center transform hover:scale-105">
                    <Calendar className="w-4 h-4 mr-2" />
                    Set Availability
                  </button>
                  <button className="w-full bg-blue-600 hover:bg-blue-500 text-white py-3 rounded-lg font-bold transition-colors flex items-center justify-center transform hover:scale-105">
                    <FileText className="w-4 h-4 mr-2" />
                    Update Profile
                  </button>
                  <button className="w-full bg-purple-600 hover:bg-purple-500 text-white py-3 rounded-lg font-bold transition-colors flex items-center justify-center transform hover:scale-105">
                    <TrendingUp className="w-4 h-4 mr-2" />
                    View Analytics
                  </button>
                </div>
              </div>

              {/* Performance Metrics */}
              <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20">
                <h3 className="text-xl font-bold mb-4">This Month</h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-blue-200">Consultations</span>
                    <span className="font-bold text-white">{confirmedBookings.length}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-blue-200">Response Rate</span>
                    <span className="font-bold text-green-300">{responseTime}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-blue-200">Client Satisfaction</span>
                    <span className="font-bold text-yellow-300">{lawyerData?.rating || 'New'}/5.0</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-blue-200">Status</span>
                    <span className={`font-bold ${isOnline ? 'text-green-300' : 'text-red-300'}`}>
                      {isOnline ? 'Online' : 'Offline'}
                    </span>
                  </div>
                </div>
              </div>

              {/* Contact Info */}
              <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20">
                <h3 className="text-xl font-bold mb-4">Contact Information</h3>
                <div className="space-y-3">
                  <div className="flex items-center text-sm">
                    <Phone className="w-4 h-4 text-blue-300 mr-2" />
                    <span className="text-blue-200">{lawyerData?.phone}</span>
                  </div>
                  <div className="flex items-center text-sm">
                    <MessageCircle className="w-4 h-4 text-green-300 mr-2" />
                    <span className="text-green-200">WhatsApp Ready</span>
                  </div>
                  {lawyerData?.facebook_profile && (
                    <div className="flex items-center text-sm">
                      <Facebook className="w-4 h-4 text-blue-400 mr-2" />
                      <span className="text-blue-200">Facebook Connected</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LawyerDashboard;