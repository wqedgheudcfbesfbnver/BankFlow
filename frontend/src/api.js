/* =========================
   BANKFLOW - ETAPA 9
   API REST EXPRESS
========================= */

export const API_URL =
  import.meta.env.VITE_API_URL ??
  "http://localhost:3001";

const TOKEN_KEY = "bankflow_token";

export function getToken() {
  return localStorage.getItem(TOKEN_KEY);
}

export function setToken(token) {
  localStorage.setItem(TOKEN_KEY, token);
}

export function clearToken() {
  localStorage.removeItem(TOKEN_KEY);
}

/* =========================
   FUNCTIE COMUNA REQUEST
========================= */

async function request(path, options = {}) {

  const token = getToken();
  const headers = {
    "Content-Type": "application/json",
    ...options.headers
  };

  if (token) headers.Authorization = `Bearer ${token}`;

  const res = await fetch(`${API_URL}${path}`, {
    ...options,
    headers
  });

  if (!res.ok) {
    const body = await res.json().catch(() => ({}));

    const eroare = new Error(body.error || `Eroare server: ${res.status}`);
    eroare.status = res.status;
    if (res.status === 401) {
      clearToken();
      window.dispatchEvent(new Event("bankflow:unauthorized"));
    }
    throw eroare;
  }

  if (res.status === 204) {
    return null;
  }

  return res.json();
}

export function login(credentials) {
  return request("/auth/login", {
    method: "POST",
    body: JSON.stringify(credentials)
  });
}

export function register(details) {
  return request("/auth/register", {
    method: "POST",
    body: JSON.stringify(details)
  });
}

export function fetchMe() {
  return request("/auth/me");
}

/* =========================
   GET - TOATE CONTURILE
========================= */

export function fetchConturi() {
  return request("/conturi");
}

/* =========================
   GET - UN SINGUR CONT
========================= */

export function fetchCont(id) {
  return request(`/conturi/${encodeURIComponent(id)}`);
}

export function fetchCategorii() {
  return request("/categorii");
}

/* =========================
   POST - ADAUGARE CONT
========================= */

export function createCont(cont) {
  return request("/conturi", {
    method: "POST",
    body: JSON.stringify(cont)
  });
}

/* =========================
   PATCH - MODIFICARE CONT
========================= */

export function updateCont(id, changes) {
  return request(`/conturi/${id}`, {
    method: "PATCH",
    body: JSON.stringify(changes)
  });
}

/* =========================
   DELETE - STERGERE CONT
========================= */

export function deleteCont(id) {
  return request(`/conturi/${id}`, {
    method: "DELETE"
  });
}
