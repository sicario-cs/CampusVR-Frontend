import axios from 'axios';

// All calls to the backend live here. In development Vite forwards /api to the
// backend, and in Docker nginx does the same, so a relative base URL always works.
const api = axios.create({ baseURL: '/api' });

// After logging in, the token is sent with every request
export function setAuthToken(token) {
  if (token) api.defaults.headers.common.Authorization = `Bearer ${token}`;
  else delete api.defaults.headers.common.Authorization;
}

// Both return { token, user: { name, email, role } }
export async function loginUser(email, password) {
  const { data } = await api.post('/auth/login', { email, password });
  return data;
}

export async function registerUser(name, email, password) {
  const { data } = await api.post('/auth/register', { name, email, password });
  return data;
}

export async function fetchPois(floorId) {
  const { data } = await api.get('/pois', { params: { floor: floorId } });
  return data;
}

// Creates the POI, or updates it when it already has an _id (admin only)
export async function savePoi({ _id, floor, name, description, category, position }) {
  const body = { floor, name, description, category, position };
  const { data } = _id ? await api.put(`/pois/${_id}`, body) : await api.post('/pois', body);
  return data;
}

export async function deletePoi(id) {
  await api.delete(`/pois/${id}`);
}
