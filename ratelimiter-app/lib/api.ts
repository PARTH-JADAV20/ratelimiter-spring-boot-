const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080';

async function apiRequest(endpoint: string, options: RequestInit = {}) {
  const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;

  const headers = {
    'Content-Type': 'application/json',
    ...(token ? { 'Authorization': `Bearer ${token}` } : {}),
    ...options.headers,
  };

  const response = await fetch(`${API_URL}${endpoint}`, {
    ...options,
    headers,
  });

  if (response.status === 401) {
    if (typeof window !== 'undefined') {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/auth/login';
    }
  }

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.error || errorData.message || 'Something went wrong');
  }

  if (response.status === 204) return null;
  return response.json();
}

export const api = {
  auth: {
    login: (data: any) => apiRequest('/auth/login', { method: 'POST', body: JSON.stringify(data) }),
    register: (data: any) => apiRequest('/auth/register', { method: 'POST', body: JSON.stringify(data) }),
    regenerateKey: () => apiRequest('/auth/regenerate-key', { method: 'PUT' }),
  },
  rules: {
    getAll: () => apiRequest('/api/v1/rules'),
    create: (data: any) => apiRequest('/api/v1/rules', { method: 'POST', body: JSON.stringify(data) }),
    toggle: (id: number) => apiRequest(`/api/v1/rules/${id}/toggle`, { method: 'PUT' }),
    delete: (id: number) => apiRequest(`/api/v1/rules/${id}`, { method: 'DELETE' }),
  },
  analytics: {
    getSummary: () => apiRequest('/api/v1/analytics/summary'),
    getLogs: () => apiRequest('/api/v1/analytics/logs'),
  }
};
