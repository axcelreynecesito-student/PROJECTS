import React, { useState, useEffect, useRef } from 'react';
import { Camera, XCircle, Scan, User, CheckCircle, ChevronRight, ArrowLeft, AlertCircle } from 'lucide-react';

// --- API CONNECTION CONFIGURATION (FOR LARAVEL BACKEND) ---
// Using 127.0.0.1 for maximum stability across OS/browser settings
const LARAVEL_API_URL = 'http://127.0.0.1:8000/api'; 
// -----------------------------------------------------------

// --- QR Scanner Component (Internal) ---
const QRScanner = ({ onScanSuccess, onScanFailure, onClose }) => {
  const scannerRef = useRef(null);
  const [statusMessage, setStatusMessage] = useState("Starting Camera...");
  const [isLibraryLoaded, setIsLibraryLoaded] = useState(false); 
  const [cameraError, setCameraError] = useState(null); // Dedicated error state

  // Function to manually test camera permissions
  const checkCameraPermissions = async () => {
    try {
      setStatusMessage("Checking permissions...");
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      // If successful, stop the stream immediately
      stream.getTracks().forEach(track => track.stop());
      setStatusMessage("Permissions OK. Please close and reopen scanner.");
      setCameraError(null);
      alert("Camera permission granted! Please close this scanner and click 'Start Scanning' again.");
    } catch (err) {
      console.error("Manual Permission Check Failed:", err);
      setCameraError(err.name);
      setStatusMessage(`PERMISSION DENIED: ${err.name}. See console.`);
    }
  };

  // 1. Dynamic Library Loader (CDN Method)
  useEffect(() => {
    const scriptId = 'html5-qrcode-script';
    
    if (window.Html5QrcodeScanner) {
      setIsLibraryLoaded(true);
      return;
    }
    
    if (document.getElementById(scriptId)) {
      const checkInterval = setInterval(() => {
        if (window.Html5QrcodeScanner) {
          setIsLibraryLoaded(true);
          clearInterval(checkInterval);
        }
      }, 100);
      return () => clearInterval(checkInterval);
    }

    const script = document.createElement('script');
    script.id = scriptId;
    script.src = "https://unpkg.com/html5-qrcode";
    script.async = true;
    script.onload = () => setIsLibraryLoaded(true);
    document.body.appendChild(script);
  }, []);


  // 2. Initialize Scanner
  useEffect(() => {
    if (!isLibraryLoaded) return; 

    setStatusMessage("Awaiting camera permissions...");

    const config = {
      fps: 10,
      qrbox: { width: 250, height: 250 },
      aspectRatio: 1.0
    };

    const html5QrcodeScanner = new window.Html5QrcodeScanner(
      "reader", 
      config, 
      /* verbose= */ false
    );
    
    const startScanner = async () => {
        try {
            await html5QrcodeScanner.render(
                (decodedText) => {
                    // Success callback
                    html5QrcodeScanner.clear().then(() => {
                        onScanSuccess(decodedText);
                    }).catch(err => console.error("Failed to clear scanner on success", err));
                }, 
                (errorMessage) => { 
                    // Error callback (scanning)
                }
            );
            setStatusMessage("Camera active. Point at QR code.");

        } catch (err) {
            // CRITICAL FAILURE
            console.error("Critical Scanner Start Error:", err);
            setCameraError(err.message || 'Initialization Failed');
            setStatusMessage("CRITICAL ERROR: Initialization Failed. See details below.");
        }
    };

    // We start the scanner only if the library is loaded
    startScanner();
    scannerRef.current = html5QrcodeScanner;
    
    // Cleanup on unmount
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
             
             {/* Fallback Message for Black Screen */}
             {(cameraError || !isLibraryLoaded || statusMessage.includes("Starting") || statusMessage.includes("Awaiting")) && (
               <div className="absolute inset-0 flex items-center justify-center text-white p-4 text-center z-10 bg-gray-900/90">
                 <div className="flex flex-col items-center gap-2">
                    {cameraError ? <AlertCircle className="w-8 h-8 text-red-400" /> : <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin"></div>}
                    <span className={`font-medium ${cameraError ? 'text-red-400' : 'text-white'}`}>{statusMessage}</span>
                    
                    {cameraError && (
                      <div className="mt-3 text-sm border border-red-500/30 bg-red-500/10 p-2 rounded-lg max-w-xs">
                          <p className="font-bold mb-1">Error Details:</p>
                          <p className="text-xs text-left">
                            {cameraError.toString()}
                            <br/>
                            **Action:** Click the camera icon in your URL bar and select "Allow" for this site.
                          </p>
                      </div>
                    )}
                     <button
                        onClick={checkCameraPermissions}
                        className="mt-4 text-sm bg-white/20 hover:bg-white/30 px-3 py-1 rounded-full font-semibold transition-colors"
                     >
                        Check Permissions Manually
                     </button>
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
  const [selectedViolation, setSelectedViolation] = useState(null); // Changed to null for object
  const [customViolation, setCustomViolation] = useState(''); // For custom violation input
  const [location, setLocation] = useState(''); // Location where violation occurred
  const [description, setDescription] = useState(''); // Description/remarks
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [manualId, setManualId] = useState(''); // State for manual input
  const [violations, setViolations] = useState([]); // Violations from API
  const [loadingViolations, setLoadingViolations] = useState(false);

  // Fetch violations from API on mount
  useEffect(() => {
    const fetchViolations = async () => {
      setLoadingViolations(true);
      try {
        const response = await fetch(`${LARAVEL_API_URL}/violations`);
        if (response.ok) {
          const { data } = await response.json();
          setViolations(data || []);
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
      // Endpoint: GET http://127.0.0.1:8000/api/students/{id_number}
      const response = await fetch(`${LARAVEL_API_URL}/students/${decodedText}`);
      
      if (!response.ok) {
        throw new Error('Student ID not recognized by server.');
      }

      const { data } = await response.json();
      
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
      // Fallback for not found or connection error
      setStudentData({ 
        id: decodedText, 
        name: 'ID Not Found / System Error', 
        program: 'Check Network Connection', 
        year: 'N/A', 
        status: 'Error'
      });
      setView('profile'); // Show the error profile
    }
  };

  const handleSubmitTicket = async () => {
    if ((!selectedViolation && !customViolation) || !location || !description || !studentData) {
      alert('Please select a violation or enter a custom one, specify location, and provide a description.');
      return;
    }
    
    setIsSubmitting(true);

    // --- API Call: Submit Violation ---
    try {
      const payload = {
        student_id_number: studentData.id,
        location: location.trim(),
        remarks: description.trim(),
        officer_id: 'SCANNER-001', // Default scanner ID
      };

      // Add violation type ID if predefined violation selected
      if (selectedViolation && selectedViolation.id) {
        payload.violation_type_id = selectedViolation.id;
      }

      // Add custom violation text if provided
      if (customViolation.trim()) {
        payload.custom_violation = customViolation.trim();
      }

      const response = await fetch(`${LARAVEL_API_URL}/tickets`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload)
      });

      const responseData = await response.json();

      if (!response.ok) {
        throw new Error(responseData.message || 'Failed to submit ticket.');
      }
      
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
    setSelectedViolation(null);
    setCustomViolation('');
    setLocation('');
    setDescription('');
    setManualId(''); // Clear manual ID on reset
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
        <div className="bg-white rounded-2xl shadow-xl w-full max-w-md overflow-hidden border border-slate-200 relative animate-in slide-in-from-right-4 duration-300 max-h-[95vh] flex flex-col">
          
          {/* Header */}
          <div className="bg-white border-b border-gray-100 p-4 flex items-center justify-between sticky top-0 z-10 shrink-0">
            <button onClick={() => setView('profile')} className="text-slate-400 hover:text-slate-600 flex items-center gap-1 text-sm font-medium">
              <ArrowLeft className="w-5 h-5" />
              Back
            </button>
            <h2 className="font-bold text-slate-700">Report Violation</h2>
            <div className="w-12"></div> {/* Spacer */}
          </div>

          <div className="p-6 space-y-5 overflow-y-auto flex-1">
            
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

            {/* Location Input */}
            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-700 flex items-center gap-1">
                Location <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                placeholder="e.g., Main Gate, Cafeteria, Library"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition-all text-sm"
              />
            </div>

            {/* Violation Type Selector */}
            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-700">Violation Type</label>
              {loadingViolations ? (
                <div className="text-center py-4 text-slate-500">Loading violations...</div>
              ) : (
                <div className="space-y-2 max-h-[250px] overflow-y-auto pr-1 border border-slate-200 rounded-lg p-2">
                  {violations.map((v) => (
                    <button
                      key={v.id}
                      onClick={() => {
                        setSelectedViolation(v);
                        setCustomViolation(''); // Clear custom when selecting predefined
                      }}
                      className={`w-full text-left p-3 rounded-lg border transition-all ${
                        selectedViolation?.id === v.id
                          ? 'bg-orange-50 border-orange-500 shadow-sm ring-1 ring-orange-500'
                          : 'bg-white border-slate-200 hover:border-orange-300 hover:bg-orange-50/30'
                      }`}
                    >
                      <div className={`font-semibold text-sm ${selectedViolation?.id === v.id ? 'text-orange-900' : 'text-slate-700'}`}>
                        {v.name}
                      </div>
                      <div className={`text-xs mt-0.5 ${selectedViolation?.id === v.id ? 'text-orange-700' : 'text-slate-500'}`}>
                        1st: {v.first_offense_penalty}
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Custom Violation Input */}
            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-700">Or Enter Custom Violation</label>
              <input
                type="text"
                placeholder="Type custom violation here..."
                value={customViolation}
                onChange={(e) => {
                  setCustomViolation(e.target.value);
                  if (e.target.value.trim()) setSelectedViolation(null); // Clear selection when typing custom
                }}
                className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition-all text-sm"
              />
            </div>

            {/* Description/Remarks */}
            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-700 flex items-center gap-1">
                Description <span className="text-red-500">*</span>
              </label>
              <textarea
                placeholder="Describe what happened in detail..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows={3}
                maxLength={1000}
                className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition-all text-sm resize-none"
              />
              <p className="text-xs text-slate-400 text-right">{description.length}/1000</p>
            </div>

            {/* Submit Button */}
            <button 
              onClick={handleSubmitTicket}
              disabled={(!selectedViolation && !customViolation.trim()) || !location.trim() || !description.trim() || isSubmitting}
              className={`w-full py-4 rounded-xl font-bold text-white shadow-lg flex items-center justify-center gap-2 transition-all ${
                (!selectedViolation && !customViolation.trim()) || !location.trim() || !description.trim() || isSubmitting
                  ? 'bg-slate-300 cursor-not-allowed'
                  : 'bg-orange-600 hover:bg-orange-700 active:scale-95'
              }`}
            >
              {isSubmitting ? 'Submitting...' : (
                <>
                  <span>Submit Violation Report</span>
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