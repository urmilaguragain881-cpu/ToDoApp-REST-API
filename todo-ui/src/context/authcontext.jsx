import { createContext, useState } from "react";
import { useNavigate } from "react-router-dom";

export const AuthContext = createContext();

const getUserFromToken = (token) => {
    if (!token) return null;

    try {
        const payload = token.split('.')[1]
            .replace(/-/g, '+')
            .replace(/_/g, '/');

        const paddedPayload = payload.padEnd(
            Math.ceil(payload.length / 4) * 4, '='
        );

        const bytes = Uint8Array.from(
            atob(paddedPayload),
            character => character.charCodeAt(0)
        );

        const decodedUser = JSON.parse(
            new TextDecoder().decode(bytes)
        );

        // Check token expiration
        if (decodedUser.exp && decodedUser.exp * 1000 < Date.now()) {
            localStorage.removeItem('token');
            return null;
        }

        return decodedUser;

    } catch (error) {
        localStorage.removeItem('token');
        return null;
    }
};

export const AuthProvider = ({ children }) => {
    const [token, setToken] = useState(localStorage.getItem('token'));
    const navigate = useNavigate();
    const user = getUserFromToken(token);

    const login = (newToken) => {
        localStorage.setItem('token', newToken);
        setToken(newToken);
        navigate('/dashboard');
    };

    const logout = () => {
        localStorage.removeItem('token');
        setToken(null);
        navigate('/login');
    };

    return (
        <AuthContext.Provider value={{ token, user, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
};
