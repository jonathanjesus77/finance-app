const API_BASE = '/api';

// Axios básico com CSRF (necessário para SessionAuthentication em POST/PUT/DELETE)
function getCookie(name) {
  const value = `; ${document.cookie}`;
  const parts = value.split(`; ${name}=`);
  if (parts.length === 2) return parts.pop().split(';').shift();
}

axios.defaults.xsrfCookieName = 'csrftoken';
axios.defaults.xsrfHeaderName = 'X-CSRFToken';

const api = axios.create({ baseURL: API_BASE, withCredentials: true });

api.interceptors.request.use((config) => {
  // Se existir token JWT salvo, usa; senão usa sessão/csrf
  const t = localStorage.getItem('access');
  if (t) config.headers.Authorization = `Bearer ${t}`;
  const csrftoken = getCookie('csrftoken');
  if (csrftoken) config.headers['X-CSRFToken'] = csrftoken;
  return config;
});

function logout() { window.location.href = '/accounts/logout/'; }