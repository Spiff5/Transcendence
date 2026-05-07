export function authFetch(url, options = {}) {
    const token = localStorage.getItem("token");
    if (!token) {
      console.warn("No token → request blocked:", url);
      return Promise.resolve({ ok: false, status: 401, json: async () => ({}), text: async () => "" });
    }
  
    const isFormData = options.body instanceof FormData;
  
    return fetch(url, {
      ...options,
      headers: {
        ...(!isFormData && { "Content-Type": "application/json" }), // ← retiré pour FormData
        ...(options.headers || {}),
        Authorization: `Bearer ${token}`,
      },
    });
  }