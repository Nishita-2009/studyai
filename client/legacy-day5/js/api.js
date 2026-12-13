
// StudyAI - Day 5
// Reusable API Client

const API_BASE =
    "https://jsonplaceholder.typicode.com";

// Reusable fetch wrapper
export async function apiClient(
    endpoint,
    options = {}
) {
    const config = {
        ...options,
        headers: {
            "Content-Type": "application/json",
            ...options.headers
        }
    };

    // Convert object body to JSON
    if (
        config.body &&
        typeof config.body === "object"
    ) {
        config.body = JSON.stringify(config.body);
    }

    try {
        const response = await fetch(
            `${API_BASE}${endpoint}`,
            config
        );

        // Handle HTTP errors
        if (!response.ok) {
            throw new Error(
                `API Error: ${response.status}`
            );
        }

        // Handle empty responses
        if (response.status === 204) {
            return null;
        }

        return await response.json();

    } catch (error) {
        console.error("API request failed:", error);
        throw error;
    }
}

// Fetch all users
export const getUsers = async () => {
    return await apiClient("/users");
};

// Fetch posts for a selected user
export const getUserPosts = async (userId) => {

    if (!Number.isInteger(Number(userId)) ||
        Number(userId) <= 0) {
        throw new Error("Invalid user ID");
    }

    return await apiClient(
        `/users/${userId}/posts`
    );
};
