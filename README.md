# Headless Media Application

A responsive React media web application built with a Headless Media SDK. The project features sticky controls, automatic search query handling, infinite scroll, grid/reel view switching, and full-resolution lightbox modal previews.

---

## 🌟 Key Features

- **Sticky Navigation**: Header title and search controls stay pinned at the top while scrolling through images.
- **Direct API Search**: Typing keywords or descriptive prompts automatically queries the Media API for matching content.
- **Infinite Scrolling**: Dynamically loads more images as you scroll toward the bottom of the page in Grid view.
- **Grid & Reel Views**: Toggle between a standard multi-column image grid and a full-screen vertical Reel Swiper.
- **Image Lightbox**: Click on any media item to view it in full resolution inside a modal overlay.

---

## 📋 Prerequisites

Before running the project, ensure you have the following installed:

- **Node.js**: v16.0.0 or higher
- **npm** (comes with Node.js) or **yarn**
- A modern web browser (Chrome, Edge, Firefox, Safari)

---

## 🚀 How to Run the Project

Follow these steps to set up and run the application on your local machine:

### 1. Download / Clone the Repository
Open your terminal and clone the repository:
`git clone <YOUR_GITHUB_REPOSITORY_URL>`

Navigate into the project directory:
`cd <YOUR_PROJECT_DIRECTORY_NAME>`

### 2. Install Dependencies
Run the install command to download all required packages:
`npm install`

### 3. Start the Development Server
Launch the local development app:
`npm start`

### 4. Open in Browser
Open your browser and navigate to:
` http://localhost:5173/`

---

## 📂 Project Structure Overview

- **`src/core/`**: Contains the core Media SDK logic and API configurations.
- **`src/wrappers/`**: React Context providers and custom hooks for fetching and managing media state.
- **`src/ui/`**: UI components including the Grid layout, Lightbox modal, and Reel Swiper.
- **`src/App.tsx`**: Main application layout combining search controls, sticky headers, and view toggles.

---

## 📤 How to Submit

To submit your assignment via GitHub:

1. Stage all changes: `git add .`
2. Commit your work: `git commit -m "docs: add README documentation and complete task"`
3. Push code to your repository: `git push origin main`
4. Copy your GitHub repository link and turn it in on your submission portal.
