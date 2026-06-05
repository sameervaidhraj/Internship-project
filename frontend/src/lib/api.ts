import { Certification, ContactMessage, PortfolioPayload, Project, Testimonial } from '../types';

const API_BASE = (import.meta.env.VITE_API_URL as string | undefined) || 'http://localhost:5000/api';

async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  const response = await fetch(`${API_BASE}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {})
    },
    ...options
  });

  if (!response.ok) {
    throw new Error((await response.json().catch(() => ({})))?.message || 'Request failed');
  }

  return response.json();
}

export const api = {
  getPortfolio: () => request<PortfolioPayload>('/portfolio'),
  getProjects: (query = '') => request<{ projects: Project[]; total: number; page: number; pages: number }>(`/projects${query}`),
  getCertifications: () => request<Certification[]>('/certifications'),
  getTestimonials: () => request<Testimonial[]>('/testimonials'),
  sendContact: (payload: ContactMessage) => request('/contact', { method: 'POST', body: JSON.stringify(payload) }),
  login: (payload: { email: string; password: string }) => request<{ token: string; user: { id: string; name: string; email: string; role: string } }>('/auth/login', { method: 'POST', body: JSON.stringify(payload) }),
  getContacts: (token: string) => request('/contact', { headers: { Authorization: `Bearer ${token}` } }),
  createProject: (token: string, payload: Project) => request('/projects', { method: 'POST', headers: { Authorization: `Bearer ${token}` }, body: JSON.stringify(payload) }),
  updateProject: (token: string, id: string, payload: Project) => request(`/projects/${id}`, { method: 'PUT', headers: { Authorization: `Bearer ${token}` }, body: JSON.stringify(payload) }),
  deleteProject: (token: string, id: string) => request(`/projects/${id}`, { method: 'DELETE', headers: { Authorization: `Bearer ${token}` } }),
  createCertification: (token: string, payload: Certification) => request('/certifications', { method: 'POST', headers: { Authorization: `Bearer ${token}` }, body: JSON.stringify(payload) }),
  deleteCertification: (token: string, id: string) => request(`/certifications/${id}`, { method: 'DELETE', headers: { Authorization: `Bearer ${token}` } }),
  createTestimonial: (token: string, payload: Testimonial) => request('/testimonials', { method: 'POST', headers: { Authorization: `Bearer ${token}` }, body: JSON.stringify(payload) }),
  deleteTestimonial: (token: string, id: string) => request(`/testimonials/${id}`, { method: 'DELETE', headers: { Authorization: `Bearer ${token}` } })
};
