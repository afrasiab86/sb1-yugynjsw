import React, { useState } from 'react';
import { X, Calendar, Clock, Video, MapPin, Phone, Star, Award, Users, CheckCircle, Zap, FileText } from 'lucide-react';

interface BookingModalProps {
  lawyer: any;
  isOpen: boolean;
  onClose: () => void;
  onBookingComplete: (booking: any) => void;
}

const BookingModal: React.FC<BookingModalProps> = ({ lawyer, isOpen, onClose, onBookingComplete }) => {
  const [bookingType, setBookingType] = useState<'video' | 'in_person'>('video');
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  if (!isOpen || !lawyer) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!selectedDate || !selectedTime) {
      alert('Please select both date and time');
      return;
    }
    
    setLoading(true);

    try {

      const appointmentDateTime = new Date(`${selectedDate}T${selectedTime}:00`).toISOString();
      
      const appointmentData = {
        id: crypto.randomUUID(),
        user_id: null, // Will be set by parent component  
        lawyer_id: lawyer.id,
        appointment_type: bookingType === 'video' ? 'video_call' as const : 'in_person' as const,
        appointment_date: appointmentDateTime,
        duration_minutes: 60,
        status: 'pending' as const,
        notes: message,
        meeting_link: bookingType === 'video' ? generateMeetingLink() : undefined,
        location: bookingType === 'in_person' ? lawyer.country : undefined
      };

      await onBookingComplete(appointmentData);
    } catch (error) {
      console.error('Booking error:', error);
      alert('Error creating booking. Please try again.');
    }
    setLoading(false);
  };

  const getMinDate = () => {
    const today = new Date();
    return today.toISOString().split('T')[0];
  };

  const getTimeSlots = () => {
    const slots = [];
    for (let hour = 9; hour <= 17; hour++) {
      slots.push(`${hour.toString().padStart(2, '0')}:00`);
      slots.push(`${hour.toString().padStart(2, '0')}:30`);
    }
    return slots;
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20 max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-white">Schedule Consultation</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-white transition-colors p-2 hover:bg-white/10 rounded-lg"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Lawyer Info Card */}
        <div className="bg-white/5 rounded-xl p-6 border border-white/10 mb-8">
          <div className="flex items-center mb-4">
            <img
              src={lawyer.image}
              alt={lawyer.full_name}
              className="w-16 h-16 rounded-full object-cover border-2 border-emerald-300"
            />
            <div className="ml-4">
              <h3 className="text-xl font-bold text-white">{lawyer.full_name}</h3>
              <p className="text-emerald-300 font-medium">{lawyer.specialization}</p>
              <div className="flex items-center mt-1">
                <Star className="w-4 h-4 text-yellow-400 mr-1" />
                <span className="font-bold text-white">{lawyer.rating}</span>
                <span className="text-blue-200 ml-1">({lawyer.total_reviews} reviews)</span>
              </div>
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-4 mb-4">
            <div className="flex items-center text-sm">
              <Award className="w-4 h-4 text-purple-300 mr-2" />
              <span className="text-purple-200">{lawyer.experience_years} years experience</span>
            </div>
            <div className="flex items-center text-sm">
              <Users className="w-4 h-4 text-teal-300 mr-2" />
              <span className="text-teal-200">{lawyer.total_cases} cases</span>
            </div>
          </div>
          
          <div className="mb-4">
            <div className="flex flex-wrap gap-1">
              {lawyer.languages.map((lang: string, index: number) => (
                <span key={index} className="text-xs bg-blue-500/30 text-blue-200 px-2 py-1 rounded-full border border-blue-400/30">
                  {lang}
                </span>
              ))}
            </div>
          </div>

          {/* Free Consultation Badge */}
          <div className="flex items-center justify-center">
            <span className="inline-flex items-center bg-gradient-to-r from-green-500 to-emerald-500 text-white text-sm px-4 py-2 rounded-full font-bold">
              <CheckCircle className="w-4 h-4 mr-2" />
              FREE CONSULTATION AVAILABLE
            </span>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Consultation Type */}
          <div>
            <label className="block text-sm font-medium text-white mb-3">Consultation Type</label>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setBookingType('video')}
                className={`p-4 rounded-xl border transition-all duration-300 flex flex-col items-center ${
                  bookingType === 'video'
                    ? 'bg-blue-500/30 border-blue-400 text-blue-200 transform scale-105 shadow-lg shadow-blue-500/30'
                    : 'bg-white/5 border-white/20 text-gray-300 hover:bg-white/10'
                }`}
              >
                <Video className="w-6 h-6 mb-2" />
                <span className="font-medium text-sm">Video Call</span>
              </button>
              
              <button
                type="button"
                onClick={() => setBookingType('in_person')}
                className={`p-4 rounded-xl border transition-all duration-300 flex flex-col items-center ${
                  bookingType === 'in_person'
                    ? 'bg-emerald-500/30 border-emerald-400 text-emerald-200 transform scale-105 shadow-lg shadow-emerald-500/30'
                    : 'bg-white/5 border-white/20 text-gray-300 hover:bg-white/10'
                }`}
              >
                <MapPin className="w-6 h-6 mb-2" />
                <span className="font-medium text-sm">In-Person</span>
              </button>
            </div>
          </div>

          {/* Date Selection */}
          <div>
            <label className="block text-sm font-medium text-white mb-2">Preferred Date *</label>
            <div className="relative">
              <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                min={getMinDate()}
                className="w-full pl-10 pr-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white focus:outline-none focus:border-emerald-400 transition-colors"
                required
              />
            </div>
          </div>

          {/* Time Selection */}
          <div>
            <label className="block text-sm font-medium text-white mb-2">Preferred Time *</label>
            <div className="relative">
              <Clock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <select
                value={selectedTime}
                onChange={(e) => setSelectedTime(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white focus:outline-none focus:border-emerald-400 transition-colors appearance-none"
                required
              >
                <option value="">Select time</option>
                {getTimeSlots().map((time) => (
                  <option key={time} value={time} className="bg-slate-800">
                    {time}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Message */}
          <div>
            <label className="block text-sm font-medium text-white mb-2">Message (Optional)</label>
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Describe your legal needs or questions..."
              className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-emerald-400 transition-colors resize-none"
              rows={4}
            />
          </div>

          {/* Location Info for In-Person */}
          {bookingType === 'in_person' && (
            <div className="bg-emerald-500/20 border border-emerald-400/30 rounded-xl p-4">
              <div className="flex items-center mb-2">
                <MapPin className="w-5 h-5 text-emerald-300 mr-2" />
                <span className="font-medium text-emerald-200">Meeting Location</span>
              </div>
              <p className="text-emerald-100 text-sm">
                {lawyer.country} - Exact address will be provided after confirmation
              </p>
            </div>
          )}

          {/* Response Time Info */}
          <div className="bg-blue-500/20 border border-blue-400/30 rounded-xl p-4 flex items-center">
            <Zap className="w-5 h-5 text-blue-300 mr-3 animate-bounce" />
            <div>
              <p className="font-medium text-blue-200">Expected Response Time</p>
              <p className="text-blue-100 text-sm">&lt; 30 seconds - {lawyer.full_name} is currently online</p>
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white py-4 rounded-xl font-bold transition-all duration-300 disabled:opacity-50 flex items-center justify-center transform hover:scale-105 shadow-lg hover:shadow-emerald-500/50"
          >
            {loading ? (
              <>
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                Sending Request...
              </>
            ) : (
              'Send Booking Request'
            )}
          </button>
        </form>

        <div className="mt-6 text-center">
          <p className="text-blue-200 text-sm">
            🎉 Free consultation available • No platform fees • Direct lawyer contact
          </p>
        </div>
      </div>
    </div>
  );
};

const generateMeetingLink = () => {
  const roomName = `lawsyde-${Date.now()}`;
  return `https://meet.jit.si/${roomName}`;
};

export default BookingModal;