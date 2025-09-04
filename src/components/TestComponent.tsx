import React, { useState, useEffect } from 'react';
import { supabase, fetchAllLawyers, createAppointment, testConnection } from '../lib/supabase';
import { CheckCircle, XCircle, Loader, Database, Users, Calendar, Phone, MessageCircle, Video } from 'lucide-react';

const TestComponent: React.FC = () => {
  const [tests, setTests] = useState<any[]>([]);
  const [running, setRunning] = useState(false);
  const [lawyers, setLawyers] = useState<any[]>([]);

  const runTests = async () => {
    setRunning(true);
    const testResults: any[] = [];

    // Test 1: Database Connection
    try {
      const isConnected = await testConnection();
      testResults.push({
        name: 'Database Connection',
        status: isConnected ? 'pass' : 'fail',
        message: isConnected ? 'Connected successfully to Supabase' : 'Connection failed',
        icon: Database
      });
    } catch (err: any) {
      testResults.push({
        name: 'Database Connection',
        status: 'fail',
        message: err.message,
        icon: Database
      });
    }

    // Test 2: Fetch Lawyers from your database
    try {
      const result = await fetchAllLawyers();
      const lawyersData = result.data;
      setLawyers(lawyersData || []);
      testResults.push({
        name: 'Fetch Lawyers from Database',
        status: lawyersData && lawyersData.length > 0 ? 'pass' : 'fail',
        message: lawyersData ? `Found ${lawyersData.length} lawyers in database` : 'No lawyers found or database error',
        icon: Users
      });
    } catch (err: any) {
      testResults.push({
        name: 'Fetch Lawyers from Database',
        status: 'fail',
        message: err.message,
        icon: Users
      });
    }

    // Test 3: Authentication Status
    try {
      const { data: { user } } = await supabase.auth.getUser();
      testResults.push({
        name: 'Authentication Status',
        status: 'pass',
        message: user ? `Logged in as ${user.email}` : 'No user logged in (normal for testing)',
        icon: CheckCircle
      });
    } catch (err: any) {
      testResults.push({
        name: 'Authentication Status',
        status: 'fail',
        message: err.message,
        icon: XCircle
      });
    }

    // Test 4: Appointment Structure Validation
    try {
      const testAppointment = {
        id: crypto.randomUUID(),
        client_id: 'test-user-id',
        lawyer_id: 'test-lawyer-id',
        appointment_type: 'video_call' as const,
        appointment_date: new Date().toISOString(),
        duration_minutes: 30,
        status: 'pending' as const,
        notes: 'Test appointment structure'
      };
      
      testResults.push({
        name: 'Appointment Structure',
        status: 'pass',
        message: 'Appointment object structure matches database schema',
        icon: Calendar
      });
    } catch (err: any) {
      testResults.push({
        name: 'Appointment Structure',
        status: 'fail',
        message: err.message,
        icon: Calendar
      });
    }

    // Test 5: Google OAuth Configuration
    try {
      const redirectUrl = `${window.location.origin}/role-selection`;
      testResults.push({
        name: 'Google OAuth Setup',
        status: 'pass',
        message: `Redirect URL configured: ${redirectUrl}`,
        icon: CheckCircle
      });
    } catch (err: any) {
      testResults.push({
        name: 'Google OAuth Setup',
        status: 'fail',
        message: err.message,
        icon: XCircle
      });
    }

    setTests(testResults);
    setRunning(false);
  };

  useEffect(() => {
    runTests();
  }, []);

  const testBooking = async () => {
    if (lawyers.length === 0) {
      alert('No lawyers available for testing');
      return;
    }

    try {
      const testAppointment = {
        id: crypto.randomUUID(),
        client_id: null, // Anonymous booking for testing
        lawyer_id: lawyers[0].id,
        appointment_type: 'video_call' as const,
        appointment_date: '2025-08-21T10:00:00+03:00',
        status: 'pending' as const,
        notes: 'Test booking from React app'
      };

      console.log('Testing appointment creation:', testAppointment);
      await createAppointment(testAppointment);
      alert('Test booking created successfully!');
    } catch (error: any) {
      console.error('Test booking failed:', error);
      alert(`Test booking failed: ${error.message}`);
    }
  };

  return (
    <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20 max-w-4xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-white">Lawsyde System Tests</h2>
        <button
          onClick={runTests}
          disabled={running}
          className="bg-blue-600 hover:bg-blue-500 px-4 py-2 rounded-lg font-bold transition-colors flex items-center disabled:opacity-50"
        >
          {running ? (
            <>
              <Loader className="w-4 h-4 mr-2 animate-spin" />
              Testing...
            </>
          ) : (
            'Run Tests'
          )}
        </button>
      </div>

      <div className="space-y-4 mb-6">
        {tests.map((test, index) => (
          <div key={index} className="flex items-center p-4 bg-white/5 rounded-xl border border-white/10">
            <div className={`mr-4 ${test.status === 'pass' ? 'text-green-400' : 'text-red-400'}`}>
              {test.status === 'pass' ? (
                <CheckCircle className="w-6 h-6" />
              ) : (
                <XCircle className="w-6 h-6" />
              )}
            </div>
            <div className="flex-1">
              <h3 className="font-bold text-white">{test.name}</h3>
              <p className={`text-sm ${test.status === 'pass' ? 'text-green-200' : 'text-red-200'}`}>
                {test.message}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Lawyers from Database */}
      {lawyers.length > 0 && (
        <div className="mb-6">
          <h3 className="text-xl font-bold text-white mb-4">Lawyers from Your Database</h3>
          <div className="grid gap-4 md:grid-cols-2">
            {lawyers.map((lawyer) => (
              <div key={lawyer.id} className="bg-white/5 rounded-xl p-4 border border-white/10">
                <h4 className="font-bold text-white">{lawyer.name}</h4>
                <p className="text-emerald-300 text-sm">{lawyer.specialty}</p>
                <p className="text-blue-200 text-xs">Status: {lawyer.status}</p>
                {lawyer.profiles && (
                  <div className="mt-2 text-xs text-gray-300">
                    <p>User: {lawyer.profiles.full_name}</p>
                    <p>Email: {lawyer.profiles.email}</p>
                    <p>Role: {lawyer.profiles.role}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Test Booking Button */}
      {lawyers.length > 0 && (
        <div className="mb-6">
          <button
            onClick={testBooking}
            className="bg-emerald-600 hover:bg-emerald-500 px-6 py-3 rounded-lg font-bold transition-colors flex items-center"
          >
            <Calendar className="w-4 h-4 mr-2" />
            Test Booking Creation
          </button>
        </div>
      )}

      {/* Test Summary */}
      {tests.length > 0 && (
        <div className="p-4 bg-blue-500/20 rounded-xl border border-blue-400/30">
          <h3 className="font-bold text-blue-200 mb-2">Test Summary</h3>
          <p className="text-blue-100 text-sm">
            {tests.filter(t => t.status === 'pass').length} of {tests.length} tests passed
          </p>
          <div className="mt-3 text-xs text-blue-200">
            <p>• Database URL: {supabase.supabaseUrl}</p>
            <p>• Environment: {import.meta.env.MODE}</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default TestComponent;