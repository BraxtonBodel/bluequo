'use server'

import { cookies } from 'next/headers';
import { revalidatePath } from 'next/cache';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api';

export async function importUserAction(prevState: any, formData: FormData) {
    const userId = formData.get('userId');

    if (!userId) {
        return { error: 'Se requiere un ID de usuario' };
    }

    try {
        const cookieStore = await cookies();
        const token = cookieStore.get('access_token')?.value;

        const response = await fetch(`${API_URL}/users/import/${userId}`, {
            method: 'POST',
            headers: {
                'Cookie': `access_token=${token}`
            }
        });

        if (!response.ok) {
            return { error: 'Error importando el usuario' };
        }

        const data = await response.json();
        revalidatePath('/dashboard');
        return { success: true, user: data };

    } catch (error) {
        return { error: 'Fallo en la conexión con la API' };
    }
}
