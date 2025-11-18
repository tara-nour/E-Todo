const auth_status_evt = "authStatusChanged";

const notifyAuthChange = () => {
    window.dispatchEvent(new Event(auth_status_evt));
};

export const onAuthChange = (callback) => {
  window.addEventListener(auth_status_evt, callback);
  return () => window.removeEventListener(auth_status_evt, callback);
};

export const isLoggedIn = () => {
  const token = localStorage.getItem("token");
  const userId = localStorage.getItem("userId");
  return !!(token && userId);
};

export const getToken = () => {
  return localStorage.getItem("token");
};

export const getUserId = () => {
  return localStorage.getItem("userId");
};

export const setAuthData = (token, userId) => {
  localStorage.setItem("token", token);
  localStorage.setItem("userId", userId);
  notifyAuthChange();
};

export const logout = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("userId");
  notifyAuthChange();
};

export const fetchUserData = async () => {
    const token = localStorage.getItem("token");
    const userId = localStorage.getItem("userId");

    if (!token) {
        console.warn('[!] Tentative de fetchUserData sans token');
        return null;
    }

    try {
        const res = await fetch(`http://localhost:3000/api/users/${userId}`, {
            method: 'GET',
            headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
            }
    });

    const data = await res.json();

    if (data.success) {
        return data.user;
    } else {
        // expiration / invalid
        if (res.status === 401 || res.status === 403) {
            console.warn('[!] Token invalide ou expiré, déconnexion automatique');
            logout();
            return null;
        }

        console.error('[!] Err de chargement des données:', data.message);
        alert('[!] Err de chargement des données: ' + (data.message || 'Erreur inconnue'));
        return null;
    }
    } catch (err) {
        console.error('[!] Err de connexion au serveur:', err);
        alert('[!] Err de connexion au serveur');
        return null;
    }
};

