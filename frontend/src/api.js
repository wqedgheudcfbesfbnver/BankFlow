/* =========================
   BANKFLOW - ETAPA 9
   API REST EXPRESS
========================= */

export const API_URL =
  import.meta.env.VITE_API_URL ??
  "http://localhost:3001";

/* =========================
   FUNCTIE COMUNA REQUEST
========================= */

async function request(path, options = {}) {

  const res = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...options.headers
    }
  });

  if (!res.ok) {
    const body = await res.json().catch(() => ({}));

    throw new Error(
      body.error || `Eroare server: ${res.status}`
    );
  }

  if (res.status === 204) {
    return null;
  }

  return res.json();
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
