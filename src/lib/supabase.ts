import { createClient } from '@supabase/supabase-js';

// Supabase configuration
// Use hardcoded values to ensure they work in production
const supabaseUrl = 'https://xrrlidacabeuctjauhjh.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InhycmxpZGFjYWJldWN0amF1aGpoIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTQ0MzE2MDksImV4cCI6MjA3MDAwNzYwOX0.CEj6_R6CMkxAqeqZRX3s40IEfinVNJJmUcx_C0aLeXk';

// Validate URLs before creating client
if (!supabaseUrl || !supabaseUrl.startsWith('http')) {
  console.error('Invalid Supabase URL:', supabaseUrl);
}

if (!supabaseAnonKey || supabaseAnonKey.length < 10) {
  console.error('Invalid Supabase anon key');
}

console.log('Supabase config:', { url: supabaseUrl, keyLength: supabaseAnonKey.length });

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export interface User {
  id: string;
  email: string;
  full_name: string;
  phone?: string;
  role: 'client' | 'lawyer';
  created_at: string;
  updated_at: string;
}

export interface Lawyer {
  id: string;
  user_id?: string;
  name: string;
  specialty: string;
  calendly_link?: string;
  contact_info: string;
  profile_photo_url?: string;
  status: string;
  created_at: string;
  updated_at: string;
  profiles?: User;
}

export interface Appointment {
  id: string;
  client_id: string;
  lawyer_id?: string;
  appointment_type: 'video_call' | 'in_person';
  appointment_date: string;
  duration_minutes?: number;
  status: 'pending' | 'confirmed' | 'cancelled' | 'completed';
  notes?: string;
  meeting_link?: string;
  location?: string;
  created_at: string;
  updated_at: string;
}

// ---------------------------
// Supabase helper functions
// ---------------------------

export async function fetchAllLawyers() {
  try {
    console.log('Fetching lawyers from database...');
    const { data, error } = await supabase
      .from('lawyers')
      .select('*');
      
    if (error) {
      console.error('Database error fetching lawyers:', error);
      throw error;
    }
    console.log('Successfully fetched lawyers:', data?.length || 0);
    return data || [];
  } catch (error) {
    console.error('Network error fetching lawyers:', error);
    return { data: [], error };
  }
}

export async function fetchAppointments(lawyer_id: string) {
  try {
    const { data: { user } } = await supabase.auth.getUser();
    
    if (!user) {
      console.error('No authenticated user found');
      return { data: [], error: { message: 'User not authenticated' } };
    }

    const { data, error } = await supabase
      .from('appointments')
      .select(`
        *,
        client:profiles!appointments_client_id_fkey (
          id,
          full_name,
          email,
          phone
        )
      `)
      .or(`client_id.eq.${user.id},lawyer_id.eq.${user.id}`)
      .order('appointment_date', { ascending: true });
      
    return { data: data || [], error };
  } catch (error: any) {
    console.error('Error fetching appointments:', error);
    return { data: [], error };
  }
}

export async function createAppointment(appointment: {
  id: string;
  client_id: string | null;
  lawyer_id: string;
  appointment_type: 'video_call' | 'in_person';
  appointment_date: string;
  duration_minutes?: number;
  status?: 'pending' | 'confirmed' | 'cancelled' | 'completed';
  notes?: string;
  meeting_link?: string;
  location?: string;
}) {
  try {
    const { data: { user } } = await supabase.auth.getUser();
    
    if (!user) {
      console.error('No authenticated user found');
      return { data: null, error: { message: 'User not authenticated' } };
    }

    // Ensure the appointment has the correct client_id
    const appointmentWithUser = {
      ...appointment,
      client_id: appointment.client_id || user.id
    };

    const { data, error } = await supabase
      .from('appointments')
      .insert([appointmentWithUser])
      .select();
      
    return { data, error };
  } catch (error: any) {
    console.error('Error creating appointment:', error);
    return { data: null, error };
  }
}

export async function getClientAppointments(clientId: string) {
  try {
    const { data: { user } } = await supabase.auth.getUser();
    
    if (!user) {
      console.error('No authenticated user found');
      return { data: [], error: { message: 'User not authenticated' } };
    }

    const { data, error } = await supabase
      .from('appointments')
      .select(`
        *,
        lawyer:profiles!appointments_lawyer_id_fkey (
          id,
          full_name,
          email,
          phone
        )
      `)
      .eq('client_id', user.id)
      .order('appointment_date', { ascending: true });
      
    return { data: data || [], error };
  } catch (error: any) {
    console.error('Error fetching client appointments:', error);
    return { data: [], error };
  }
}

export async function updateAppointmentStatus(
  id: string, 
  status: 'pending' | 'confirmed' | 'cancelled' | 'completed'
) {
  const { data, error } = await supabase
    .from('appointments')
    .update({ status })
    .eq('id', id)
    .select();
  return { data, error };
}

// Authentication Functions
export const signUp = async (email: string, password: string, fullName: string) => {
  try {
    console.log('Attempting signup for:', email);
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          full_name: fullName
        }
      }
    });
    
    console.log('Signup result:', { data, error });
    return { data, error };
  } catch (error: any) {
    console.error('Signup error:', error);
    return { data: null, error };
  }
};

export const signIn = async (email: string, password: string) => {
  try {
    console.log('Attempting signin for:', email);
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password
    });
    
    console.log('Signin result:', { data, error });
    return { data, error };
  } catch (error: any) {
    console.error('Signin error:', error);
    return { data: null, error };
  }
};

export const signOut = async () => {
  try {
    console.log('Signing out...');
    const { error } = await supabase.auth.signOut();
    console.log('Signout result:', { error });
    return { error };
  } catch (error: any) {
    console.error('Signout error:', error);
    return { error };
  }
};

export const signInWithGoogle = async () => {
  try {
    console.log('Attempting Google signin...');
    const redirectUrl = `${window.location.origin}/auth/callback`;
    console.log('Google redirect URL:', redirectUrl);
    
    const { data, error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo: redirectUrl
      }
    });
    console.log('Google signin result:', { data, error });
    return { data, error };
  } catch (error: any) {
    console.error('Google signin error:', error);
    return { data: null, error };
  }
};

// User Profile Functions
export const createProfile = async (profileData: {
  id: string;
  full_name: string;
  email: string;
  role: 'client' | 'lawyer';
  phone?: string;
}) => {
  try {
    console.log('Creating profile:', profileData);
    const { data, error } = await supabase
      .from('profiles')
      .upsert([profileData], { onConflict: 'email' })
      .select()
      .single();
    
    console.log('Profile creation result:', { data, error });
    return { data, error };
  } catch (error: any) {
    console.error('Profile creation error:', error);
    return { data: null, error };
  }
};

export const getUserProfile = async (userId: string) => {
  try {
    console.log('Fetching profile for user:', userId);
    const { data, error } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', userId)
      .maybeSingle();
    
    console.log('Profile fetch result:', { data, error });
    return { data, error };
  } catch (error: any) {
    console.error('Profile fetch error:', error);
    return { data: null, error };
  }
};

// Lawyer Functions
export const createLawyerInDatabase = async (lawyerData: {
  user_id: string;
  name: string;
  specialty: string;
  contact_info: string;
}) => {
  try {
    console.log('Creating lawyer profile:', lawyerData);
    const { data, error } = await supabase
      .from('lawyers')
      .insert([lawyerData])
      .select()
      .single();
    
    console.log('Lawyer creation result:', { data, error });
    return { data, error };
  } catch (error: any) {
    console.error('Lawyer creation error:', error);
    return { data: null, error };
  }
};

// Real-time Subscriptions
export const subscribeToAppointments = (lawyerId: string, callback: (payload: any) => void) => {
  return supabase
    .channel('lawyer-appointments')
    .on('postgres_changes', 
      { 
        event: '*', 
        schema: 'public', 
        table: 'appointments',
        filter: `lawyer_id=eq.${lawyerId}`
      }, 
      callback
    )
    .subscribe();
};

export const subscribeToAppointmentUpdates = (clientId: string, callback: (payload: any) => void) => {
  return supabase
    .channel('client-appointments')
    .on('postgres_changes', 
      { 
        event: '*', 
        schema: 'public', 
        table: 'appointments',
        filter: `client_id=eq.${clientId}`
      }, 
      callback
    )
    .subscribe();
};

// Utility Functions
export const generateMeetingLink = () => {
  const roomName = `lawsyde-${Date.now()}`;
  return `https://meet.jit.si/${roomName}`;
};

export const formatPhoneForWhatsApp = (phone: string) => {
  return phone.replace(/\D/g, '');
};

// Test connection function
export const testConnection = async () => {
  try {
    console.log('Testing Supabase connection...');
    const { data, error } = await supabase.from('users').select('count').limit(1);
    console.log('Connection test result:', { data, error });
    return !error;
  } catch (error) {
    console.error('Connection test failed:', error);
    return false;
  }
};

// Athens Lawyers Data - Fallback data when database is not available
export const athensLawyers = [
  {
    id: 'nikos-paterakis',
    name: 'Nikos Paterakis',
    full_name: 'Nikos Paterakis',
    specialty: 'Immigration & Corporate Law',
    specialization: 'Immigration & Corporate Law',
    experience: 8,
    experience_years: 8,
    rating: 4.9,
    reviews: 127,
    total_reviews: 127,
    phone: '+30 6947601994',
    email: 'nikos@test.com',
    facebook: 'https://www.facebook.com/nikos.paterakis97',
    facebook_profile: 'https://www.facebook.com/nikos.paterakis97',
    image: 'https://images.pexels.com/photos/5668858/pexels-photo-5668858.jpeg?auto=compress&cs=tinysrgb&w=400',
    languages: ['Greek', 'English', 'German'],
    location: 'Athens, Greece',
    country: 'Athens, Greece',
    responseTime: '< 30 sec',
    casesResolved: 1247,
    total_cases: 1247,
    freeConsultation: true,
    whatsapp: '+30 6947601994'
  },
  {
    id: 'ria-stavraka',
    name: 'Ria Stavraka',
    full_name: 'Ria Stavraka',
    specialty: 'Corporate & Immigration Law',
    specialization: 'Corporate & Immigration Law',
    experience: 6,
    experience_years: 6,
    rating: 4.8,
    reviews: 89,
    total_reviews: 89,
    phone: '+30 6985799064',
    email: 'ria@test.com',
    facebook: 'https://www.facebook.com/ria.st.3',
    facebook_profile: 'https://www.facebook.com/ria.st.3',
    image: 'https://images.pexels.com/photos/5668473/pexels-photo-5668473.jpeg?auto=compress&cs=tinysrgb&w=400',
    languages: ['Greek', 'English'],
    location: 'Athens, Greece',
    country: 'Athens, Greece',
    responseTime: '< 15 sec',
    casesResolved: 892,
    total_cases: 892,
    freeConsultation: true,
    whatsapp: '+30 6985799064'
  },
  {
    id: 'advalaw-firm',
    name: 'ADVALAW Firm',
    full_name: 'ADVALAW Firm',
    specialty: 'Immigration Law',
    specialization: 'Immigration Law',
    experience: 12,
    experience_years: 12,
    rating: 4.9,
    reviews: 203,
    total_reviews: 203,
    phone: '+30 6987377519',
    email: 'advalaw@test.com',
    facebook: 'https://www.facebook.com/advalaw.gr',
    facebook_profile: 'https://www.facebook.com/advalaw.gr',
    image: 'https://images.pexels.com/photos/5668772/pexels-photo-5668772.jpeg?auto=compress&cs=tinysrgb&w=400',
    languages: ['Greek', 'English', 'French'],
    location: 'Athens, Greece',
    country: 'Athens, Greece',
    responseTime: '< 10 sec',
    casesResolved: 2156,
    total_cases: 2156,
    freeConsultation: true,
    whatsapp: '+30 6987377519'
  },
  {
    id: 'expat-law',
    name: 'Expat Law',
    full_name: 'Expat Law',
    specialty: 'Immigration & Corporate Law',
    specialization: 'Immigration & Corporate Law',
    experience: 10,
    experience_years: 10,
    rating: 4.7,
    reviews: 156,
    total_reviews: 156,
    phone: '+30 6945551914',
    email: 'expat@test.com',
    facebook: 'https://www.facebook.com/Xpatlaw',
    facebook_profile: 'https://www.facebook.com/Xpatlaw',
    image: 'https://images.pexels.com/photos/5668473/pexels-photo-5668473.jpeg?auto=compress&cs=tinysrgb&w=400',
    languages: ['Greek', 'English', 'Spanish'],
    location: 'Athens, Greece',
    country: 'Athens, Greece',
    responseTime: '< 45 sec',
    casesResolved: 1089,
    total_cases: 1089,
    freeConsultation: true,
    whatsapp: '+30 6945551914'
  },
  {
    id: 'oganov-partners',
    name: 'Oganov & Partners',
    full_name: 'Oganov & Partners',
    specialty: 'Corporate & Immigration Law',
    specialization: 'Corporate & Immigration Law',
    experience: 15,
    experience_years: 15,
    rating: 4.9,
    reviews: 298,
    total_reviews: 298,
    phone: '+30 6989825416',
    email: 'oganov@test.com',
    facebook: 'https://www.facebook.com/lawyerswithoutbordersgr',
    facebook_profile: 'https://www.facebook.com/lawyerswithoutbordersgr',
    image: 'https://images.pexels.com/photos/5668858/pexels-photo-5668858.jpeg?auto=compress&cs=tinysrgb&w=400',
    languages: ['Greek', 'English', 'Russian'],
    location: 'Athens, Greece',
    country: 'Athens, Greece',
    responseTime: '< 20 sec',
    casesResolved: 3421,
    total_cases: 3421,
    freeConsultation: true,
    whatsapp: '+30 6989825416'
  },
  {
    id: 'nefeli-makrynikola',
    name: 'Nefeli Makrynikola',
    full_name: 'Nefeli Makrynikola',
    specialty: 'Immigration & Corporate Law',
    specialization: 'Immigration & Corporate Law',
    experience: 7,
    experience_years: 7,
    rating: 4.8,
    reviews: 134,
    total_reviews: 134,
    phone: '+30 6937288138',
    email: 'nefeli@test.com',
    facebook: 'https://www.facebook.com/profile.php?id=100064046242044',
    facebook_profile: 'https://www.facebook.com/profile.php?id=100064046242044',
    image: 'https://images.pexels.com/photos/5668473/pexels-photo-5668473.jpeg?auto=compress&cs=tinysrgb&w=400',
    languages: ['Greek', 'English'],
    location: 'Athens, Greece',
    country: 'Athens, Greece',
    responseTime: '< 1 min',
    casesResolved: 756,
    total_cases: 756,
    freeConsultation: true,
    whatsapp: '+30 6937288138'
  }
];

export const getLawyerByEmail = (email: string) => {
  return athensLawyers.find(lawyer => lawyer.email === email);
};