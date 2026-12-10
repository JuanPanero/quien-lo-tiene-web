import {  useState, useEffect } from 'react';
import { loginRequest, registerRequest, meRequest } from '../services/auth.service.js';
import { AuthContext } from './useAuth.js';

export function AuthProvider ({ children }) {
    const [user, setUser ] = useState(null);
    const [loading, setLoading] = useState(() => Boolean(localStorage.getItem('token')));

    useEffect(() => {
        const token = localStorage.getItem('token');
        if(!token) return;
        async function loadUser() {
            try {
                const userData = await meRequest(); 
                setUser(userData)
            } catch {
                localStorage.removeItem('token');
                setUser(null)
            } finally {
                setLoading(false);
            }
        }
        loadUser();
    }, []);

    async function login({ email, password }){
        const data = await loginRequest({ email, password });
        localStorage.setItem('token', data.token);
        setUser(data.user);
        return;
    }

    async function register({ name, email, password }){
        await registerRequest({ name ,email, password });
        await login({email, password})
        return;
    }

    function logout() {
        localStorage.removeItem('token');
        setUser(null)
    }

    return (
        <AuthContext.Provider value={{ user, loading, login, register, logout }}>
          {children}
        </AuthContext.Provider>
      );
}

