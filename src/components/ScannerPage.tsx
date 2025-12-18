import React, { useState } from 'react';
import { QrCode, Scan, CheckCircle, ArrowRight, X, Calendar, MapPin, FileText, User, Building2, AlertTriangle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Violation } from '../data/mockData';

interface Student {
  studentNumber: string;
  name: string;
  college: string;
  program: string;
  yearLevel: string;
}

interface ViolationForm {
  violationType: string;
  description: string;
  location: string;
  dateTime: string;
  sanctionType: string;
  additionalNotes: string;
}

interface ScannerPageProps {
  onNavigateToDashboard?: () => void;
  onAddViolation?: (violation: Violation) => void;
}

export function ScannerPage({ onNavigateToDashboard, onAddViolation }: ScannerPageProps) {
  const [step, setStep] = useState<'scan' | 'form' | 'success'>('scan');
  const [isScanning, setIsScanning] = useState(false);
  const [manualId, setManualId] = useState('');
  const [student, setStudent] = useState<Student | null>(null);
  const [violationForm, setViolationForm] = useState<ViolationForm>({
    violationType: '',
    description: '',
    location: '',
    dateTime: new Date().toISOString().slice(0, 16),
    sanctionType: '',
    additionalNotes: ''
  });

  // Mock student database
  const mockStudents: Record<string, Student> = {
    '2021-0001': {
      studentNumber: '2021-0001',
      name: 'Juan Dela Cruz',
      college: 'CCIS',
      program: 'BS Computer Science',
      yearLevel: '3rd Year'
    },
    '2021-0002': {
      studentNumber: '2021-0002',
      name: 'Maria Santos',
      college: 'COE',
      program: 'BS Civil Engineering',
      yearLevel: '2nd Year'
    },
    '2022-0015': {
      studentNumber: '2022-0015',
      name: 'Jose Rizal',
      college: 'CAS',
      program: 'BA Political Science',
      yearLevel: '4th Year'
    }
  };

  const violationTypes = [
    'Dress Code Violation',
    'Late Attendance',
    'Disruptive Behavior',
    'Academic Dishonesty',
    'Improper Conduct',
    'Property Damage',
    'Unauthorized Access',
    'Other'
  ];

  const sanctionTypes = [
    'Verbal Warning',
    'Written Warning',
    'Community Service',
    'Suspension (1-3 days)',
    'Suspension (4-7 days)',
    'Parent Conference Required',
    'Other'
  ];

  const handleScanQR = () => {
    setIsScanning(true);
    // Simulate QR scanning with random student
    setTimeout(() => {
      const studentIds = Object.keys(mockStudents);
      const randomId = studentIds[Math.floor(Math.random() * studentIds.length)];
      const foundStudent = mockStudents[randomId];
      setStudent(foundStudent);
      setIsScanning(false);
      setStep('form');
    }, 2000);
  };

  const handleManualSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const foundStudent = mockStudents[manualId];
    if (foundStudent) {
      setStudent(foundStudent);
      setStep('form');
    } else {
      alert('Student ID not found. Try: 2021-0001, 2021-0002, or 2022-0015');
    }
  };

  const handleFormChange = (field: keyof ViolationForm, value: string) => {
    setViolationForm(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmitViolation = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validation
    if (!violationForm.violationType || !violationForm.description || !violationForm.location) {
      alert('Please fill in all required fields');
      return;
    }

    if (!student) return;

    // Determine category based on violation type
    const getCategory = (type: string): 'minor' | 'major' | 'grave' => {
      const minorViolations = ['Late Attendance', 'Dress Code Violation'];
      const graveViolations = ['Academic Dishonesty', 'Property Damage'];
      if (minorViolations.includes(type)) return 'minor';
      if (graveViolations.includes(type)) return 'grave';
      return 'major';
    };

    // Create violation object matching the Violation interface
    const recordedViolation: Violation = {
      id: `V-${Date.now()}`,
      studentId: student.studentNumber,
      studentName: student.name,
      violationTypeId: `VT-${violationForm.violationType.replace(/\s/g, '-')}`,
      violationType: violationForm.violationType,
      category: getCategory(violationForm.violationType),
      description: violationForm.description,
      location: violationForm.location,
      dateOccurred: violationForm.dateTime,
      reportedBy: 'Admin User',
      status: 'pending',
      createdAt: new Date().toISOString()
    };

    console.log('Violation Recorded:', recordedViolation);

    if (onAddViolation) {
      onAddViolation(recordedViolation);
    }

    setStep('success');
  };

  const handleReset = () => {
    setStep('scan');
    setStudent(null);
    setManualId('');
    setViolationForm({
      violationType: '',
      description: '',
      location: '',
      dateTime: new Date().toISOString().slice(0, 16),
      sanctionType: '',
      additionalNotes: ''
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#F7F7F7] via-white to-[#E8F5F0]">
      <div className="w-full max-w-3xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
        
        {/* STEP 1: SCANNER SCREEN */}
        {step === 'scan' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
          >
            {/* Header */}
            <div className="text-center mb-8 sm:mb-10">
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.5 }}
                className="inline-flex items-center justify-center w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-br from-[#0A3D2E] to-[#0D3B2E] rounded-3xl shadow-xl shadow-[#0A3D2E]/30 mb-4 sm:mb-5"
              >
                <QrCode className="w-8 h-8 sm:w-10 sm:h-10 text-[#F2C94C]" strokeWidth={2} />
              </motion.div>
              <h1 className="text-[#0A3D2E] mb-2 text-xl sm:text-2xl">Student ID Scanner</h1>
              <p className="text-[var(--gray-600)] text-sm sm:text-base max-w-md mx-auto">
                Scan the Student QR ID Number to proceed
              </p>
            </div>

            {/* Scanning Frame */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="bg-white rounded-3xl shadow-lg border border-[var(--gray-200)] overflow-hidden mb-6 sm:mb-8"
            >
              {/* Scanner Area */}
              <div className="relative aspect-square max-w-md mx-auto p-8 sm:p-12">
                <AnimatePresence mode="wait">
                  {!isScanning && (
                    <motion.div
                      key="idle"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="absolute inset-8 sm:inset-12 border-4 border-dashed border-[#73A38D] rounded-3xl flex items-center justify-center"
                    >
                      <div className="text-center">
                        <Scan className="w-16 h-16 sm:w-20 sm:h-20 text-[#73A38D] mx-auto mb-3 opacity-40" strokeWidth={1.5} />
                        <p className="text-[var(--gray-500)] text-sm sm:text-base">Position QR code here</p>
                      </div>
                    </motion.div>
                  )}

                  {isScanning && (
                    <motion.div
                      key="scanning"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="absolute inset-8 sm:inset-12 border-4 border-[#10B981] rounded-3xl flex items-center justify-center bg-[#10B981]/5"
                    >
                      <div className="text-center">
                        <motion.div
                          animate={{
                            scale: [1, 1.1, 1],
                            rotate: [0, 5, -5, 0]
                          }}
                          transition={{
                            duration: 1.5,
                            repeat: Infinity,
                            ease: 'easeInOut'
                          }}
                        >
                          <QrCode className="w-16 h-16 sm:w-20 sm:h-20 text-[#10B981] mx-auto mb-3" strokeWidth={2} />
                        </motion.div>
                        <p className="text-[#10B981] text-sm sm:text-base">Scanning...</p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Corner Markers */}
                <div className="absolute top-8 sm:top-12 left-8 sm:left-12 w-8 h-8 border-t-4 border-l-4 border-[#0A3D2E] rounded-tl-xl opacity-30"></div>
                <div className="absolute top-8 sm:top-12 right-8 sm:right-12 w-8 h-8 border-t-4 border-r-4 border-[#0A3D2E] rounded-tr-xl opacity-30"></div>
                <div className="absolute bottom-8 sm:bottom-12 left-8 sm:left-12 w-8 h-8 border-b-4 border-l-4 border-[#0A3D2E] rounded-bl-xl opacity-30"></div>
                <div className="absolute bottom-8 sm:bottom-12 right-8 sm:right-12 w-8 h-8 border-b-4 border-r-4 border-[#0A3D2E] rounded-br-xl opacity-30"></div>

                {/* Animated Scan Line */}
                {isScanning && (
                  <motion.div
                    className="absolute left-8 sm:left-12 right-8 sm:right-12 h-1 bg-gradient-to-r from-transparent via-[#10B981] to-transparent"
                    animate={{
                      top: ['8%', '92%', '8%']
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      ease: 'linear'
                    }}
                  />
                )}
              </div>

              {/* Scan Button */}
              <div className="px-6 sm:px-8 pb-6 sm:pb-8">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleScanQR}
                  disabled={isScanning}
                  className={`
                    w-full flex items-center justify-center gap-3 px-6 py-3.5 sm:py-4 rounded-2xl
                    bg-gradient-to-br from-[#0A3D2E] to-[#0D3B2E] text-white
                    shadow-lg shadow-[#0A3D2E]/30 transition-all duration-300
                    ${isScanning ? 'opacity-50 cursor-not-allowed' : 'hover:shadow-xl hover:scale-[1.01]'}
                  `}
                >
                  <Scan className="w-5 h-5" strokeWidth={2} />
                  <span className="text-sm sm:text-base">{isScanning ? 'Scanning...' : 'Start QR Scan'}</span>
                </motion.button>
              </div>
            </motion.div>

            {/* Manual Input Section */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="bg-white rounded-3xl shadow-md border border-[var(--gray-200)] p-6 sm:p-8"
            >
              <div className="text-center mb-5">
                <h3 className="text-[#0A3D2E] mb-1 text-base sm:text-lg">Or input Student ID manually</h3>
                <p className="text-xs sm:text-sm text-[var(--gray-500)]">Enter the student ID number below</p>
              </div>

              <form onSubmit={handleManualSubmit} className="space-y-4">
                <div>
                  <input
                    type="text"
                    placeholder="Enter Student ID Number (e.g., 2021-0001)"
                    value={manualId}
                    onChange={(e) => setManualId(e.target.value)}
                    className="w-full px-4 sm:px-5 py-3.5 sm:py-4 bg-[var(--gray-50)] border-2 border-[var(--gray-200)] rounded-2xl text-sm sm:text-base focus:outline-none focus:border-[#73A38D] focus:bg-white transition-all"
                    inputMode="text"
                  />
                </div>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 px-6 py-3.5 sm:py-4 rounded-2xl bg-white border-2 border-[#0A3D2E] text-[#0A3D2E] shadow-sm hover:bg-[#E8F5F0] transition-all duration-300 text-sm sm:text-base"
                >
                  <span>Continue</span>
                  <ArrowRight className="w-4 h-4" strokeWidth={2} />
                </motion.button>
              </form>

              {/* Helper Text */}
              <div className="mt-5 p-4 bg-[#E8F5F0] rounded-xl border border-[#73A38D]/20">
                <p className="text-xs text-[var(--gray-600)] text-center">
                  <span className="text-[#0A3D2E]">Test IDs:</span> 2021-0001, 2021-0002, 2022-0015
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}

        {/* STEP 2: VIOLATION FORM */}
        {step === 'form' && student && (
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.4 }}
          >
            {/* Header with Student Info */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-gradient-to-br from-[#0A3D2E] to-[#0D3B2E] rounded-3xl p-6 sm:p-8 mb-6 shadow-lg"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <CheckCircle className="w-5 h-5 text-[#10B981]" strokeWidth={2} />
                    <span className="text-[#10B981] text-xs sm:text-sm uppercase tracking-wide">Student Verified</span>
                  </div>
                  <h2 className="text-white text-lg sm:text-xl mb-1">{student.name}</h2>
                  <p className="text-[#F2C94C] text-sm">{student.studentNumber}</p>
                </div>
                <button
                  onClick={handleReset}
                  className="w-9 h-9 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center transition-colors"
                >
                  <X className="w-5 h-5 text-white" strokeWidth={2} />
                </button>
              </div>

              <div className="grid grid-cols-2 gap-3 pt-4 border-t border-white/20">
                <div>
                  <p className="text-white/60 text-xs mb-1">College</p>
                  <p className="text-white text-sm">{student.college}</p>
                </div>
                <div>
                  <p className="text-white/60 text-xs mb-1">Program</p>
                  <p className="text-white text-sm">{student.program}</p>
                </div>
              </div>
            </motion.div>

            {/* Violation Form */}
            <form onSubmit={handleSubmitViolation} className="space-y-6">
              
              {/* Violation Information Section */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="bg-white rounded-3xl shadow-md border border-[var(--gray-200)] p-6 sm:p-7"
              >
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-10 h-10 rounded-xl bg-[#EF4444]/10 flex items-center justify-center">
                    <AlertTriangle className="w-5 h-5 text-[#EF4444]" strokeWidth={2} />
                  </div>
                  <div>
                    <h3 className="text-[#0A3D2E] text-base sm:text-lg">Violation Information</h3>
                    <p className="text-xs text-[var(--gray-500)]">Required details about the violation</p>
                  </div>
                </div>

                <div className="space-y-4">
                  {/* Violation Type */}
                  <div>
                    <label className="block text-[#0A3D2E] text-sm mb-2">
                      Violation Type <span className="text-[#EF4444]">*</span>
                    </label>
                    <select
                      value={violationForm.violationType}
                      onChange={(e) => handleFormChange('violationType', e.target.value)}
                      required
                      className="w-full px-4 py-3 bg-[var(--gray-50)] border-2 border-[var(--gray-200)] rounded-xl text-sm focus:outline-none focus:border-[#73A38D] focus:bg-white transition-all"
                    >
                      <option value="">Select violation type...</option>
                      {violationTypes.map(type => (
                        <option key={type} value={type}>{type}</option>
                      ))}
                    </select>
                  </div>

                  {/* Description */}
                  <div>
                    <label className="block text-[#0A3D2E] text-sm mb-2">
                      Description <span className="text-[#EF4444]">*</span>
                    </label>
                    <textarea
                      value={violationForm.description}
                      onChange={(e) => handleFormChange('description', e.target.value)}
                      required
                      rows={4}
                      placeholder="Provide detailed description of the violation..."
                      className="w-full px-4 py-3 bg-[var(--gray-50)] border-2 border-[var(--gray-200)] rounded-xl text-sm focus:outline-none focus:border-[#73A38D] focus:bg-white transition-all resize-none"
                    />
                  </div>
                </div>
              </motion.div>

              {/* Incident Details Section */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="bg-white rounded-3xl shadow-md border border-[var(--gray-200)] p-6 sm:p-7"
              >
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-10 h-10 rounded-xl bg-[#F2C94C]/20 flex items-center justify-center">
                    <MapPin className="w-5 h-5 text-[#0A3D2E]" strokeWidth={2} />
                  </div>
                  <div>
                    <h3 className="text-[#0A3D2E] text-base sm:text-lg">Incident Details</h3>
                    <p className="text-xs text-[var(--gray-500)]">Where and when did it occur</p>
                  </div>
                </div>

                <div className="space-y-4">
                  {/* Location */}
                  <div>
                    <label className="block text-[#0A3D2E] text-sm mb-2">
                      Location <span className="text-[#EF4444]">*</span>
                    </label>
                    <input
                      type="text"
                      value={violationForm.location}
                      onChange={(e) => handleFormChange('location', e.target.value)}
                      required
                      placeholder="e.g., CCIS Building - Room 304"
                      className="w-full px-4 py-3 bg-[var(--gray-50)] border-2 border-[var(--gray-200)] rounded-xl text-sm focus:outline-none focus:border-[#73A38D] focus:bg-white transition-all"
                    />
                  </div>

                  {/* Date & Time */}
                  <div>
                    <label className="block text-[#0A3D2E] text-sm mb-2">
                      Date & Time
                    </label>
                    <input
                      type="datetime-local"
                      value={violationForm.dateTime}
                      onChange={(e) => handleFormChange('dateTime', e.target.value)}
                      className="w-full px-4 py-3 bg-[var(--gray-50)] border-2 border-[var(--gray-200)] rounded-xl text-sm focus:outline-none focus:border-[#73A38D] focus:bg-white transition-all"
                    />
                  </div>
                </div>
              </motion.div>

              {/* Sanction Section */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="bg-white rounded-3xl shadow-md border border-[var(--gray-200)] p-6 sm:p-7"
              >
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-10 h-10 rounded-xl bg-[#73A38D]/20 flex items-center justify-center">
                    <FileText className="w-5 h-5 text-[#0A3D2E]" strokeWidth={2} />
                  </div>
                  <div>
                    <h3 className="text-[#0A3D2E] text-base sm:text-lg">Sanction & Notes</h3>
                    <p className="text-xs text-[var(--gray-500)]">Optional additional information</p>
                  </div>
                </div>

                <div className="space-y-4">
                  {/* Sanction Type */}
                  <div>
                    <label className="block text-[#0A3D2E] text-sm mb-2">
                      Sanction Type
                    </label>
                    <select
                      value={violationForm.sanctionType}
                      onChange={(e) => handleFormChange('sanctionType', e.target.value)}
                      className="w-full px-4 py-3 bg-[var(--gray-50)] border-2 border-[var(--gray-200)] rounded-xl text-sm focus:outline-none focus:border-[#73A38D] focus:bg-white transition-all"
                    >
                      <option value="">Select sanction (optional)...</option>
                      {sanctionTypes.map(type => (
                        <option key={type} value={type}>{type}</option>
                      ))}
                    </select>
                  </div>

                  {/* Additional Notes */}
                  <div>
                    <label className="block text-[#0A3D2E] text-sm mb-2">
                      Additional Notes
                    </label>
                    <textarea
                      value={violationForm.additionalNotes}
                      onChange={(e) => handleFormChange('additionalNotes', e.target.value)}
                      rows={3}
                      placeholder="Any additional comments or observations..."
                      className="w-full px-4 py-3 bg-[var(--gray-50)] border-2 border-[var(--gray-200)] rounded-xl text-sm focus:outline-none focus:border-[#73A38D] focus:bg-white transition-all resize-none"
                    />
                  </div>
                </div>
              </motion.div>

              {/* Submit Buttons */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="flex flex-col sm:flex-row gap-3"
              >
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  className="flex-1 px-6 py-4 rounded-2xl bg-gradient-to-br from-[#0A3D2E] to-[#0D3B2E] text-white shadow-lg shadow-[#0A3D2E]/30 hover:shadow-xl transition-all duration-300 text-sm sm:text-base"
                >
                  Record Violation
                </motion.button>
                
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="button"
                  onClick={handleReset}
                  className="sm:w-32 px-6 py-4 rounded-2xl bg-white border-2 border-[var(--gray-300)] text-[var(--gray-700)] shadow-sm hover:bg-[var(--gray-50)] transition-all duration-300 text-sm sm:text-base"
                >
                  Cancel
                </motion.button>
              </motion.div>
            </form>
          </motion.div>
        )}

        {/* STEP 3: SUCCESS SCREEN */}
        {step === 'success' && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.5 }}
            className="text-center py-12"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', damping: 15, delay: 0.2 }}
              className="inline-flex items-center justify-center w-24 h-24 sm:w-28 sm:h-28 bg-gradient-to-br from-[#10B981] to-[#059669] rounded-full shadow-2xl shadow-[#10B981]/40 mb-6"
            >
              <CheckCircle className="w-12 h-12 sm:w-14 sm:h-14 text-white" strokeWidth={2} />
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-[#0A3D2E] mb-3 text-xl sm:text-2xl"
            >
              Violation Recorded Successfully!
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-[var(--gray-600)] mb-8 text-sm sm:text-base max-w-md mx-auto"
            >
              The violation has been added to the system and is now visible in the Dashboard.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="bg-white rounded-3xl shadow-md border border-[var(--gray-200)] p-6 sm:p-8 mb-8 max-w-md mx-auto"
            >
              <div className="space-y-3">
                <div className="flex justify-between py-2 border-b border-[var(--gray-200)]">
                  <span className="text-[var(--gray-600)] text-sm">Student</span>
                  <span className="text-[#0A3D2E] text-sm">{student?.name}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-[var(--gray-200)]">
                  <span className="text-[var(--gray-600)] text-sm">Violation</span>
                  <span className="text-[#0A3D2E] text-sm">{violationForm.violationType}</span>
                </div>
                <div className="flex justify-between py-2">
                  <span className="text-[var(--gray-600)] text-sm">Location</span>
                  <span className="text-[#0A3D2E] text-sm">{violationForm.location}</span>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="flex flex-col gap-3 justify-center"
            >
              {/* Primary Button - Go to Dashboard */}
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={onNavigateToDashboard}
                className="px-8 py-3.5 rounded-2xl bg-gradient-to-br from-[#0A3D2E] to-[#0D3B2E] text-white shadow-lg shadow-[#0A3D2E]/30 hover:shadow-xl transition-all duration-300 text-sm sm:text-base"
              >
                Go to Dashboard
              </motion.button>

              {/* Design Annotation for Real-time Update */}
              <p className="text-[10px] sm:text-xs text-[var(--gray-400)] italic text-center mb-1">
                Dashboard updates the violation list in real time without refreshing the page.
              </p>
              
              {/* Secondary Button - Record Another Violation */}
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleReset}
                className="px-8 py-3.5 rounded-2xl bg-white border-2 border-[#0A3D2E] text-[#0A3D2E] shadow-sm hover:bg-[#E8F5F0] transition-all duration-300 text-sm sm:text-base"
              >
                Record Another Violation
              </motion.button>
            </motion.div>
          </motion.div>
        )}
      </div>
    </div>
  );
}