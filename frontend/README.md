# Reflect [JournalApp] - Frontend

**Reflect** is a minimalist journaling application designed to be a "sanctuary for your thoughts." It features integrated AI sentiment analysis to help users track their emotional trends over time.

## Features

* **Secure Authentication**: Supports standard JWT-based login/signup and GitHub OAuth integration.
* **AI Sentiment Analysis**: Automatically analyzes the mood of your journal entries (Positive, Negative, or Neutral).
* **Mood Board**: A visual dashboard to track your emotional statistics.
* **Entry Management**: Full CRUD capabilities to create, read, update, and delete journal reflections.
* **Search**: Quickly filter through your digital thoughts by title or content.
* **Admin Console**: Dedicated dashboard for administrators to manage users and roles.
* **Responsive Design**: Built with a "mobile-first" approach using Tailwind CSS and Framer Motion for smooth transitions.

##  Tech Stack

* **Framework**: React 18 with TypeScript
* **Build Tool**: Vite
* **Styling**: Tailwind CSS
* **State Management**: Zustand (with persistence)
* **Routing**: React Router DOM
* **Animations**: Framer Motion
* **Icons**: Lucide React
* **Components**: Radix UI / Shadcn UI

## 📋 Prerequisites

Before running the application, ensure you have the following installed:

* [Node.js](https://nodejs.org/) (v18 or higher recommended)
* [npm](https://www.npmjs.com/) or [yarn](https://yarnpkg.com/)

## ⚙️ Installation & Setup

1. **Clone the repository**:
```bash
git clone <repository-url>
cd reflect-frontend

```


2. **Install dependencies**:
```bash
npm install

```


3. **Environment Configuration**:
The app is currently configured to connect to the production backend at:
`https://journalapp-springboot-8who.onrender.com`.
*To point to a local backend, update the `baseURL` in `src/api/axios.ts`.*
4. **Run the development server**:
```bash
npm run dev

```


5. **Access the app**:
Open your browser and navigate to `http://localhost:5173`.

## 📂 Project Structure

* `src/api`: Axios configuration and interceptors for JWT handling.
* `src/components`: Reusable UI components and feature-specific components (Create/Update Entry).
* `src/pages`: Main application views (Landing, Auth, Dashboard, Admin).
* `src/store`: Zustand store for managing authentication state.
* `src/lib`: Utility functions for Tailwind class merging.

## 📖 Available Scripts

* `npm run dev`: Starts the Vite development server.
* `npm run build`: Builds the application for production.
* `npm run preview`: Locally previews the production build.
