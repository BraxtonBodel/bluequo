'use client';

import { useActionState, useEffect } from 'react';
import { importUserAction } from '@/actions/users.actions';
import { DownloadCloud, Loader2, CheckCircle2 } from 'lucide-react';

export default function UserImport() {
    const [state, formAction, isPending] = useActionState(importUserAction, null);

    return (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Importar Usuario de ReqRes</h3>
            <p className="text-sm text-gray-500 mb-6">
                Introduce un ID (del 1 al 12) para buscar al usuario en un API externo y guardarlo en la base de datos local.
            </p>

            <form action={formAction} className="flex flex-col sm:flex-row gap-3">
                <input
                    name="userId"
                    type="number"
                    min="1"
                    required
                    placeholder="ID del usuario (ej. 2)"
                    className="flex-1 rounded-lg border border-gray-300 px-4 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 text-black"
                />
                <button
                    type="submit"
                    disabled={isPending}
                    className="flex items-center justify-center rounded-lg bg-blue-600 px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:bg-blue-400"
                >
                    {isPending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <DownloadCloud className="mr-2 h-4 w-4" />}
                    Importar Localmente
                </button>
            </form>

            {state?.error && (
                <div className="mt-4 rounded-md bg-red-50 p-3 text-sm text-red-600">
                    {state.error}
                </div>
            )}

            {state?.success && state.user && (
                <div className="mt-4 rounded-md bg-green-50 p-4 border border-green-100">
                    <div className="flex items-start">
                        <CheckCircle2 className="h-5 w-5 text-green-500 mt-0.5" />
                        <div className="ml-3">
                            <h4 className="text-sm font-medium text-green-800">Sincronización Exitosa</h4>
                            <div className="mt-2 flex items-center gap-3">
                                {state.user.avatar && (

                                    <img src={state.user.avatar} alt="Avatar" className="h-10 w-10 rounded-full" />
                                )}
                                <div>
                                    <p className="text-sm text-green-700 font-medium">
                                        {state.user.firstName} {state.user.lastName}
                                    </p>
                                    <p className="text-xs text-green-600">{state.user.email}</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
