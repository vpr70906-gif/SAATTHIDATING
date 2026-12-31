// SAATTHIDATING - Frontend API Service Layer (src/services/api.js)
// Connects React components to the Node.js / Express REST API backend.

const API_BASE_URL =
  (typeof import.meta !== 'undefined' && import.meta.env?.VITE_API_URL) ||
  (typeof process !== 'undefined' && process.env?.REACT_APP_API_URL) ||
  'http://localhost:5000/api';

const TOKEN_KEY = 'saatthidating_auth_token';

// ---------------------------------------------------------------------------
// Auth Token Helpers
// ---------------------------------------------------------------------------
export const getToken = () => {
  try {
    return localStorage.getItem(TOKEN_KEY);
  } catch {
    return null;
  }
};

export const setToken = (token) => {
  try {
    if (token) localStorage.setItem(TOKEN_KEY, token);
    else localStorage.removeItem(TOKEN_KEY);
  } catch {
    // Ignore storage errors (e.g., private browsing quota)
  }
};

export const clearToken = () => setToken(null);

// ---------------------------------------------------------------------------
// Core Request Wrapper
// ---------------------------------------------------------------------------
export class ApiError extends Error {
  constructor(message, status, data = null) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.data = data;
  }
}

function buildUrl(endpoint, params) {
  const path = endpoint.startsWith('/') ? endpoint : `/${endpoint}`;
  const url = new URL(`${API_BASE_URL}${path}`);
  if (params && typeof params === 'object') {
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== '') {
        url.searchParams.append(key, String(value));
      }
    });
  }
  return url.toString();
}

export async function request(endpoint, options = {}) {
  const {
    method = 'GET',
    body,
    params,
    headers = {},
    auth = true,
  } = options;

  const isFormData = typeof FormData !== 'undefined' && body instanceof FormData;
  const finalHeaders = { ...headers };

  if (!isFormData && body !== undefined && !finalHeaders['Content-Type']) {
    finalHeaders['Content-Type'] = 'application/json';
  }

  if (auth) {
    const token = getToken();
    if (token && !finalHeaders.Authorization) {
      finalHeaders.Authorization = `Bearer ${token}`;
    }
  }

  const response = await fetch(buildUrl(endpoint, params), {
    method,
    headers: finalHeaders,
    body: body === undefined ? undefined : isFormData ? body : JSON.stringify(body),
  });

  const contentType = response.headers.get('content-type') || '';
  const data = contentType.includes('application/json')
    ? await response.json().catch(() => null)
    : await response.text().catch(() => null);

  if (!response.ok) {
    if (response.status === 401) {
      clearToken();
    }
    const message =
      (data && (data.message || data.error)) ||
      `Request failed with status ${response.status}`;
    throw new ApiError(message, response.status, data);
  }

  return data;
}

// ---------------------------------------------------------------------------
// Auth API
// ---------------------------------------------------------------------------
export const authApi = {
  sendOtp: (contact) =>
    request('/auth/send-otp', { method: 'POST', body: { contact }, auth: false }),

  verifyOtp: async (contact, otp) => {
    const res = await request('/auth/verify-otp', {
      method: 'POST',
      body: { contact, otp },
      auth: false,
    });
    if (res?.token) setToken(res.token);
    return res;
  },

  register: async (payload) => {
    const res = await request('/auth/register', {
      method: 'POST',
      body: payload,
      auth: false,
    });
    if (res?.token) setToken(res.token);
    return res;
  },

  login: async (credentials) => {
    const res = await request('/auth/login', {
      method: 'POST',
      body: credentials,
      auth: false,
    });
    if (res?.token) setToken(res.token);
    return res;
  },

  me: () => request('/auth/me'),

  logout: () => {
    clearToken();
    return Promise.resolve({ ok: true });
  },
};

// ---------------------------------------------------------------------------
// Profile API
// ---------------------------------------------------------------------------
export const profileApi = {
  getMe: () => request('/profiles/me'),

  updateMe: (profileData) =>
    request('/profiles/me', { method: 'PUT', body: profileData }),

  getById: (userId) => request(`/profiles/${userId}`),

  updatePreferences: (preferences) =>
    request('/profiles/me/preferences', { method: 'PATCH', body: preferences }),

  uploadPhoto: (file) => {
    const formData = new FormData();
    formData.append('photo', file);
    return request('/profiles/me/photos', { method: 'POST', body: formData });
  },

  deletePhoto: (photoId) =>
    request(`/profiles/me/photos/${photoId}`, { method: 'DELETE' }),
};

// ---------------------------------------------------------------------------
// Discover & Swipe API
// ---------------------------------------------------------------------------
export const discoverApi = {
  getProfiles: (filters = {}) =>
    request('/discover', { params: filters }),

  swipe: (targetUserId, action) =>
    request('/swipes', {
      method: 'POST',
      body: { targetUserId, action },
    }),

  like: (targetUserId) => discoverApi.swipe(targetUserId, 'like'),
  pass: (targetUserId) => discoverApi.swipe(targetUserId, 'pass'),
};

// ---------------------------------------------------------------------------
// Matches API
// ---------------------------------------------------------------------------
export const matchesApi = {
  getMatches: () => request('/matches'),

  getMatchById: (matchId) => request(`/matches/${matchId}`),

  unmatch: (matchId) =>
    request(`/matches/${matchId}`, { method: 'DELETE' }),
};

// ---------------------------------------------------------------------------
// Messages API (REST companion to Socket.io real-time chat)
// ---------------------------------------------------------------------------
export const messagesApi = {
  getMessages: (matchId, params = {}) =>
    request(`/messages/${matchId}`, { params }),

  sendMessage: (matchId, text) =>
    request(`/messages/${matchId}`, {
      method: 'POST',
      body: { text },
    }),

  markAsRead: (matchId) =>
    request(`/messages/${matchId}/read`, { method: 'PATCH' }),
};

// ---------------------------------------------------------------------------
// Safety / Report & Block API
// ---------------------------------------------------------------------------
export const safetyApi = {
  reportUser: (targetUserId, reason, details = '') =>
    request('/reports', {
      method: 'POST',
      body: { targetUserId, reason, details },
    }),

  blockUser: (targetUserId) =>
    request(`/users/${targetUserId}/block`, { method: 'POST' }),
};

// ---------------------------------------------------------------------------
// Default Export
// ---------------------------------------------------------------------------
const api = {
  baseUrl: API_BASE_URL,
  getToken,
  setToken,
  clearToken,
  request,
  auth: authApi,
  profiles: profileApi,
  discover: discoverApi,
  matches: matchesApi,
  messages: messagesApi,
  safety: safetyApi,
};

export default api;
