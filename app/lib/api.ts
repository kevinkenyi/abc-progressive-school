// API client for ABC Progressive School

const API_BASE_URL = import.meta.env.VITE_API_URL || 'https://abcprogressiveschool.com/api';
const USE_MOCK = import.meta.env.VITE_USE_MOCK_API !== 'false'; // Use mock by default in development

interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

// Mock API for development (when backend isn't running)
async function mockApiRequest<T = any>(
  endpoint: string,
  options: RequestInit = {}
): Promise<ApiResponse<T>> {
  console.log('Mock API call:', endpoint, options);
  
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 500));
  
  // Mock responses for different endpoints
  if (endpoint === '/contact/submit' || endpoint === '/contact/enquiry') {
    return {
      success: true,
      message: 'Thank you for your submission. This is a demo response.',
    };
  }
  
  return {
    success: true,
    data: {} as T,
  };
}

// Helper function to make API requests
async function apiRequest<T = any>(
  endpoint: string,
  options: RequestInit = {}
): Promise<ApiResponse<T>> {
  // Use mock API in development if backend isn't available
  if (USE_MOCK && import.meta.env.DEV) {
    return mockApiRequest<T>(endpoint, options);
  }
  
  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
    });

    const data = await response.json();

    if (!response.ok) {
      return {
        success: false,
        error: data.error || 'An error occurred',
      };
    }

    return {
      success: true,
      data,
    };
  } catch (error) {
    console.error('API request failed:', error);
    
    // Fallback to mock in development if real API fails
    if (import.meta.env.DEV) {
      console.warn('Falling back to mock API');
      return mockApiRequest<T>(endpoint, options);
    }
    
    return {
      success: false,
      error: 'Network error. Please try again.',
    };
  }
}

// Contact form submission
export async function submitContactForm(data: {
  name: string;
  email: string;
  message: string;
}): Promise<ApiResponse> {
  return apiRequest('/contact/submit', {
    method: 'POST',
    body: JSON.stringify(data),
  });
}

// Admissions enquiry submission
export async function submitAdmissionsEnquiry(data: {
  parentName: string;
  childName: string;
  classLevel: string;
  phone: string;
}): Promise<ApiResponse> {
  return apiRequest('/contact/enquiry', {
    method: 'POST',
    body: JSON.stringify(data),
  });
}

// Get news articles (if using API instead of JSON)
export async function getNewsArticles(): Promise<ApiResponse> {
  return apiRequest('/news');
}

// Get single news article
export async function getNewsArticle(slug: string): Promise<ApiResponse> {
  return apiRequest(`/news/${slug}`);
}

// Authentication
export async function login(username: string, password: string): Promise<ApiResponse> {
  return apiRequest('/auth/login', {
    method: 'POST',
    body: JSON.stringify({ username, password }),
  });
}

// Get current user (requires auth token)
export async function getCurrentUser(token: string): Promise<ApiResponse> {
  return apiRequest('/users/me', {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
}

// Get students (requires auth token)
export async function getStudents(
  token: string,
  filters?: {
    yearGroup?: string;
    formGroup?: string;
    search?: string;
  }
): Promise<ApiResponse> {
  const params = new URLSearchParams();
  if (filters?.yearGroup) params.append('yearGroup', filters.yearGroup);
  if (filters?.formGroup) params.append('formGroup', filters.formGroup);
  if (filters?.search) params.append('search', filters.search);

  const queryString = params.toString();
  const endpoint = `/students${queryString ? `?${queryString}` : ''}`;

  return apiRequest(endpoint, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
}

// Get student details (requires auth token)
export async function getStudent(token: string, studentId: number): Promise<ApiResponse> {
  return apiRequest(`/students/${studentId}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
}

// Get attendance (requires auth token)
export async function getAttendance(
  token: string,
  formGroupId: number,
  date?: string
): Promise<ApiResponse> {
  const params = new URLSearchParams();
  if (date) params.append('date', date);

  const queryString = params.toString();
  const endpoint = `/attendance/form-group/${formGroupId}${queryString ? `?${queryString}` : ''}`;

  return apiRequest(endpoint, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
}

// Mark attendance (requires auth token)
export async function markAttendance(
  token: string,
  data: {
    studentId: number;
    date: string;
    type: string;
    reason?: string;
    comment?: string;
  }
): Promise<ApiResponse> {
  return apiRequest('/attendance/mark', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(data),
  });
}

// Get grades (requires auth token)
export async function getGrades(token: string, studentId: number): Promise<ApiResponse> {
  return apiRequest(`/grades/student/${studentId}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
}

// Get fees (requires auth token)
export async function getFees(token: string, studentId: number): Promise<ApiResponse> {
  return apiRequest(`/fees/student/${studentId}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
}

// Get outstanding fees (requires auth token)
export async function getOutstandingFees(token: string): Promise<ApiResponse> {
  return apiRequest('/fees/outstanding', {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
}

// Send SMS (requires auth token)
export async function sendSMS(
  token: string,
  data: {
    to: string;
    message: string;
  }
): Promise<ApiResponse> {
  return apiRequest('/sms/send', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(data),
  });
}

// Send bulk SMS (requires auth token)
export async function sendBulkSMS(
  token: string,
  data: {
    recipients: string[];
    message: string;
  }
): Promise<ApiResponse> {
  return apiRequest('/sms/send-bulk', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(data),
  });
}

// Send fee reminder SMS (requires auth token)
export async function sendFeeReminders(
  token: string,
  studentIds: number[]
): Promise<ApiResponse> {
  return apiRequest('/sms/fee-reminder', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ studentIds }),
  });
}

// Get report card (requires auth token)
export async function getReportCard(
  token: string,
  studentId: number,
  filters?: {
    academicYear?: string;
    term?: string;
  }
): Promise<ApiResponse> {
  const params = new URLSearchParams();
  if (filters?.academicYear) params.append('academicYear', filters.academicYear);
  if (filters?.term) params.append('term', filters.term);

  const queryString = params.toString();
  const endpoint = `/reports/student/${studentId}${queryString ? `?${queryString}` : ''}`;

  return apiRequest(endpoint, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
}
