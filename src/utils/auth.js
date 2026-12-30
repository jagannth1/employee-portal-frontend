export function isTokenValid() {
  const token = localStorage.getItem("adminToken");
  if (!token) return false;

  try {
    const parts = token.split(".");
    if (parts.length !== 3) {
      clearAuth();
      return false;
    }

    // Decode Base64URL payload safely
    const base64 = parts[1].replace(/-/g, "+").replace(/_/g, "/");
    const payload = JSON.parse(atob(base64));

    if (!payload.exp || payload.exp * 1000 <= Date.now()) {
      clearAuth();
      return false;
    }

    return payload.role === "ADMIN";
  } catch (error) {
    clearAuth();
    return false;
  }
}

export function clearAuth() {
  localStorage.removeItem("adminToken");
  localStorage.removeItem("adminUser");
}