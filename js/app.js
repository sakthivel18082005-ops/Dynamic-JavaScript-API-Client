
import { fetchPosts } from "./api.js";

// DOM elements
const postsContainer = document.getElementById("postsContainer");
const searchInput = document.getElementById("searchInput");
const categoryTabs = document.getElementById("categoryTabs");
const sortFilter = document.getElementById("sortFilter");
const status = document.getElementById("status");

// Application state
let allPosts = [];
let selectedCategory = "all";

// Load saved preferences
searchInput.value = localStorage.getItem("search") || "";
selectedCategory = localStorage.getItem("category") || "all";
sortFilter.value = localStorage.getItem("sort") || "default";

// Display loading skeleton
function showLoading() {
    status.textContent = "Loading posts...";

    postsContainer.innerHTML = `
        <div class="skeleton"></div>
        <div class="skeleton"></div>
        <div class="skeleton"></div>
    `;
}

// Display errors
function showError() {
    status.textContent = "Unable to load posts. Please try again.";
    status.className = "error";

    postsContainer.innerHTML = `
        <button id="retryButton">Retry</button>
    `;

    document.getElementById("retryButton")
        .addEventListener("click", loadPosts);
}

// Create category tabs dynamically
function createCategoryTabs() {
    const categories = [
        "all",
        ...new Set(allPosts.map(post => String(post.userId)))
    ];

    categoryTabs.innerHTML = "";

    categories.forEach(category => {
        const button = document.createElement("button");

        button.textContent =
            category === "all" ? "All Users" : `User ${category}`;

        button.classList.toggle(
            "active",
            category === selectedCategory
        );

        button.addEventListener("click", () => {
            selectedCategory = category;

            createCategoryTabs();
            applyFilters();
        });

        categoryTabs.appendChild(button);
    });
}

// Display posts dynamically
function displayPosts(posts) {
    postsContainer.innerHTML = "";

    if (posts.length === 0) {
        status.textContent = "No posts found.";
        return;
    }

    status.textContent = `Showing ${posts.length} posts`;

    posts.forEach(post => {
        const card = document.createElement("article");
        card.className = "post-card";

        const title = document.createElement("h3");
        title.textContent = post.title;

        const body = document.createElement("p");
        body.textContent = post.body;

        const user = document.createElement("small");
        user.textContent = `User ID: ${post.userId}`;

        card.append(title, body, user);

        postsContainer.appendChild(card);
    });
}

// Search, filter and sort posts
function applyFilters() {
    const searchValue = searchInput.value.toLowerCase();
    const categoryValue = selectedCategory;
    const sortValue = sortFilter.value;

    let filteredPosts = allPosts.filter(post => {

        const matchesSearch =
            post.title.toLowerCase().includes(searchValue) ||
            post.body.toLowerCase().includes(searchValue);

        const matchesCategory =
            categoryValue === "all" ||
            post.userId === Number(categoryValue);

        return matchesSearch && matchesCategory;
    });

    // Sort A-Z
    if (sortValue === "asc") {
        filteredPosts.sort((a, b) =>
            a.title.localeCompare(b.title)
        );
    }

    // Sort Z-A
    if (sortValue === "desc") {
        filteredPosts.sort((a, b) =>
            b.title.localeCompare(a.title)
        );
    }

    // Save preferences in localStorage
    localStorage.setItem("search", searchInput.value);
    localStorage.setItem("category", categoryValue);
    localStorage.setItem("sort", sortValue);

    displayPosts(filteredPosts);
}

// Fetch posts from API
async function loadPosts() {
    showLoading();

    try {
        allPosts = await fetchPosts();

        // Create category tabs
        createCategoryTabs();

        // Cache API data
        localStorage.setItem(
            "postsCache",
            JSON.stringify(allPosts)
        );

        // Display filtered posts
        applyFilters();

    } catch (error) {

        console.error("Loading error:", error);

        // Load cached data if API fails
        const cachedPosts = localStorage.getItem("postsCache");

        if (cachedPosts) {
            allPosts = JSON.parse(cachedPosts);

            createCategoryTabs();
            applyFilters();

            status.textContent += " (Showing cached data)";

        } else {
            showError();
        }
    }
}

// Event listeners
searchInput.addEventListener("input", applyFilters);
sortFilter.addEventListener("change", applyFilters);

// Start application
loadPosts();
