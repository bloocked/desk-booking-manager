const API_URL = import.meta.env.VITE_API_URL;

export const apiFetch = async (endpoint, options = {}) => {
    const response = await fetch(`${API_URL}/${endpoint}`, {
        // spread options first, so the merged headers below are not overwritten
        ...options,
        headers: {
            "Content-Type": "application/json",
            ...options.headers,
        },
    });

    if (!response.ok) {
        const error = await response.text();
        throw new Error(error);
    }

    // since delete body is empty, need to handle it separately
    if (response.status === 204) {
        return null;
    }

    return await response.json();
};
