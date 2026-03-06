import { describe, it, expect, vi, beforeEach } from 'vitest';
import { importUserAction } from './users.actions';


vi.mock('next/headers', () => ({
    cookies: vi.fn(() => ({
        get: vi.fn().mockReturnValue({ value: 'fake-token' })
    }))
}));


vi.mock('next/cache', () => ({
    revalidatePath: vi.fn()
}));


global.fetch = vi.fn();

describe('users.actions', () => {
    beforeEach(() => {
        vi.clearAllMocks();
    });

    it('Debe devolver error si no se pasa el userId', async () => {
        const formData = new FormData();


        const result = await importUserAction(null, formData);

        expect(result).toEqual({ error: 'Se requiere un ID de usuario' });
        expect(global.fetch).not.toHaveBeenCalled();
    });

    it('Debe realizar el fetch y devolver éxito si NestJS responde OK', async () => {
        const formData = new FormData();
        formData.append('userId', '2');

        const mockResponseData = { id: 2, email: 'janet.weaver@reqres.in' };
        (global.fetch as any).mockResolvedValue({
            ok: true,
            json: async () => mockResponseData
        });

        const result = await importUserAction(null, formData);

        expect(global.fetch).toHaveBeenCalledWith(
            expect.stringContaining('/users/import/2'),
            expect.objectContaining({ method: 'POST' })
        );
        expect(result).toEqual({ success: true, user: mockResponseData });
    });
});
