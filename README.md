# Dynamic JavaScript DOM Logic & RESTful API Client

## Project Overview

The Dynamic JavaScript DOM Logic & RESTful API Client is a web application that fetches posts from a REST API and dynamically displays them using JavaScript DOM manipulation.

Users can search, filter, and sort posts. The application also uses Local Storage to remember user preferences and cache API data.

## Features

- Fetches 100 posts from JSONPlaceholder REST API.
- Dynamically displays posts using JavaScript DOM manipulation.
- Search posts by title and description.
- Filter posts by user category.
- Sort posts alphabetically (A-Z and Z-A).
- Saves user preferences using Local Storage.
- Caches API responses for offline/error fallback.
- Displays loading skeletons while fetching data.
- Handles API errors with a retry option.
- Responsive user interface.

## Technologies Used

- HTML5
- CSS3
- JavaScript (ES6+)
- Fetch API
- REST API
- Local Storage
- JSONPlaceholder API
- Visual Studio Code
- Live Server

## Project Structure

```text
Dynamic-JavaScript-API-Client/
│
├── index.html
├── style.css
├── README.md
│
└── js/
    ├── api.js
    └── app.js
```

## API Used

JSONPlaceholder REST API:

https://jsonplaceholder.typicode.com/posts

## How to Run the Project

1. Clone or download this repository.
2. Open the project folder in Visual Studio Code.
3. Install the Live Server extension if it is not already installed.
4. Right-click `index.html`.
5. Select **Open with Live Server**.
6. The application will open in your browser.

## Application Testing

The following functionalities were tested:

- API data fetching
- Dynamic post rendering
- Search functionality
- Category filtering
- Alphabetical sorting
- Local Storage preference persistence
- API error handling
- Cached data loading

## Conclusion

This project demonstrates practical knowledge of JavaScript, asynchronous API communication, DOM manipulation, event handling, Local Storage, and responsive web design.