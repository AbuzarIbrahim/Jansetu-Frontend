import { LoginCredentials, AuthResponse, User, ApiResponse } from '@/lib/types';
import { mockUser } from '@/lib/mock-data';

// Simulate API delay
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export async function loginUser(credentials: LoginCredentials): Promise<ApiResponse<AuthResponse>> {
  await delay(800); // Simulate network delay

  // Simple mock authentication
  if (credentials.email === 'supervisor@kochimetro.com' && credentials.password === 'password123') {
    return {
      data: {
        user: mockUser,
        token: 'mock-jwt-token-' + Date.now()
      },
      success: true,
      message: 'Login successful'
    };
  }

  return {
    data: null as any,
    success: false,
    message: 'Invalid email or password'
  };
}

export async function getCurrentUser(): Promise<ApiResponse<User>> {
  await delay(300);

  const token = localStorage.getItem('auth-token');
  if (token) {
    return {
      data: mockUser,
      success: true,
      message: 'User retrieved successfully'
    };
  }

  return {
    data: null as any,
    success: false,
    message: 'No authenticated user found'
  };
}

export async function logoutUser(): Promise<ApiResponse<void>> {
  await delay(300);
  localStorage.removeItem('auth-token');
  
  return {
    data: undefined as any,
    success: true,
    message: 'Logged out successfully'
  };
}