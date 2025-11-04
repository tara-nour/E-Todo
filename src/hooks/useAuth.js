import { useState } from "react";
import { authService } from "../services/auth.service";

export function useAuth() {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(null);
    const [error, setError] = useState(null);

    const register = async (firstName, lastName, email, birthdate,
                        region, password, phoneNumber) =>
    { 
        setLoading(true);
        setError(null);
        
        try {
            const data = await authService.registerUser(
                firstName,
                lastName,
                email,
                birthdate,
                region,
                password,
                phoneNumber,
            );
            setUser(data.user);
            return data;
        } catch (err) {
            setError(err.message);
            throw err;
        } finally {
            setLoading(false);
        }
    };

    const login = async(email, password) => {
        setLoading(true);
        setError(null);

        try {
            const data = await authService.loginUser(
                email,
                password
            );
            setUser(data.user);
            return data;
        } catch (err) {
            setError(err.message);
            throw err;
        } finally {
            setLoading(false);
        }
    };
    return { user, loading, error, register, login };
}
