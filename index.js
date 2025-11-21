const BASE_URL = process.env.API_BASE_URL || 'http://localhost:3000';

async function request(path, options = {}) {
    const res = await fetch(`${BASE_URL}${path}`, {
        headers: {
            'Content-Type': 'application/json',
            ...(options.headers || {})
        },
        ...options
    });

    const contentType = res.headers.get('content-type') || '';
    const isJson = contentType.includes('application/json');
    const body = isJson ? await res.json() : await res.text();

    if (!res.ok) {
        const message = isJson && body && body.message ? body.message : res.statusText;
        const error = new Error(message || 'Request failed');
        error.status = res.status;
        error.body = body;
        throw error;
    }

    return body;
}

/**
 * Get all users
 * GET /api/users
 */
export async function getUsers() {
    return request('/api/users', { method: 'GET' });
}

/**
 * Get a single user by ID
 * GET /api/users/:id
 */
export async function getUserById(id) {
    if (id === undefined || id === null) {
        throw new Error('id is required');
    }
    return request(`/api/users/${encodeURIComponent(id)}`, { method: 'GET' });
}

/**
 * Create a new user
 * POST /api/users
 * body: { name, matric_number }
 */
export async function createUser({ name, matric_number }) {
    if (!name || !matric_number) {
        throw new Error('name and matric_number are required');
    }
    return request('/api/users', {
        method: 'POST',
        body: JSON.stringify({ name, matric_number })
    });
}

/**
 * Update an existing user
 * PUT /api/users/:id
 * body: { name, matric_number }
 */
export async function updateUser(id, { name, matric_number }) {
    if (id === undefined || id === null) {
        throw new Error('id is required');
    }
    if (!name || !matric_number) {
        throw new Error('name and matric_number are required');
    }
    return request(`/api/users/${encodeURIComponent(id)}`, {
        method: 'PUT',
        body: JSON.stringify({ name, matric_number })
    });
}

// Default export keeps backward compatibility for a simple fetch of all users
export default async function GetDataFromApi() {
    // returns the same shape as express: { success, data, message }
    return getUsers();
}