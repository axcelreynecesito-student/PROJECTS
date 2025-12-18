/**
 * API Configuration for connecting to Laravel backend
 */

export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://127.0.0.1:8000/api';
export const APP_URL = import.meta.env.VITE_APP_URL || 'http://127.0.0.1:8000';

/**
 * API endpoints
 */
export const API_ENDPOINTS = {
  // Authentication
  login: '/login',
  
  // Students
  getStudent: (studentNumber: string) => `/students/${studentNumber}`,
  getStudents: '/students',
  
  // Violations
  getViolations: '/violations',
  getViolationTypes: '/violation-types', // Updated to match new route
  
  // Tickets
  createTicket: '/tickets',
  getTickets: '/tickets',
  getTicket: (id: string) => `/tickets/${id}`,
  
  // Dashboard
  getDashboardStats: '/dashboard/stats',
  
  // Colleges
  getColleges: '/colleges',

  // Users
  getUsers: '/users',

  // Sanctions
  getSanctions: '/sanctions',
  createSanction: (ticketId: string) => `/tickets/${ticketId}/sanction`,
  
  // Appeals
  getAppeals: '/appeals',
  createAppeal: '/appeals',
  resolveAppeal: (id: string) => `/appeals/${id}/resolve`,
} as const;
