# React Infinite Scroll Demo

A lightweight and efficient infinite scrolling implementation built with React and Vite.

## 🚀 Features

- **Infinite Scrolling**: Automatically loads and renders more users as you scroll to the bottom of the page.
- **Intersection Observer API**: Uses modern, performant web APIs to detect when the user has scrolled to the last element.
- **Data Mocking**: Integrates seamlessly with JSONPlaceholder to simulate network requests and data fetching.
- **Responsive & Clean UI**: Simple, centered, and mobile-friendly UI styling out of the box.

## 🛠️ Technologies Used

- **React 19**
- **Vite**
- **Intersection Observer API**
- **Vanilla CSS**

## 📦 Getting Started

### Prerequisites

Make sure you have [Node.js](https://nodejs.org/) installed on your machine.

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/abhishekabhi123/infinite-scroll.git
   ```
2. Navigate into the project directory:
   ```bash
   cd infinite-scroll
   ```
3. Install the dependencies:
   ```bash
   npm install
   ```

### Running Locally

Start the Vite development server:
```bash
npm run dev
```
Open your browser and visit `http://localhost:5173/` to see the application in action.

## 🧠 How It Works

This project demonstrates two different approaches to infinite scrolling (found in the commit history):
1. **Window Scroll Event**: Calculating `window.innerHeight + window.scrollY` against `document.documentElement.scrollHeight`.
2. **Intersection Observer (Current)**: Attaching a `ref` to the very last element in the rendered list. When that element intersects with the viewport, it triggers the observer to fetch the next page of data. This is generally much more performant than listening to window scroll events!
