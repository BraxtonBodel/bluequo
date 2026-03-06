import { logoutAction } from '@/actions/auth.actions';
import { getPosts } from '@/actions/posts.actions';
import { LogOut } from 'lucide-react';
import UserImport from '@/components/UserImport';
import PostList from '@/components/PostList';

export default async function DashboardPage() {
    const posts = await getPosts();

    return (
        <div className="min-h-screen bg-gray-50 pb-20">
            <nav className="bg-white border-b border-gray-200 sticky top-0 z-10">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between h-16">
                        <div className="flex items-center">
                            <h1 className="text-xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                                Bluequo Dashboard
                            </h1>
                        </div>
                        <div className="flex items-center">
                            <form action={logoutAction}>
                                <button
                                    type="submit"
                                    className="inline-flex items-center px-4 py-2 text-sm font-medium rounded-md text-gray-500 bg-white hover:text-red-600 hover:bg-red-50 transition-colors"
                                >
                                    <LogOut className="h-4 w-4 mr-2" />
                                    Salir
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </nav>

            <main className="max-w-4xl mx-auto py-10 px-4 sm:px-6 lg:px-8 space-y-8">
                <header>
                    <h2 className="text-2xl font-bold text-gray-900">Panel de Control</h2>
                    <p className="mt-1 text-sm text-gray-500">
                        Gestiona los usuarios importados de ReqRes y administra las publicaciones de la plataforma.
                    </p>
                </header>

                <section>
                    <UserImport />
                </section>

                <section>
                    <div className="flex items-center justify-between pb-4 border-b border-gray-200">
                        <h3 className="text-lg font-bold text-gray-900">Feed de Publicaciones</h3>
                        <span className="bg-blue-100 text-blue-800 text-xs font-semibold px-2.5 py-0.5 rounded-full">
                            {posts.length} Totales
                        </span>
                    </div>
                    <PostList posts={posts} />
                </section>
            </main>
        </div>
    );
}
