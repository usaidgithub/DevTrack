
import {
    createContext,
    useContext,
    useEffect,
    useState,
    type ReactNode,
} from "react";

import {
    loginUser,
    registerUser,
    getCurrentUser,
    logoutUser,
} from "../services/authService";

import {
    getCsrfToken,
    clearCsrfToken,
} from "../services/csrfService";

import type {
    LoginRequest,
    RegisterRequest,
    CurrentUser,
} from "../types/auth";

interface AuthContextType {
    user: CurrentUser | null;
    isAuthenticated: boolean;
    isLoading: boolean;
    login: (credentials: LoginRequest) => Promise<void>;
    register: (userData: RegisterRequest) => Promise<string>;
    logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(
    undefined
);

interface AuthProviderProps {
    children: ReactNode;
}

export function AuthProvider({ children }: AuthProviderProps) {
    const [user, setUser] = useState<CurrentUser | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    const isAuthenticated = Boolean(user);

    // Initialize authentication when the application starts
    useEffect(() => {
        const initializeAuth = async () => {
            try {
                // Obtain a CSRF token for this browser session
                await getCsrfToken();

                // Check whether an authentication cookie exists
                const currentUser = await getCurrentUser();

                setUser(currentUser);
            } catch {
                setUser(null);
                clearCsrfToken();
            } finally {
                setIsLoading(false);
            }
        };

        initializeAuth();
    }, []);

    const login = async (credentials: LoginRequest) => {
        await loginUser(credentials);

        // Obtain a fresh token after authentication
        await getCsrfToken();

        const currentUser = await getCurrentUser();

        setUser(currentUser);
    };

    const register = async (userData: RegisterRequest) => {
        const response = await registerUser(userData);

        return response.message;
    };

    const logout = async () => {
        await logoutUser();

        setUser(null);
    };

    return (
        <AuthContext.Provider
            value={{
                user,
                isAuthenticated,
                isLoading,
                login,
                register,
                logout,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const context = useContext(AuthContext);

    if (!context) {
        throw new Error(
            "useAuth must be used inside an AuthProvider"
        );
    }

    return context;
}
