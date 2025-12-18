/**
 * Shared TypeScript Types for CSU Violation System
 * These types ensure type safety across the application
 */

// ============================================================================
// API Response Types
// ============================================================================

export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  message?: string;
  errors?: Record<string, string[]>;
}

export interface PaginatedResponse<T> {
  data: T[];
  current_page: number;
  last_page: number;
  per_page: number;
  total: number;
}

// ============================================================================
// Student Types
// ============================================================================

export interface Student {
  id: number;
  student_number: string;
  full_name: string;
  first_name: string;
  middle_name?: string;
  last_name: string;
  college: string;
  college_id: number;
  program: string;
  year_level: string;
  status: 'active' | 'inactive' | 'graduated' | 'suspended';
  email?: string;
  contact_number?: string;
  address?: string;
  created_at: string;
  updated_at: string;
}

export interface StudentData {
  student_number: string;
  full_name: string;
  program: string;
  year_level: string;
  college: string;
  status: string;
}

// ============================================================================
// Violation Types
// ============================================================================

export interface ViolationType {
  id: number;
  name: string;
  description: string;
  first_offense_penalty: string;
  second_offense_penalty: string;
  third_offense_penalty: string;
  created_at: string;
  updated_at: string;
}

export interface Violation {
  id: string;
  studentId: string;
  studentName: string;
  violationTypeId: string;
  violationType: string;
  category: 'minor' | 'major' | 'grave';
  description: string;
  location: string;
  dateOccurred: string;
  reportedBy: string;
  status: 'pending' | 'resolved' | 'appealed' | 'dismissed';
  createdAt: string;
  ticketId?: string;
}

// ============================================================================
// Ticket Types
// ============================================================================

export interface Ticket {
  id: number;
  ticket_number: string;
  student_id: number;
  student_number: string;
  student_name: string;
  violation_type_id: number;
  violation_type: string;
  location: string;
  date_occurred: string;
  remarks: string;
  officer_id: string;
  status: 'pending' | 'resolved' | 'appealed' | 'dismissed';
  created_at: string;
  updated_at: string;
}

export interface TicketPayload {
  student_id_number: string;
  location: string;
  remarks: string;
  officer_id?: string;
  violation_type_id?: number;
  custom_violation?: string;
}

export interface CreateTicketRequest {
  student_id_number: string;
  violation_type_id: number;
  location: string;
  remarks: string;
  officer_id?: string;
  date_occurred?: string;
}

// ============================================================================
// Sanction Types
// ============================================================================

export interface Sanction {
  id: number;
  ticket_id: number;
  sanction_type: string;
  description: string;
  imposed_by: number;
  imposed_at: string;
  status: 'pending' | 'served' | 'waived';
  created_at: string;
  updated_at: string;
}

export interface CreateSanctionRequest {
  ticket_id: number;
  sanction_type: string;
  description: string;
}

// ============================================================================
// Appeal Types
// ============================================================================

export interface Appeal {
  id: number;
  ticket_id: number;
  student_id: number;
  reason: string;
  status: 'pending' | 'approved' | 'denied';
  reviewed_by?: number;
  reviewed_at?: string;
  resolution?: string;
  created_at: string;
  updated_at: string;
}

export interface CreateAppealRequest {
  ticket_id: number;
  reason: string;
}

// ============================================================================
// College Types
// ============================================================================

export interface College {
  id: number;
  college_name: string;
  college_code: string;
  dean_name?: string;
  contact_number?: string;
  email?: string;
  created_at: string;
  updated_at: string;
}

// ============================================================================
// User Types
// ============================================================================

export interface User {
  id: number;
  name: string;
  email: string;
  role: 'admin' | 'osas' | 'officer' | 'dean';
  college_id?: number;
  status: 'active' | 'inactive';
  created_at: string;
  updated_at: string;
}

export interface AuthUser extends User {
  token: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoginResponse {
  token: string;
  user: User;
}

// ============================================================================
// Dashboard Types
// ============================================================================

export interface DashboardStats {
  total_violations: number;
  pending_tickets: number;
  resolved_tickets: number;
  total_students: number;
  violations_by_category: {
    minor: number;
    major: number;
    grave: number;
  };
  recent_violations: Violation[];
  violations_by_month: Array<{
    month: string;
    count: number;
  }>;
  top_violation_types: Array<{
    type: string;
    count: number;
  }>;
}

// ============================================================================
// Form Types
// ============================================================================

export interface ViolationForm {
  violationTypeId: number | string;
  description: string;
  location: string;
  dateTime: string;
  additionalNotes: string;
}

export interface StudentSearchForm {
  query: string;
  college_id?: number;
  year_level?: string;
  status?: string;
}

export interface TicketFilterForm {
  status?: string;
  violation_type_id?: number;
  date_from?: string;
  date_to?: string;
  student_number?: string;
}

// ============================================================================
// Scanner Types
// ============================================================================

export interface QRScannerProps {
  onScanSuccess: (decodedText: string) => void;
  onScanFailure?: (error: string) => void;
  onClose: () => void;
}

export interface ScannerState {
  isScanning: boolean;
  statusMessage: string;
  error: string | null;
}

// ============================================================================
// Component Props Types
// ============================================================================

export interface ScannerPageProps {
  onNavigateToDashboard?: () => void;
  onAddViolation?: (violation: Violation) => void;
}

export interface ToastProps {
  id: string;
  message: string;
  type: 'success' | 'error' | 'warning' | 'info';
  onClose: (id: string) => void;
}

// ============================================================================
// Utility Types
// ============================================================================

export type ViolationStatus = 'pending' | 'resolved' | 'appealed' | 'dismissed';
export type ViolationCategory = 'minor' | 'major' | 'grave';
export type UserRole = 'admin' | 'osas' | 'officer' | 'dean';
export type SanctionStatus = 'pending' | 'served' | 'waived';
export type AppealStatus = 'pending' | 'approved' | 'denied';

export interface SelectOption {
  value: string | number;
  label: string;
}

export interface TableColumn<T> {
  key: keyof T;
  label: string;
  sortable?: boolean;
  render?: (value: any, row: T) => React.ReactNode;
}

// ============================================================================
// Error Types
// ============================================================================

export interface ValidationError {
  field: string;
  message: string;
}

export interface ApiError {
  message: string;
  errors?: Record<string, string[]>;
  status?: number;
}

// ============================================================================
// Export all types
// ============================================================================

export type {
  // Re-export everything for convenience
};
