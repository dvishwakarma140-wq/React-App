import {
    createContext,
    useContext,
    useEffect,
    useState
} from "react";

import api, {
    setAccessToken
} from "../api/axiosInstance";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {

    const [user, setUser] = useState(null);

    const [loading, setLoading] = useState(true);

    useEffect(() => {

        const initializeAuth = async () => {

            try {

                const response = await api.post(
                    "/auth/refresh"
                );

                setAccessToken(
                    response.data.accessToken
                );

                setUser({                    
                    email: response.data.email
                });

            } catch {

                setAccessToken(null);
                setUser(null);

            } finally {

                setLoading(false);

            }
        };

        initializeAuth();

        const handleLogout = () => {
            setAccessToken(null);
            setUser(null);
        };

        window.addEventListener(
            "auth:logout",
            handleLogout
        );

        return () => {
            window.removeEventListener(
                "auth:logout",
                handleLogout
            );
        };

    }, []);

    const login = async (email, password) => {

        const response = await api.post(
            "/auth/login",
            {
                email,
                password
            }
        );

        setAccessToken(response.data.accessToken);

        setUser({          
            email: response.data.email
        });

    };

    const register = async (email, password) => {

        return await api.post(
            "/auth/register",
            {                
                email,
                password
            }
        );
    };

    const logout = async () => {

        try {

            await api.post("/auth/logout");

        } finally {

            setAccessToken(null);
            setUser(null);

        }
    };

    return (
        <AuthContext.Provider
            value={{
                user,
                loading,
                login,
                register,
                logout
            }}
        >
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);