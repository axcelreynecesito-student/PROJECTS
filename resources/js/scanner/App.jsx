import React, { useState, useEffect, useRef } from 'react';
import { Camera, XCircle, Scan, User, FileWarning, CheckCircle, ChevronRight, ArrowLeft } from 'lucide-react';

// --- API CONNECTION CONFIGURATION (FOR LARAVEL BACKEND) ---
// NOTE TO BACKEND FRIEND: This is the base URL your API must serve from.
// e.g., for /students/23-1025, the frontend calls: http://localhost:8000/api/students/23-1025
const LARAVEL_API_URL = 'http://localhost:8000/api'; 

// Get CSRF token from meta tag
const getCsrfToken = () => {
  const token = document.querySelector('meta[name="csrf-token"]');
  return token ? token.getAttribute('content') : '';
};
// -----------------------------------------------------------

// --- QR Scanner Component (Internal) ---
const QRScanner = ({ onScanSuccess, onScanFailure, onClose }) => {
  const scannerRef = useRef(null);
  const [isLibraryLoaded, setIsLibraryLoaded] = useState(false);

  useEffect(() => {
    const scriptId = 'html5-qrcode-script';
    // Check if library is already loaded
    if (window.Html5QrcodeScanner) {
      setIsLibraryLoaded(true);
      return;
    }
    // Check if script tag exists
    if (document.getElementById(scriptId)) {
      const checkInterval = setInterval(() => {
        if (window.Html5QrcodeScanner) {
          setIsLibraryLoaded(true);
          clearInterval(checkInterval);
        }
      }, 100);
      return;
    }
    // Load script
    const script = document.createElement('script');
    script.id = scriptId;
    script.src = "https://unpkg.com/html5-qrcode";
    script.async = true;
    script.onload = () => setIsLibraryLoaded(true);
    document.body.appendChild(script);
  }, []);

  useEffect(() => {
    if (!isLibraryLoaded) return;

    // FIX: Removed videoConstraints entirely.
    const config = {
      fps: 10,
      qrbox: { width: 250, height: 250 },
      aspectRatio: 1.0
    };

    // Initialize the scanner UI
    const html5QrcodeScanner = new window.Html5QrcodeScanner(
      "reader", 
      config, 
      /* verbose= */ false
    );

    html5QrcodeScanner.render(
      (decodedText) => {
        // Success callback
        html5QrcodeScanner.clear().then(() => {
          onScanSuccess(decodedText);
        }).catch(err => console.error("Failed to clear scanner", err));
      }, 
      (errorMessage) => { 
        // Error callback (scanning)
        if (onScanFailure) onScanFailure(errorMessage); 
      }
    );

    scannerRef.current = html5QrcodeScanner;

    // Cleanup
    return () => {
      if (scannerRef.current) {
        scannerRef.current.clear().catch(() => {});
      }
    };
  }, [isLibraryLoaded, onScanSuccess, onScanFailure]);

  return (
    <div className="fixed inset-0 z-50 bg-black bg-opacity-95 flex flex-col items-center justify-center p-4 animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl overflow-hidden shadow-2xl w-full max-w-md relative flex flex-col max-h-[90vh]">
        
        {/* Header */}
        <div className="bg-gray-900 text-white p-4 flex justify-between items-center shrink-0">
          <div className="flex items-center gap-2">
            <Camera className="w-5 h-5 text-green-400" />
            <span className="font-bold">Scan ID</span>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-full text-gray-400 hover:text-white">
            <XCircle className="w-6 h-6" />
          </button>
        </div>

        {/* The Scanner Container - Camera Preview shows here */}
        <div className="p-0 bg-black flex-1 flex flex-col justify-center relative min-h-[300px]">
             {!isLibraryLoaded && (
               <div className="absolute inset-0 flex items-center justify-center text-white">
                 <div className="flex flex-col items-center gap-2">
                    <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    <span>Starting Camera...</span>
                 </div>
               </div>
             )}
             {/* This div is where the library injects the <video> preview */}
             <div id="reader" className="w-full h-full [&>div]:!shadow-none [&>div]:!border-0"></div>
        </div>
        
        <div className="bg-gray-50 p-4 border-t border-gray-100 text-center shrink-0">
          <p className="text-xs text-gray-500">Align QR code within the frame</p>
        </div>
      </div>
    </div>
  );
};

// --- Main App Component ---
function App() {
  const [view, setView] = useState('home'); // home, scanning, profile, violation, success
  const [studentData, setStudentData] = useState(null);
  const [selectedViolation, setSelectedViolation] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [manualId, setManualId] = useState(''); // New state for manual input
  const [violations, setViolations] = useState([]); // Violations from API
  const [loadingViolations, setLoadingViolations] = useState(false);
  const [customViolationText, setCustomViolationText] = useState(''); // Custom violation text
  const [isCustomViolation, setIsCustomViolation] = useState(false); // Whether "Other" is selected
  const [violationDescription, setViolationDescription] = useState(''); // Description/remarks for the violation

  // Fetch violation types from API
  useEffect(() => {
    const fetchViolations = async () => {
      setLoadingViolations(true);
      try {
        const response = await fetch(`${LARAVEL_API_URL}/violations`, {
          headers: {
            'Accept': 'application/json',
            'X-Requested-With': 'XMLHttpRequest',
          },
        });
        
        if (response.ok) {
          const result = await response.json();
          setViolations(result.data || []);
        }
      } catch (error) {
        console.error('Failed to fetch violations:', error);
      } finally {
        setLoadingViolations(false);
      }
    };

    fetchViolations();
  }, []);

  // Handle successful scan OR manual input
  const handleScanSuccess = async (decodedText) => {
    setView('profile'); // Switch to profile view while loading data
    setStudentData({ id: decodedText, name: 'Loading...', program: 'Fetching...', year: 'N/A', status: 'Verifying' });
    
    // --- API Call: Fetch Student Profile ---
    try {
      // Endpoint: GET http://localhost:8000/api/students/{id_number}
      const csrfToken = getCsrfToken();
      const response = await fetch(`${LARAVEL_API_URL}/students/${decodedText}`, {
        headers: {
          'Accept': 'application/json',
          'X-Requested-With': 'XMLHttpRequest',
          'X-CSRF-TOKEN': csrfToken,
        },
        credentials: 'same-origin',
      });
      
      if (!response.ok) {
        // Try to get error message from response
        let errorMessage = 'Student ID not recognized by server.';
        try {
          const errorData = await response.json();
          errorMessage = errorData.message || errorMessage;
        } catch (e) {
          // Response is not JSON, use default message
        }
        throw new Error(errorMessage);
      }

      const result = await response.json();
      
      // Check if response has success flag and data
      if (!result.success || !result.data) {
        throw new Error('Invalid response from server.');
      }
      
      const { data } = result;
      
      // EXPECTED LARAVEL RESPONSE STRUCTURE:
      // { success: true, data: { full_name, program, year_level, status } }
      setStudentData({ 
        id: decodedText, 
        name: data.full_name || 'Name Missing', 
        program: data.program || 'N/A', 
        year: data.year_level || 'N/A', 
        status: data.status || 'Verified' 
      });
      setView('profile'); // Display the fetched profile

    } catch (error) {
      console.error("API Error during student lookup:", error);
      
      // Determine error type for better user feedback
      let errorName = 'ID Not Found / System Error';
      let errorProgram = 'Check Network Connection';
      
      if (error.message.includes('NetworkError') || error.message.includes('Failed to fetch')) {
        errorProgram = 'Unable to connect to server. Please check your network.';
      } else if (error.message.includes('not found')) {
        errorProgram = 'Student ID does not exist in the system.';
      } else {
        errorProgram = error.message || 'Please try again or contact support.';
      }
      
      // Fallback for not found or connection error
      setStudentData({ 
        id: decodedText, 
        name: errorName, 
        program: errorProgram, 
        year: 'N/A', 
        status: 'Error'
      });
      setView('profile'); // Show the error profile
    }
  };

  const handleSubmitTicket = async () => {
    if ((!selectedViolation && !isCustomViolation) || !studentData) return;
    if (isCustomViolation && !customViolationText.trim()) {
      alert('Please enter a custom violation description.');
      return;
    }
    if (!violationDescription.trim()) {
      alert('Please provide a description of the violation.');
      return;
    }
    setIsSubmitting(true);

    // --- API Call: Submit Violation ---
    try {
      // Endpoint: POST http://localhost:8000/api/tickets
      const csrfToken = getCsrfToken();
      const response = await fetch(`${LARAVEL_API_URL}/tickets`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
          'X-Requested-With': 'XMLHttpRequest',
          'X-CSRF-TOKEN': csrfToken,
        },
        credentials: 'same-origin',
        body: (() => {
          // Prepare request body
          const requestBody = {
            student_id_number: studentData.id,
            location: 'Main Gate Checkpoint', 
            officer_id: 'G-001',
          };
          
          // Add violation data based on type
          if (isCustomViolation) {
            requestBody.custom_violation = customViolationText.trim();
          } else if (selectedViolation) {
            requestBody.violation_type_id = parseInt(selectedViolation, 10);
          }
          
          // Always include description/remarks
          requestBody.remarks = violationDescription.trim();
          
          return JSON.stringify(requestBody);
        })()
      });

      if (!response.ok) {
        // Try to parse error response as JSON
        let errorMessage = 'Failed to submit ticket.';
        try {
          const errorData = await response.json();
          
          // Handle validation errors with detailed messages
          if (errorData.errors) {
            const errorMessages = [];
            for (const [field, messages] of Object.entries(errorData.errors)) {
              if (Array.isArray(messages)) {
                errorMessages.push(...messages);
              } else {
                errorMessages.push(messages);
              }
            }
            errorMessage = errorMessages.length > 0 
              ? errorMessages.join('. ') 
              : (errorData.message || 'Validation failed.');
          } else {
            errorMessage = errorData.message || 'Failed to submit.';
          }
        } catch (jsonError) {
          // If response is not JSON (e.g., HTML error page), get text
          const text = await response.text();
          errorMessage = `Server Error (${response.status}): ${text.substring(0, 100)}`;
        }
        throw new Error(errorMessage);
      }
      
      // Parse success response
      const result = await response.json();
      
      // Success. Laravel should handle email notification here.
      setIsSubmitting(false);
      setView('success');

    } catch (error) {
      console.error("Submission Error:", error);
      alert(`SUBMISSION FAILED: ${error.message}. Please try again.`);
      setIsSubmitting(false);
    }
  };

  const resetApp = () => {
    setView('home');
    setStudentData(null);
    setSelectedViolation('');
    setManualId(''); // Clear manual ID on reset
    setCustomViolationText('');
    setIsCustomViolation(false);
    setViolationDescription(''); // Clear description on reset
  };
  
  const handleViolationSelect = (violationId) => {
    if (violationId === 'custom') {
      setIsCustomViolation(true);
      setSelectedViolation('custom');
      setViolationDescription(''); // Clear regular description when custom is selected
    } else {
      setIsCustomViolation(false);
      setSelectedViolation(violationId);
      setCustomViolationText('');
      // Keep violationDescription so user can still add details
    }
  };
  
  const handleManualLookup = () => {
    if (manualId.trim()) {
      handleScanSuccess(manualId.trim());
    }
  };


  // --- View: Home Screen ---
  if (view === 'home') {
    return (
      <div className="min-h-screen bg-slate-100 flex flex-col items-center justify-center p-4 font-sans">
        <div className="bg-white rounded-3xl shadow-xl w-full max-w-md overflow-hidden border border-slate-200">
          <div className="bg-gradient-to-r from-blue-900 to-slate-800 p-10 text-center relative">
            <h1 className="text-3xl font-bold text-white mb-2">CSU Security</h1>
            <p className="text-blue-200">Mobile Enforcement Unit</p>
          </div>
          <div className="p-8 space-y-6">
            
            {/* 1. Scan Section */}
            <div className="text-center space-y-2 pb-4 border-b border-slate-100">
              <div className="bg-blue-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Scan className="w-10 h-10 text-blue-600" />
              </div>
              <h2 className="xl font-bold text-slate-800">Scan ID Card</h2>
              <p className="text-slate-500 text-sm">Use the device camera for quick lookup.</p>

              <button 
                onClick={() => setView('scanning')}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 px-6 rounded-xl shadow-lg shadow-blue-200 transform transition-all active:scale-95 flex items-center justify-center gap-3 mt-4"
              >
                <Camera className="w-5 h-5" />
                <span>Start Scanning</span>
              </button>
            </div>
            
            {/* 2. Manual Input Section */}
            <div className="space-y-3">
              <h3 className="text-lg font-bold text-slate-700">Manual Lookup</h3>
              <p className="text-slate-500 text-sm">Enter the student ID number:</p>
              
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="e.g., 23-1025"
                  value={manualId}
                  onChange={(e) => setManualId(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleManualLookup()}
                  className="flex-1 px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                />
                <button
                  onClick={handleManualLookup}
                  disabled={!manualId.trim()}
                  className={`px-4 py-3 rounded-lg font-semibold transition-all ${
                    manualId.trim()
                      ? 'bg-orange-500 hover:bg-orange-600 text-white active:scale-95 shadow-md shadow-orange-100'
                      : 'bg-slate-200 text-slate-500 cursor-not-allowed'
                  }`}
                >
                  Lookup
                </button>
              </div>
            </div>

          </div>
          <div className="bg-slate-50 p-4 text-center border-t border-slate-100">
             <p className="text-xs text-slate-400">© 2024 Cagayan State University</p>
          </div>
        </div>
      </div>
    );
  }

  // --- View: Scanning ---
  if (view === 'scanning') {
    return (
      <QRScanner 
        onScanSuccess={handleScanSuccess}
        onScanFailure={() => {}} // Silent fail for frame errors
        onClose={() => setView('home')}
      />
    );
  }

  // --- View: Student Profile Verification (New Step) ---
  if (view === 'profile') {
    return (
      <div className="min-h-screen bg-slate-100 p-4 font-sans flex items-center justify-center">
        <div className="bg-white rounded-2xl shadow-xl w-full max-w-md overflow-hidden border border-slate-200 relative animate-in slide-in-from-right-4 duration-300">
             
             {/* Header with Close */}
             <div className="bg-blue-600 p-6 text-center text-white relative">
                 <button onClick={resetApp} className="absolute top-4 right-4 text-blue-200 hover:text-white bg-white/10 p-1 rounded-full">
                     <XCircle className="w-6 h-6" />
                 </button>
                 <div className="bg-white p-4 rounded-full inline-block mb-3 shadow-lg">
                     <User className="w-12 h-12 text-blue-600" />
                 </div>
                 <h2 className="text-2xl font-bold tracking-tight">{studentData.name}</h2>
                 <p className="text-blue-100 font-mono text-lg">{studentData.id}</p>
             </div>

             <div className="p-6 space-y-6">
                 {/* Details Table */}
                 <div className="space-y-4 text-sm">
                     <div className="flex justify-between border-b border-gray-100 pb-3">
                         <span className="text-slate-500">Program</span>
                         <span className="font-semibold text-slate-800 text-right max-w-[60%]">{studentData.program}</span>
                     </div>
                     <div className="flex justify-between border-b border-gray-100 pb-3">
                         <span className="text-slate-500">Year Level</span>
                         <span className="font-semibold text-slate-800">{studentData.year}</span>
                     </div>
                      <div className="flex justify-between border-b border-gray-100 pb-3">
                         <span className="text-slate-500">Status</span>
                         <span className={`font-bold px-3 py-1 rounded-full text-xs ${studentData.status === 'Regular' ? 'bg-green-100 text-green-700' : studentData.status === 'Error' ? 'bg-red-100 text-red-700' : 'bg-yellow-100 text-yellow-700'}`}>
                             {studentData.status}
                         </span>
                     </div>
                 </div>

                 <div className="space-y-3 pt-2">
                    <button 
                      onClick={() => setView('violation')}
                      disabled={studentData.status === 'Error'}
                      className={`w-full font-bold py-4 px-6 rounded-xl shadow-lg flex items-center justify-center gap-2 transform transition-all active:scale-95 ${
                        studentData.status === 'Error' 
                          ? 'bg-slate-300 text-slate-500 cursor-not-allowed'
                          : 'bg-blue-600 hover:bg-blue-700 text-white'
                      }`}
                    >
                        <span>Issue Violation</span>
                        <ChevronRight className="w-5 h-5" />
                    </button>
                    
                    <button 
                      onClick={() => setView('scanning')}
                      className="w-full bg-white border border-slate-200 text-slate-600 font-semibold py-3 px-6 rounded-xl hover:bg-slate-50 transition-colors"
                    >
                        Wrong ID / Rescan
                    </button>
                 </div>
             </div>
        </div>
      </div>
    );
  }

  // --- View: Violation Selection ---
  if (view === 'violation') {
    return (
      <div className="min-h-screen bg-slate-100 p-4 font-sans flex items-center justify-center">
        <div className="bg-white rounded-2xl shadow-xl w-full max-w-md overflow-hidden border border-slate-200 relative animate-in slide-in-from-right-4 duration-300">
          
          {/* Header */}
          <div className="bg-white border-b border-gray-100 p-4 flex items-center justify-between sticky top-0 z-10">
            <button onClick={() => setView('profile')} className="text-slate-400 hover:text-slate-600 flex items-center gap-1 text-sm font-medium">
              <ArrowLeft className="w-5 h-5" />
              Back
            </button>
            <h2 className="font-bold text-slate-700">Select Violation</h2>
            <div className="w-12"></div> {/* Spacer */}
          </div>

          <div className="p-6 space-y-6">
            
            {/* Compact Student Context */}
            <div className="bg-slate-50 rounded-lg p-3 border border-slate-100 flex items-center gap-3">
              <div className="bg-white p-1.5 rounded-full shadow-sm border border-slate-100">
                <User className="w-5 h-5 text-slate-500" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-bold text-slate-700 text-sm truncate">{studentData.name}</p>
                <p className="text-slate-400 text-xs font-mono">{studentData.id}</p>
              </div>
            </div>

            {/* Violation Selector */}
            <div className="space-y-3">
              {loadingViolations ? (
                <div className="text-center py-8 text-slate-400">Loading violations...</div>
              ) : (
                <div className="space-y-2 max-h-[50vh] overflow-y-auto pr-1">
                  {violations.map((v) => (
                    <button
                      key={v.id}
                      onClick={() => handleViolationSelect(v.id)}
                      className={`w-full text-left p-4 rounded-xl border transition-all flex justify-between items-center ${
                        selectedViolation === v.id && !isCustomViolation
                          ? 'bg-orange-50 border-orange-500 shadow-md ring-1 ring-orange-500'
                          : 'bg-white border-slate-200 hover:border-orange-300 hover:bg-orange-50/50'
                      }`}
                    >
                      <div className="flex-1">
                        <div className={`font-semibold ${selectedViolation === v.id && !isCustomViolation ? 'text-orange-900' : 'text-slate-700'}`}>
                          {v.name}
                        </div>
                        {v.description && (
                          <div className={`text-xs mt-1 ${selectedViolation === v.id && !isCustomViolation ? 'text-orange-700' : 'text-slate-400'}`}>
                            {v.description}
                          </div>
                        )}
                        <div className={`text-xs mt-1 font-medium ${selectedViolation === v.id && !isCustomViolation ? 'text-orange-700' : 'text-slate-500'}`}>
                          1st Offense: {v.first_offense_penalty}
                        </div>
                      </div>
                      {selectedViolation === v.id && !isCustomViolation && <CheckCircle className="w-5 h-5 text-orange-600" />}
                    </button>
                  ))}
                  
                  {/* "Other" / Custom Violation Option */}
                  <button
                    onClick={() => handleViolationSelect('custom')}
                    className={`w-full text-left p-4 rounded-xl border transition-all flex justify-between items-center ${
                      isCustomViolation
                        ? 'bg-orange-50 border-orange-500 shadow-md ring-1 ring-orange-500'
                        : 'bg-white border-slate-200 hover:border-orange-300 hover:bg-orange-50/50'
                    }`}
                  >
                    <div className="flex-1">
                      <div className={`font-semibold ${isCustomViolation ? 'text-orange-900' : 'text-slate-700'}`}>
                        Other / Custom Violation
                      </div>
                      <div className={`text-xs mt-1 ${isCustomViolation ? 'text-orange-700' : 'text-slate-400'}`}>
                        Write your own violation description
                      </div>
                    </div>
                    {isCustomViolation && <CheckCircle className="w-5 h-5 text-orange-600" />}
                  </button>
                  
                  {/* Custom Violation Text Input (shown when "Other" is selected) */}
                  {isCustomViolation && (
                    <div className="mt-3 p-4 bg-orange-50 border border-orange-200 rounded-xl">
                      <label className="block text-sm font-semibold text-orange-900 mb-2">
                        Describe the violation:
                      </label>
                      <textarea
                        value={customViolationText}
                        onChange={(e) => setCustomViolationText(e.target.value)}
                        placeholder="e.g., Inappropriate behavior in library..."
                        className="w-full p-3 border border-orange-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 text-sm text-slate-700 placeholder-slate-400 resize-none"
                        rows={3}
                        autoFocus
                      />
                      {customViolationText.trim() && (
                        <p className="text-xs text-orange-700 mt-2">
                          {customViolationText.length} characters
                        </p>
                      )}
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Description/Remarks Input (shown when any violation is selected) */}
            {(selectedViolation || isCustomViolation) && (
              <div className="space-y-2">
                <label className="block text-sm font-semibold text-slate-700">
                  Description / Remarks <span className="text-red-500">*</span>
                </label>
                <textarea
                  value={violationDescription}
                  onChange={(e) => setViolationDescription(e.target.value)}
                  placeholder="Describe the incident in detail (e.g., location, time, what happened, witnesses, etc.)..."
                  className="w-full p-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 text-sm text-slate-700 placeholder-slate-400 resize-none"
                  rows={4}
                  required
                />
                {violationDescription.trim() && (
                  <p className="text-xs text-slate-500">
                    {violationDescription.length} characters
                  </p>
                )}
                {!violationDescription.trim() && (
                  <p className="text-xs text-red-500">
                    Please provide a description of the violation.
                  </p>
                )}
              </div>
            )}

            {/* Submit Button */}
            <button 
              onClick={handleSubmitTicket}
              disabled={(!selectedViolation && !isCustomViolation) || isSubmitting || (isCustomViolation && !customViolationText.trim()) || !violationDescription.trim()}
              className={`w-full py-4 rounded-xl font-bold text-white shadow-lg flex items-center justify-center gap-2 transition-all ${
                (!selectedViolation && !isCustomViolation) || isSubmitting || (isCustomViolation && !customViolationText.trim()) || !violationDescription.trim()
                  ? 'bg-slate-300 cursor-not-allowed'
                  : 'bg-orange-600 hover:bg-orange-700 active:scale-95'
              }`}
            >
              {isSubmitting ? 'Processing...' : (
                <>
                  <span>Confirm & Submit</span>
                  <ChevronRight className="w-5 h-5" />
                </>
              )}
            </button>

          </div>
        </div>
      </div>
    );
  }

  // --- View: Success Screen ---
  if (view === 'success') {
    return (
      <div className="min-h-screen bg-green-600 flex flex-col items-center justify-center p-8 text-center text-white font-sans animate-in fade-in zoom-in duration-300">
        <div className="bg-white p-4 rounded-full mb-6 shadow-2xl animate-bounce">
          <CheckCircle className="w-16 h-16 text-green-600" />
        </div>
        <h1 className="text-4xl font-bold mb-2">Ticket Issued!</h1>
        <p className="text-green-100 text-lg mb-8 max-w-xs mx-auto">
          Violation recorded for {studentData?.name}. Database updated successfully.
        </p>
        <button 
          onClick={resetApp}
          className="bg-white text-green-700 font-bold py-3 px-8 rounded-full shadow-lg hover:bg-green-50 transition-colors"
        >
          Scan Next Student
        </button>
      </div>
    );
  }

  return null;
}

export default App;