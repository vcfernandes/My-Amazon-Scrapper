# 🛍️ My First Amazon Product Scraper! 🚀

This is a small project I developed to learn and practice web scraping, focused on extracting product information from the first page of Amazon results for a specific keyword.

## ✨ What does this project do?

My main goal was to build a simple yet complete application that would allow me to:
- **Search for products:** Given a keyword, it goes to Amazon and retrieves the results.
- **Extract details:** For each product, it can retrieve the title, rating, number of reviews, and image URL.
- **Display on screen:** Presents this data in an organized way on a web page.

## 🛠️ Technologies Used

This project was built using:

**Backend:**
- **Bun:** A new JavaScript runtime that I'm learning very quickly! - **Express.js:** To create the API that handles requests.
- **Axios:** To make HTTP calls to Amazon.
- **JSDOM:** Essential for reading and navigating the HTML of the Amazon page.

**Frontend:**
- **Vite:** A super-agile build tool for frontend development.
- **HTML, CSS & Vanilla JavaScript/TypeScript:** To build the user interface and all the logic in the browser.

## ⚙️ Configuration and How to Run the Project

You'll need to have `Bun` installed on your machine (instructions at [bun.sh/docs/installation](https://bun.sh/docs/installation)).

### 1. Initial Preparation

First, navigate to the main project folder in your terminal:
```bash
cd my-amazon-scraper

2. Starting the Backend (in your First Terminal)

Open your first terminal.
Navigate to the backend folder and install the dependencies:
cd backend
bun install
Now, start the backend server. Keep this terminal open!
bun run dev
You should see a message like: Backend server running on http://localhost:3000.

3. Starting the Frontend (in your Second Terminal)

Open your second terminal.
Make sure you are in the project root folder (my-amazon-scraper) and then enter the frontend folder:
cd frontend
bun install
Now, start the frontend development server with Vite. Keep this terminal open too! bun run dev
You will see a URL like Local: http://localhost:5173/ in the terminal.