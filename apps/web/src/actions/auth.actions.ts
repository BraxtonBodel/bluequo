'use server'

import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';

export async function loginAction(prevState: any, formData: FormData) {
    const email = formData.get('email');
    const password = formData.get('password');

    if (!email || !password) {
        return { error: 'Por favor completa todos los campos' };
    }

    try {

        const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api'}/auth/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password }),
        });

        if (!response.ok) {
            const errorData = await response.json().catch(() => ({}));
            return { error: errorData.message || 'Credenciales inválidas' };
        }


        const setCookieHeader = response.headers.get('set-cookie');

        if (setCookieHeader) {

            const cookieMatch = setCookieHeader.match(/access_token=([^;]+)/);

            if (cookieMatch && cookieMatch[1]) {
                const tokenValue = cookieMatch[1];


                (await cookies()).set({
                    name: 'access_token',
                    value: tokenValue,
                    httpOnly: true,
                    path: '/',
                    sameSite: 'lax',
                    maxAge: 60 * 60 * 24
                });
            }
        }


    } catch (error) {
        console.error('Error in login Action:', error);
        return { error: 'Hubo un error contactando al servidor.' };
    }


    redirect('/dashboard');
}

export async function logoutAction() {
    (await cookies()).delete('access_token');
    redirect('/login');
}
