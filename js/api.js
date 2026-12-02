

const API_URL = "https://jsonplaceholder.typicode.com/posts";

// Fetch posts from REST API
export async function fetchPosts() {
    try {
        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("Failed to fetch data");
        }

        const data = await response.json();

        return data;

    } catch (error) {
        console.error("API Error:", error);
        throw error;
    }
}
