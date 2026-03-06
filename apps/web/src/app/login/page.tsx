'use client';

import { useActionState } from 'react';
import { loginAction } from '@/actions/auth.actions';
import { LogIn, Loader2 } from 'lucide-react';

const initialState = {
    error: null as string | null,
};

export default function LoginPage() {

    const [state, formAction, isPending] = useActionState(loginAction, initialState);

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
            <div className="sm:mx-auto sm:w-full sm:max-w-md">
                <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
                    Inicia sesión en tu cuenta
                </h2>
                <p className="mt-2 text-center text-sm text-gray-600">
                    Usa tu correo externo de ReqRes para acceder.
                </p>
            </div>

            <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
                <div className="bg-white py-8 px-4 shadow sm:rounded-lg sm:px-10">
                    {/* Fíjate aquí: el form action ya no llama a preventDefault, pasa la acción directo */}
                    <form className="space-y-6" action={formAction}>
                        <div>
                            <label className="block text-sm font-medium text-gray-700"> Correo electrónico </label>
                            <div className="mt-1">
                                <input
                                    id="email"
                                    name="email"
                                    type="email"
                                    required
                                    defaultValue="eve.holt@reqres.in"
                                    className="appearance-none block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm text-black"
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700"> Contraseña </label>
                            <div className="mt-1">
                                <input
                                    id="password"
                                    name="password"
                                    type="password"
                                    required
                                    defaultValue="cityslicka"
                                    className="appearance-none block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm text-black"
                                />
                            </div>
                        </div>

                        {/* Este bloque renderiza el error envíado desde el Server Action (Credenciales inválidas, etc) */}
                        {state?.error && (
                            <div className="p-3 rounded bg-red-50 text-red-600 text-sm font-medium">
                                {state.error}
                            </div>
                        )}

                        <div>
                            <button
                                type="submit"
                                disabled={isPending}
                                className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed items-center gap-2"
                            >
                                {isPending ? <Loader2 className="animate-spin h-5 w-5" /> : <LogIn className="h-5 w-5" />}
                                {isPending ? 'Validando...' : 'Iniciar Sesión'}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
}
