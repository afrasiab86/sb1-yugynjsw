import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Scale, User, Mail, Phone, MapPin, FileText, Award, Languages, ArrowRight, Globe, Facebook, MessageCircle } from 'lucide-react';
import { createProfile, createLawyerInDatabase, athensLawyers } from '../lib/supabase';

interface LawyerOnboardingProps {
  user: any;
  onComplete: (lawyerData: any) => void;
}

const LawyerOnboarding: React.FC<LawyerOnboardingProps> = ({ user, onComplete }) => {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    full_name: user?.user_metadata?.full_name || '',
    email: user?.email || '',
    phone: '',
    country: '',
    specialization: '',
    experience_years: '',
    bio: '',
    languages: [] as string[]
  });
  const [loading, setLoading] = useState(false);

  const specializations = [
    'Immigration Law',
    'Corporate Law',
    'Family Law',
    'Criminal Law',
    'Real Estate Law',
    'Employment Law',
    'Tax Law',
    'Intellectual Property',
    'Personal Injury',
    'Contract Law'
  ];

  const countries = [
    'Greece', 'Germany', 'France', 'Spain', 'Italy', 'United Kingdom',
    'Netherlands', 'Belgium', 'Austria', 'Portugal', 'Cyprus', 'Malta'
  ];

  const availableLanguages = [
    'English', 'Greek', 'German', 'French', 'Spanish', 'Italian', 
    'Russian', 'Arabic', 'Chinese', 'Portuguese', 'Dutch', 'Turkish'
  ];

  const handleInputChange = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleLanguageToggle = (language: string) => {
    setFormData(prev => ({
      ...prev,
      languages: prev.languages.includes(language)
        ? prev.languages.filter(l => l !== language)
        : [...prev.languages, language]
    }));
  };

  const handleSubmit = async () => {
    setLoading(true);
    
    try {
      // Create profile first
      const profileData = {
        id: user?.id,
        full_name: formData.full_name,
        email: formData.email,
        role: 'lawyer' as const,
        country: formData.country,
        phone: formData.phone
      };
      
      const { data: profileResult, error: profileError } = await createProfile(profileData);
      
      if (profileError) {
        console.error('Error creating profile:', profileError);
        alert('Error creating profile. Please try again.');
        setLoading(false);
        return;
      }

      // Create lawyer profile
      const lawyerData = {
        user_id: user?.id,
        name: formData.full_name,
        specialty: formData.specialization,
        contact_info: formData.bio
      };
      
      const { data: lawyerResult, error: lawyerError } = await createLawyerInDatabase(lawyerData);
      
      if (lawyerError) {
        console.error('Error creating lawyer profile:', lawyerError);
        alert('Error creating lawyer profile. Please try again.');
        setLoading(false);
        return;
      }
      
      const completeProfile = {
        ...profileData,
        ...lawyerData,
        languages: formData.languages,
        experience_years: parseInt(formData.experience_years) || 0
      };
      
      onComplete(completeProfile);
      navigate('/lawyer-dashboard');
    } catch (error) {
      console.error('Error:', error);
      alert('Error creating profile. Please try again.');
      setLoading(false);
    }
  };

  const nextStep = () => setStep(step + 1);
  const prevStep = () => setStep(step - 1);

  const isStepValid = () => {
    switch (step) {
      case 1:
        return formData.full_name && formData.email && formData.phone && formData.country;
      case 2:
        return formData.specialization && formData.experience_years;
      case 3:
        return formData.languages.length > 0 && formData.bio;
      default:
        return true;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900 text-white p-6">
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-amber-500/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-orange-500/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>

      <div className="relative z-10 max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center mb-4">
            <Scale className="w-12 h-12 text-amber-400" />
          </div>
          <h1 className="text-3xl font-bold mb-2">Join Lawsyde Network</h1>
          <p className="text-blue-200">Complete your profile to connect with clients worldwide</p>
        </div>

        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex items-center justify-center space-x-4 mb-4">
            {[1, 2, 3, 4].map((stepNum) => (
              <div key={stepNum} className="flex items-center">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold transition-all duration-300 ${
                  step >= stepNum ? 'bg-emerald-500 text-white scale-110' : 'bg-white/20 text-gray-400'
                }`}>
                  {stepNum}
                </div>
                {stepNum < 4 && (
                  <div className={`w-16 h-1 mx-2 transition-all duration-300 ${
                    step > stepNum ? 'bg-emerald-500' : 'bg-white/20'
                  }`} />
                )}
              </div>
            ))}
          </div>
          <div className="text-center text-blue-200 text-sm">
            Step {step} of 4: {
              step === 1 ? 'Basic Information' :
              step === 2 ? 'Professional Details' :
              step === 3 ? 'Profile & Languages' :
              'Review & Submit'
            }
          </div>
        </div>

        <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20 shadow-2xl">
          {/* Step 1: Basic Information */}
          {step === 1 && (
            <div className="space-y-6">
              <h3 className="text-xl font-bold mb-6 flex items-center">
                <User className="w-6 h-6 text-emerald-400 mr-3" />
                Basic Information
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-white mb-2">Full Name *</label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                    <input
                      type="text"
                      value={formData.full_name}
                      onChange={(e) => handleInputChange('full_name', e.target.value)}
                      className="w-full pl-10 pr-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-emerald-400 transition-colors"
                      placeholder="Enter your full name"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-white mb-2">Email *</label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => handleInputChange('email', e.target.value)}
                      className="w-full pl-10 pr-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-emerald-400 transition-colors"
                      placeholder="Enter your email"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-white mb-2">Phone Number *</label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => handleInputChange('phone', e.target.value)}
                      className="w-full pl-10 pr-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-emerald-400 transition-colors"
                      placeholder="+30 123 456 7890"
                      required
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Step 2: Professional Details */}
          {step === 2 && (
            <div className="space-y-6">
              <h3 className="text-xl font-bold mb-6 flex items-center">
                <Award className="w-6 h-6 text-emerald-400 mr-3" />
                Professional Details
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-white mb-2">Legal Specialization *</label>
                  <select
                    value={formData.specialization}
                    onChange={(e) => handleInputChange('specialization', e.target.value)}
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white focus:outline-none focus:border-emerald-400 transition-colors appearance-none"
                    required
                  >
                    <option value="" className="bg-slate-800">Select specialization</option>
                    {specializations.map((spec) => (
                      <option key={spec} value={spec} className="bg-slate-800">
                        {spec}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-white mb-2">Years of Experience *</label>
                  <div className="relative">
                    <Award className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                    <input
                      type="number"
                      value={formData.experience_years}
                      onChange={(e) => handleInputChange('experience_years', e.target.value)}
                      className="w-full pl-10 pr-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-emerald-400 transition-colors"
                      placeholder="5"
                      min="0"
                      max="50"
                      required
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Step 3: Profile & Languages */}
          {step === 3 && (
            <div className="space-y-6">
              <h3 className="text-xl font-bold mb-6 flex items-center">
                <Languages className="w-6 h-6 text-emerald-400 mr-3" />
                Profile & Languages
              </h3>
              
              <div>
                <label className="block text-sm font-medium text-white mb-2">Professional Bio *</label>
                <textarea
                  value={formData.bio}
                  onChange={(e) => handleInputChange('bio', e.target.value)}
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-emerald-400 transition-colors resize-none"
                  placeholder="Tell clients about your experience, approach, and what makes you unique..."
                  rows={5}
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-white mb-3">Languages Spoken *</label>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {availableLanguages.map((language) => (
                    <button
                      key={language}
                      type="button"
                      onClick={() => handleLanguageToggle(language)}
                      className={`p-3 rounded-xl border transition-all duration-300 text-sm font-medium ${
                        formData.languages.includes(language)
                          ? 'bg-emerald-500/30 border-emerald-400 text-emerald-200 transform scale-105 shadow-lg shadow-emerald-500/30'
                          : 'bg-white/5 border-white/20 text-gray-300 hover:bg-white/10'
                      }`}
                    >
                      {language}
                    </button>
                  ))}
                </div>
                <p className="text-blue-200 text-xs mt-2">Select all languages you can provide legal services in</p>
              </div>
            </div>
          )}

          {/* Step 4: Review */}
          {step === 4 && (
            <div className="space-y-6">
              <h3 className="text-xl font-bold mb-6 flex items-center">
                <FileText className="w-6 h-6 text-emerald-400 mr-3" />
                Review Your Application
              </h3>
              
              <div className="bg-white/5 rounded-xl p-6 border border-white/10">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-bold text-emerald-300 mb-3">Personal Information</h4>
                    <div className="space-y-2 text-sm">
                      <p><span className="text-blue-200">Name:</span> {formData.full_name}</p>
                      <p><span className="text-blue-200">Email:</span> {formData.email}</p>
                      <p><span className="text-blue-200">Phone:</span> {formData.phone}</p>
                      <p><span className="text-blue-200">Country:</span> {formData.country}</p>
                    </div>
                  </div>
                  
                  <div>
                    <h4 className="font-bold text-emerald-300 mb-3">Professional Details</h4>
                    <div className="space-y-2 text-sm">
                      <p><span className="text-blue-200">Specialization:</span> {formData.specialization}</p>
                      <p><span className="text-blue-200">Experience:</span> {formData.experience_years} years</p>
                      <p><span className="text-blue-200">Languages:</span> {formData.languages.join(', ')}</p>
                    </div>
                  </div>
                </div>
                
                <div className="mt-6">
                  <h4 className="font-bold text-emerald-300 mb-3">Bio</h4>
                  <p className="text-blue-200 text-sm">{formData.bio}</p>
                </div>
              </div>

              <div className="bg-amber-500/20 border border-amber-400/30 rounded-xl p-4">
                <h4 className="font-bold text-amber-200 mb-2">Application Review Process</h4>
                <ul className="text-amber-100 text-sm space-y-1">
                  <li>• Your application will be reviewed within 24-48 hours</li>
                  <li>• We'll verify your credentials and professional standing</li>
                  <li>• You'll receive an email notification once approved</li>
                  <li>• Approved lawyers get immediate access to client bookings</li>
                </ul>
              </div>
            </div>
          )}

          {/* Navigation Buttons */}
          <div className="flex justify-between mt-8">
            <div>
              {step > 1 ? (
                <button
                  onClick={prevStep}
                  className="bg-gray-600 hover:bg-gray-500 text-white px-6 py-3 rounded-xl font-bold transition-colors"
                >
                  Previous
                </button>
              ) : (
                <button
                  onClick={() => navigate('/role-selection')}
                  className="text-blue-300 hover:text-blue-200 font-medium transition-colors"
                >
                  ← Back to Role Selection
                </button>
              )}
            </div>

            <div>
              {step < 4 ? (
                <button
                  onClick={nextStep}
                  disabled={!isStepValid()}
                  className="bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white px-6 py-3 rounded-xl font-bold transition-all duration-300 disabled:opacity-50 flex items-center transform hover:scale-105"
                >
                  Next Step
                  <ArrowRight className="ml-2 w-5 h-5" />
                </button>
              ) : (
                <button
                  onClick={handleSubmit}
                  disabled={loading}
                  className="bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-500 hover:to-orange-500 text-white px-8 py-3 rounded-xl font-bold transition-all duration-300 disabled:opacity-50 flex items-center transform hover:scale-105"
                >
                  {loading ? (
                    <>
                      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                      Submitting...
                    </>
                  ) : (
                    <>
                      Submit Application
                      <ArrowRight className="ml-2 w-5 h-5" />
                    </>
                  )}
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LawyerOnboarding;