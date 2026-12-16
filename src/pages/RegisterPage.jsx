import { useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { useAuth } from "../context/useAuth.js";
import { AuthCard } from '../components/auth/AuthCard.jsx';
import { Alert } from '../components/ui/Alert.jsx';
import { Input } from '../components/ui/Input.jsx';
import { Button } from '../components/ui/Button.jsx';
import { PasswordInput } from "../components/ui/PasswordInput.jsx";
import { parseApiError } from '../utils/apiError.js';

export function RegisterPage() {
    const { user, register } = useAuth();
    const navigate = useNavigate();

    const [name, setName] = useState('');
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
        if (!name.trim() || !email.trim() || !password.trim()) {
            setError('Por favor, completá todos los campos.');
            return;
        }
        setSubmitting(true)

        try {
            await register({ name: name.trim(), email: email.trim(), password });
            navigate('/');
        } catch (err) {
            const parsed = parseApiError(err, 'Error al registrar cuenta');
            setError(parsed.message);
            setFieldErrors(parsed.fieldErrors);      
        } finally {
            setSubmitting(false);
        }
    }

    return (
         <AuthCard
            title="Crear cuenta"
            footer={
                <>
                    ¿Ya tenés cuenta?{' '}
                    <Link to="/login" className="text-indigo-600 font-medium hover:underline">
                        Iniciá sesión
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
                    id="name"
                    label="Nombre"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    error={fieldErrors.name}
                />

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
                    minLength={8}
                    onChange={(e) => setPassword(e.target.value)}
                    error={fieldErrors.password}
                />

                <Button type="submit" loading={submitting} className="w-full">
                    {submitting ? 'Creando cuenta...' : 'Crear cuenta'}
                </Button>
            </form>
        </AuthCard>
    );
}