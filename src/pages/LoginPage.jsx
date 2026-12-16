import { useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { useAuth } from "../context/useAuth.js";
import { AuthCard } from '../components/auth/AuthCard.jsx';
import { Alert } from '../components/ui/Alert.jsx';
import { Input } from '../components/ui/Input.jsx';
import { Button } from '../components/ui/Button.jsx';
import { PasswordInput } from "../components/ui/PasswordInput.jsx";
import { parseApiError } from '../utils/apiError.js';

export function LoginPage() {
    const { user, login } = useAuth();
    const navigate = useNavigate();

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [submitting, setSubmitting] = useState(false);
    const [fieldErrors, setFieldErrors] = useState({});

    if(user) {
        return <Navigate to="/" replace/>
    }

    async function handleSubmit(e) {
        e.preventDefault();
        setError('');
        setFieldErrors({});
        if (!email.trim() || !password.trim()) {
            setError('Por favor, completa todos los campos.');
            return;
        }
        setSubmitting(true)

        try {
            await login({ email: email.trim(), password });
            navigate('/');
        } catch (err) {
            const parsed = parseApiError(err, 'Error al iniciar sesión');
            setError(parsed.message);
            setFieldErrors(parsed.fieldErrors);        
        } finally {
            setSubmitting(false);
        }
    }

    return (
        <AuthCard
            title="Iniciar sesión"
            footer={
                <>
                    ¿No tenés cuenta?{' '}
                    <Link to="/register" className="text-indigo-600 font-medium hover:underline">
                        Registrate
                    </Link>
                </>
            }
        >
            {error && (
                <Alert variant="error" className="mb-4">
                    {error}
                </Alert>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
                <Input
                    id="email"
                    label="Email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    error={fieldErrors.email}
                />

                <PasswordInput
                    id="password"
                    label="Contraseña"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    error={fieldErrors.password}
                />

                <Button type="submit" loading={submitting} className="w-full">
                    {submitting ? 'Ingresando...' : 'Ingresar'}
                </Button>
            </form>
        </AuthCard>
    );
}