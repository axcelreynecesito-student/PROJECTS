/**
 * API Service Layer
 * Handles all communication with Laravel backend
 */

import { API_BASE_URL, API_ENDPOINTS } from '../config/api';

interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  message?: string;
  errors?: Record<string, string[]>;
}

interface StudentData {
  student_number: string;
  full_name: string;
  program: string;
  year_level: string;
  college: string;
  status: string;
}

interface ViolationType {
  id: number;
  name: string;
  description: string;
  first_offense_penalty: string;
  second_offense_penalty: string;
  third_offense_penalty: string;
  created_at: string;
  updated_at: string;
}

interface TicketPayload {
  student_id_number: string;
  location: string;
  remarks: string;
  officer_id?: string;
  violation_type_id?: number;
  custom_violation?: string;
}

class ApiService {
  private baseUrl: string;
  private authToken: string | null = null;

  constructor(baseUrl: string) {
    this.baseUrl = baseUrl;
  }

  /**
   * Set authentication token
   */
  setAuthToken(token: string | null) {
    this.authToken = token;
  }

  /**
   * Get request headers
   */
  private getHeaders(): HeadersInit {
    const headers: HeadersInit = {
      'Content-Type': 'application/json',
      'Accept': 'application/json',
    };

    if (this.authToken) {
      headers['Authorization'] = `Bearer ${this.authToken}`;
    }

    return headers;
  }

  /**
   * Generic fetch wrapper
   */
  private async request<T = any>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<ApiResponse<T>> {
    try {
      const url = `${this.baseUrl}${endpoint}`;
      const response = await fetch(url, {
        ...options,
        headers: {
          ...this.getHeaders(),
          ...options.headers,
        },
      });

      const data = await response.json();

      if (!response.ok) {
        return {
          success: false,
          message: data.message || `HTTP error! status: ${response.status}`,
          errors: data.errors,
        };
      }

      return {
        success: true,
        data: data.data || data,
        message: data.message,
      };
    } catch (error) {
      console.error('API request failed:', error);
      return {
        success: false,
        message: error instanceof Error ? error.message : 'Network error occurred',
      };
    }
  }

  /**
   * Get student by student number
   */
  async getStudent(studentNumber: string): Promise<ApiResponse<StudentData>> {
    return this.request<StudentData>(API_ENDPOINTS.getStudent(studentNumber));
  }

  /**
   * Get all students
   */
  async getStudents(): Promise<ApiResponse<any[]>> {
    return this.request(API_ENDPOINTS.getStudents);
  }

  /**
   * Get all violation types
   */
  async getViolationTypes(): Promise<ApiResponse<ViolationType[]>> {
    return this.request<ViolationType[]>(API_ENDPOINTS.getViolationTypes);
  }

  /**
   * Create a new ticket
   */
  async createTicket(payload: TicketPayload): Promise<ApiResponse<any>> {
    return this.request(API_ENDPOINTS.createTicket, {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  }

  /**
   * Get all tickets
   */
  async getTickets(): Promise<ApiResponse<any[]>> {
    return this.request(API_ENDPOINTS.getTickets);
  }

  /**
   * Get dashboard statistics
   */
  async getDashboardStats(): Promise<ApiResponse<any>> {
    return this.request(API_ENDPOINTS.getDashboardStats);
  }

  /**
   * Get all colleges
   */
  async getColleges(): Promise<ApiResponse<any[]>> {
    return this.request(API_ENDPOINTS.getColleges);
  }

  /**
   * Get all users
   */
  async getUsers(): Promise<ApiResponse<any[]>> {
    return this.request(API_ENDPOINTS.getUsers);
  }

  /**
   * Get all appeals
   */
  async getAppeals(): Promise<ApiResponse<any[]>> {
    return this.request(API_ENDPOINTS.getAppeals);
  }

  /**
   * Get all sanctions
   */
  async getSanctions(): Promise<ApiResponse<any[]>> {
    return this.request(API_ENDPOINTS.getSanctions);
  }

  /**
   * Login
   */
  async login(email: string, password: string): Promise<ApiResponse<{ token: string; user: any }>> {
    const response = await this.request<{ token: string; user: any }>(API_ENDPOINTS.login, {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });

    if (response.success && response.data?.token) {
      this.setAuthToken(response.data.token);
    }

    return response;
  }
}

// No change yet, checking config first
export const apiService = new ApiService(API_BASE_URL);

// Export types
export type { ApiResponse, StudentData, ViolationType, TicketPayload };
