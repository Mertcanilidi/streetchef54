const BASE_URL = '/api';

// Get token from localStorage
const getToken = (): string | null => {
    return localStorage.getItem('token');
};

// API Response type
interface ApiResponse<T = unknown> {
    success: boolean;
    data?: T;
    error?: string;
    message?: string;
}

// Generic fetch wrapper
async function apiFetch<T>(
    url: string,
    options: RequestInit = {}
): Promise<ApiResponse<T>> {
    const token = getToken();

    const headers: HeadersInit = {
        'Content-Type': 'application/json',
        ...(token && { Authorization: `Bearer ${token}` }),
        ...options.headers,
    };

    try {
        const response = await fetch(`${BASE_URL}${url}`, {
            ...options,
            headers,
        });

        const json = await response.json();

        // Handle 401 - Unauthorized
        if (response.status === 401) {
            localStorage.removeItem('token');
            localStorage.removeItem('isAuthenticated');
            window.location.href = '/login';
            return { success: false, error: 'Oturum süresi doldu. Lütfen tekrar giriş yapın.' };
        }

        // Handle 429 - Rate Limited
        if (response.status === 429) {
            return { success: false, error: 'Çok fazla istek. Lütfen bekleyin.' };
        }

        // 2xx = success
        if (response.ok) {
            // Unwrap if backend returns { success, data } structure
            const responseData = json.data !== undefined ? json.data : json;
            return { success: true, data: responseData as T };
        }

        // Non-2xx = error
        return { success: false, error: json.error || json.message || 'Bir hata oluştu' };
    } catch (error) {
        console.error('API Error:', error);
        return { success: false, error: 'Sunucuya bağlanılamadı.' };
    }
}

// GET request
export async function apiGet<T>(url: string): Promise<ApiResponse<T>> {
    return apiFetch<T>(url, { method: 'GET' });
}

// POST request
export async function apiPost<T>(url: string, body: unknown): Promise<ApiResponse<T>> {
    return apiFetch<T>(url, {
        method: 'POST',
        body: JSON.stringify(body),
    });
}

// PUT request
export async function apiPut<T>(url: string, body: unknown): Promise<ApiResponse<T>> {
    console.log('apiPut called:', url, body);
    const result = await apiFetch<T>(url, {
        method: 'PUT',
        body: JSON.stringify(body),
    });
    console.log('apiPut result:', result);
    return result;
}

// DELETE request
export async function apiDelete<T>(url: string): Promise<ApiResponse<T>> {
    return apiFetch<T>(url, { method: 'DELETE' });
}
