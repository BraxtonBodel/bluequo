'use client';

import { useActionState, useRef } from 'react';
import { createPostAction, deletePostAction } from '@/actions/posts.actions';
import { Trash2, PenBox, Loader2 } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import { es } from 'date-fns/locale';

interface PostListProps {
    posts: any[];
}

export default function PostList({ posts }: PostListProps) {
    const [state, formAction, isPending] = useActionState(createPostAction, null);
    const formRef = useRef<HTMLFormElement>(null);

    if (state?.success) {
        formRef.current?.reset();
    }

    return (
        <div className="mt-8 space-y-6">
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Crear nuevo Post</h3>
                <form ref={formRef} action={formAction} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="sm:col-span-2 text-black">
                            <input
                                name="title"
                                type="text"
                                required
                                placeholder="Título del post"
                                className="w-full rounded-lg border border-gray-300 px-4 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                            />
                        </div>
                        <div className="sm:col-span-2 text-black">
                            <textarea
                                name="content"
                                required
                                rows={3}
                                placeholder="¿Qué estás pensando?"
                                className="w-full rounded-lg border border-gray-300 px-4 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                            />
                        </div>
                        <div className="sm:col-span-2 flex items-center gap-3">
                            <input
                                name="authorUserId"
                                type="number"
                                min="1"
                                required
                                placeholder="ID del Autor (Ej: 2)"
                                className="w-48 rounded-lg border border-gray-300 px-4 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 text-black"
                            />
                            <span className="text-xs text-gray-500">Debe existir en la base de datos (Importalo arriba primero)</span>
                        </div>
                    </div>

                    {state?.error && (
                        <p className="text-sm text-red-600 font-medium">{state.error}</p>
                    )}

                    <div className="flex justify-end pt-2">
                        <button
                            type="submit"
                            disabled={isPending}
                            className="flex justify-center items-center rounded-lg bg-gray-900 px-6 py-2 text-sm font-medium text-white transition hover:bg-gray-800 focus:outline-none disabled:bg-gray-400"
                        >
                            {isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                            Publicar
                        </button>
                    </div>
                </form>
            </div>

            <div className="space-y-4">
                {posts.length === 0 ? (
                    <div className="text-center py-10 bg-gray-50 rounded-lg border border-dashed border-gray-300">
                        <p className="text-sm text-gray-500">No hay posts todavía. ¡Sé el primero en escribir algo!</p>
                    </div>
                ) : (
                    posts.map((post) => (
                        <div key={post.id} className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 group hover:border-blue-100 transition-colors">
                            <div className="flex-1">
                                <h4 className="font-semibold text-gray-900 text-lg">{post.title}</h4>
                                <p className="text-gray-600 mt-1">{post.content}</p>
                                <div className="flex items-center gap-2 mt-3 text-xs text-gray-500">
                                    <span className="font-medium bg-blue-50 text-blue-700 px-2 py-1 rounded">
                                        @{post.author.firstName}
                                    </span>
                                    <span>•</span>
                                    <span>{formatDistanceToNow(new Date(post.createdAt), { addSuffix: true, locale: es })}</span>
                                </div>
                            </div>

                            <div className="flex gap-2">
                                <button
                                    onClick={() => deletePostAction(post.id)}
                                    className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                                    title="Eliminar Post"
                                >
                                    <Trash2 className="h-5 w-5" />
                                </button>
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
}
