import React, { useState, useEffect, useRef } from 'react';
import { Camera, XCircle, AlertCircle } from 'lucide-react';

declare global {
  interface Window {
    Html5QrcodeScanner: any;
  }
}

interface QRScannerProps {
  onScanSuccess: (decodedText: string) => void;
  onScanFailure?: (error: string) => void;
  onClose: () => void;
}

/**
 * QR Scanner Component
 * Integrates html5-qrcode library for camera-based QR code scanning
 */
export function QRScanner({ onScanSuccess, onScanFailure, onClose }: QRScannerProps) {
  const scannerRef = useRef<any>(null);
  const [statusMessage, setStatusMessage] = useState("Starting Camera...");
  const [isLibraryLoaded, setIsLibraryLoaded] = useState(false);
  const [cameraError, setCameraError] = useState<string | null>(null);

  /**
   * Manually test camera permissions
   */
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
      const error = err as Error;
      setCameraError(error.name);
      setStatusMessage(`PERMISSION DENIED: ${error.name}. See console.`);
    }
  };

  /**
   * Load html5-qrcode library dynamically
   */
  useEffect(() => {
    const scriptId = 'html5-qrcode-script';
    
    // Check if library is already loaded
    if (window.Html5QrcodeScanner) {
      setIsLibraryLoaded(true);
      return;
    }
    
    // Check if script tag already exists
    if (document.getElementById(scriptId)) {
      const checkInterval = setInterval(() => {
        if (window.Html5QrcodeScanner) {
          setIsLibraryLoaded(true);
          clearInterval(checkInterval);
        }
      }, 100);
      return () => clearInterval(checkInterval);
    }

    // Load script from CDN
    const script = document.createElement('script');
    script.id = scriptId;
    script.src = "https://unpkg.com/html5-qrcode";
    script.async = true;
    script.onload = () => setIsLibraryLoaded(true);
    script.onerror = () => {
      setCameraError('Failed to load scanner library');
      setStatusMessage('Failed to load scanner. Please refresh the page.');
    };
    document.body.appendChild(script);

    return () => {
      // Cleanup script if component unmounts before loading
      const existingScript = document.getElementById(scriptId);
      if (existingScript && !window.Html5QrcodeScanner) {
        existingScript.remove();
      }
    };
  }, []);

  /**
   * Initialize and start QR scanner
   */
  useEffect(() => {
    if (!isLibraryLoaded) return;

    setStatusMessage("Awaiting camera permissions...");

    const config = {
      fps: 10,
      qrbox: { width: 250, height: 250 },
      aspectRatio: 1.0,
      rememberLastUsedCamera: true,
      showTorchButtonIfSupported: true,
    };

    const html5QrcodeScanner = new window.Html5QrcodeScanner(
      "qr-reader-container",
      config,
      /* verbose= */ false
    );

    const startScanner = async () => {
      try {
        await html5QrcodeScanner.render(
          (decodedText: string) => {
            // Success callback
            console.log('QR Code scanned:', decodedText);
            html5QrcodeScanner.clear()
              .then(() => {
                onScanSuccess(decodedText);
              })
              .catch((err: Error) => {
                console.error("Failed to clear scanner on success", err);
                onScanSuccess(decodedText);
              });
          },
          (errorMessage: string) => {
            // Error callback (scanning) - silent for frame errors
            // Only log if it's not a routine scanning error
            if (!errorMessage.includes('No MultiFormat Readers')) {
              console.debug('Scanner frame error:', errorMessage);
            }
          }
        );
        setStatusMessage("Camera active. Point at QR code.");
        setCameraError(null);
      } catch (err) {
        // Critical failure
        console.error("Critical Scanner Start Error:", err);
        const error = err as Error;
        setCameraError(error.message || 'Initialization Failed');
        setStatusMessage("CRITICAL ERROR: Initialization Failed. See details below.");
        
        if (onScanFailure) {
          onScanFailure(error.message || 'Scanner initialization failed');
        }
      }
    };

    startScanner();
    scannerRef.current = html5QrcodeScanner;

    // Cleanup on unmount
    return () => {
      if (scannerRef.current) {
        scannerRef.current.clear().catch(() => {
          console.debug('Scanner already cleared or not initialized');
        });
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
            <span className="font-bold">Scan Student ID</span>
          </div>
          <button 
            onClick={onClose} 
            className="p-2 hover:bg-white/10 rounded-full text-gray-400 hover:text-white transition-colors"
            aria-label="Close scanner"
          >
            <XCircle className="w-6 h-6" />
          </button>
        </div>

        {/* Scanner Container */}
        <div className="p-0 bg-black flex-1 flex flex-col justify-center relative min-h-[300px]">
          
          {/* Loading/Error Overlay */}
          {(cameraError || !isLibraryLoaded || statusMessage.includes("Starting") || statusMessage.includes("Awaiting")) && (
            <div className="absolute inset-0 flex items-center justify-center text-white p-4 text-center z-10 bg-gray-900/90">
              <div className="flex flex-col items-center gap-2">
                {cameraError ? (
                  <AlertCircle className="w-8 h-8 text-red-400" />
                ) : (
                  <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                )}
                <span className={`font-medium ${cameraError ? 'text-red-400' : 'text-white'}`}>
                  {statusMessage}
                </span>
                
                {cameraError && (
                  <div className="mt-3 text-sm border border-red-500/30 bg-red-500/10 p-3 rounded-lg max-w-xs">
                    <p className="font-bold mb-1">Error Details:</p>
                    <p className="text-xs text-left">
                      {cameraError}
                      <br/>
                      <br/>
                      <strong>Action:</strong> Click the camera icon in your browser's address bar and select "Allow" for this site.
                    </p>
                  </div>
                )}
                
                <button
                  onClick={checkCameraPermissions}
                  className="mt-4 text-sm bg-white/20 hover:bg-white/30 px-4 py-2 rounded-full font-semibold transition-colors"
                >
                  Check Permissions Manually
                </button>
              </div>
            </div>
          )}
          
          {/* QR Scanner injection point */}
          <div 
            id="qr-reader-container" 
            className="w-full h-full [&>div]:!shadow-none [&>div]:!border-0"
          />
        </div>
        
        {/* Footer */}
        <div className="bg-gray-50 p-4 border-t border-gray-100 shrink-0">
          <p className="text-xs text-gray-500 text-center mb-3">Align QR code within the frame</p>
          <button
            onClick={onClose}
            className="w-full px-6 py-3 rounded-xl bg-white border-2 border-gray-300 text-gray-700 font-medium hover:bg-gray-100 transition-all duration-200 flex items-center justify-center gap-2"
          >
            <span>Cancel</span>
          </button>
        </div>
      </div>
    </div>
  );
}
