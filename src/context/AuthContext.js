import { createContext, useState, useContext, useEffect } from "react";
import { authService } from "../services/auth.service";

const AuthContext = createContext();

export const AuthProvider = ({children}) => {
    const [user, setUser] = useState(null);
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [loading, setLoading] = useState(true);

    // Vérifier si un utilisateur est déjà connecté au chargement
    useEffect(() => {
        checkUser();
    }, []);

    const checkUser = async () => {
        try {
            const currentUser = await authService.getCurrentUser();
            if (currentUser) {
                setUser(currentUser);
                setIsLoggedIn(true);
                localStorage.setItem('isLoggedIn', 'true');
            }
        } catch (error) {
            console.error("Erreur lors de la vérification de l'utilisateur:", error);
        } finally {
            setLoading(false);
        }
    };

    const login = async (email, password) => {
        try {
            const data = await authService.loginUser(email, password);
            setUser(data.user);
            setIsLoggedIn(true);
            localStorage.setItem('isLoggedIn', 'true');
            return { success: true, user: data.user };
        } catch (error) {
            console.error("Erreur de connexion:", error);
            return { success: false, error: error.message };
        }
    };

    const logout = async () => {
        try {
            await authService.logoutUser();
            setUser(null);
            setIsLoggedIn(false);
            localStorage.removeItem('isLoggedIn');
        } catch (error) {
            console.error("Erreur lors de la déconnexion:", error);
        }
    };

    return (
        <AuthContext.Provider value={{ user, isLoggedIn, loading, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const ctx = useContext(AuthContext);
    if (!ctx) {
        throw new Error('useAuth must be used within AuthProvider');
    }
    return ctx;
};