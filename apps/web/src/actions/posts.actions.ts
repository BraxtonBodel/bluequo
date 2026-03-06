'use server'

import { cookies } from 'next/headers';
import { revalidatePath } from 'next/cache';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api';

async function getAuthHeaders() {
    const cookieStore = await cookies();
    const token = cookieStore.get('access_token')?.value;
    return {
        'Content-Type': 'application/json',
        'Cookie': `access_token=${token}`
    };
}

export async function getPosts() {
    try {
        const response = await fetch(`${API_URL}/posts`, {
            method: 'GET',
            headers: await getAuthHeaders(),
            cache: 'no-store'
        });

        if (!response.ok) return [];
        return await response.json();
    } catch {
        return [];
    }
}

export async function createPostAction(prevState: any, formData: FormData) {
    const title = formData.get('title') as string;
    const content = formData.get('content') as string;
    const authorUserId = Number(formData.get('authorUserId'));

    if (!title || !content || !authorUserId) {
        return { error: 'Todos los campos y el autor son requeridos' };
    }

    try {
        const response = await fetch(`${API_URL}/posts`, {
            method: 'POST',
            headers: await getAuthHeaders(),
            body: JSON.stringify({ title, content, authorUserId }),
        });

        if (!response.ok) {
            const data = await response.json();
            return { error: Array.isArray(data.message) ? data.message[0] : 'Error al crear el post' };
        }

        revalidatePath('/dashboard');
        return { success: true };
    } catch {
        return { error: 'Fallo al conectar con la API' };
    }
}

export async function deletePostAction(id: number) {
    try {
        const response = await fetch(`${API_URL}/posts/${id}`, {
            method: 'DELETE',
            headers: await getAuthHeaders(),
        });

        if (response.ok) {
            revalidatePath('/dashboard');
            return { success: true };
        }
        return { error: 'No se pudo eliminar el post' };
    } catch {
        return { error: 'Error del servidor' };
    }
}
