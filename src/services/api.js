// Centralized backend config.
// Real phone (same Wi-Fi as PC): http://<your-PC-LAN-IP>:8000  |  Android emulator: http://10.0.2.2:8000
export const BASE_URL = "http://192.168.31.89:8000";
// export const BASE_URL = 'https://quickhelpserver.onrender.com';

let _token = null;
let _location = null; // { state, city }
export const setToken = (t) => { _token = t; };
export const setApiLocation = (l) => { _location = l; };

async function request(path, { method = 'GET', body } = {}) {
  let url = BASE_URL + path;
  // Every GET automatically carries the selected state & city.
  if (method === 'GET' && _location) {
    const q = new URLSearchParams({ state: _location.state, city: _location.city }).toString();
    url += (url.includes('?') ? '&' : '?') + q;
  }
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 12000);
  try {
    const res = await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json', ...(_token ? { Authorization: `Bearer ${_token}` } : {}) },
      body: body ? JSON.stringify(body) : undefined,
      signal: controller.signal,
    });
    let data = null;
    try { data = await res.json(); } catch (_) {}
    if (!res.ok) {
      let msg = `Request failed (${res.status})`;
      const d = data?.detail;
      if (typeof d === 'string') msg = d;
      else if (Array.isArray(d)) msg = d.map((x) => `${x.loc?.[x.loc.length - 1]}: ${x.msg}`).join('\n');
      const err = new Error(msg);
      err.status = res.status;
      throw err;
    }
    return data;
  } catch (e) {
    if (e.name === 'AbortError') throw new Error('Server took too long to respond.');
    if (e.message === 'Network request failed') throw new Error('Cannot reach server. Check BASE_URL and that the backend is running.');
    throw e;
  } finally {
    clearTimeout(timer);
  }
}

export const getCategories = () => request('/categories');
export const getHelpers = ({ categoryId, search } = {}) => {
  const q = new URLSearchParams();
  if (categoryId) q.append('category_id', categoryId);
  if (search) q.append('search', search);
  const qs = q.toString();
  return request(`/helpers${qs ? `?${qs}` : ''}`);
};
export const sendRegisterOtp = (email) => request('/auth/send-otp', { method: 'POST', body: { email } });
export const registerHelper = (data) => request('/auth/register', { method: 'POST', body: data });
export const loginHelper = (mobile_number, password) => request('/auth/login', { method: 'POST', body: { mobile_number, password } });
export const forgotPassword = (email) => request('/auth/forgot-password', { method: 'POST', body: { email } });
export const resetPassword = (email, otp, new_password) => request('/auth/reset-password', { method: 'POST', body: { email, otp, new_password } });
export const getMe = () => request('/helpers/me');
export const updateMe = (data) => request('/helpers/me', { method: 'PUT', body: data });
