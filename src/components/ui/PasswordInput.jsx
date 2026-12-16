import { useState } from 'react';
import { Input } from './Input.jsx';

export function PasswordInput({ className = '', ...props }) {
    const [visible, setVisible] = useState(false);

    return (
        <Input
            {...props}
            type={visible ? 'text' : 'password'}
            className={`pr-10 ${className}`}
            rightSlot={
                <button
                    type="button"
                    onClick={() => setVisible((prev) => !prev)}
                    aria-label={visible ? 'Ocultar contraseña' : 'Mostrar contraseña'}
                    aria-pressed={visible}
                    className="absolute inset-y-0 right-0 flex items-center px-3 text-slate-400 hover:text-slate-600
                    focus:outline-none"
                >
                    {visible ? (
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M3 3l18 18M10.58 10.58a2 2 0 102.83 2.83M9.88
                            5.09A9.95 9.95 0 0112 4.5c4.48 0 8.27 2.94 9.54 7.5a10.05 10.05 0 01-2.04 3.59M6.23 6.23A9.97 9.97 0
                            002.46 12c1.27 4.56 5.06 7.5 9.54 7.5 1.61 0 3.14-.38 4.49-1.06" />
                        </svg>
                    ) : (
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M2.46 12C3.73 7.44 7.52 4.5 12 4.5s8.27 2.94
                            9.54 7.5c-1.27 4.56-5.06 7.5-9.54 7.5S3.73 16.56 2.46 12z" />
                            <circle cx="12" cy="12" r="3" />
                        </svg>
                    )}
                </button>
            }
        />
    );
}