# MovieFind

MovieFind is a responsive movie and television search interface powered by the [OMDb API](https://www.omdbapi.com/). It supports debounced searching, local favorites, loading/error states, and light/dark themes.

**Live site:** [MovieFind](https://movie-find-amber.vercel.app/)

## Project Overview & Screenshot

Search by title, browse matching results, mark titles as favorites, and switch between all results and saved favorites. Favorites and the selected theme persist in browser local storage.

<img width="1884" height="886" alt="movies" src="https://github.com/user-attachments/assets/859b731f-0064-4670-a5b6-ae0fcb58ff34" />

<!-- Screenshot/GIF placeholder: Add an image or GIF here in a future update. -->

## Tech Stack

- **Framework:** React 19
- **Build tool:** Vite 8
- **Styling:** Tailwind CSS 4
- **API:** OMDb
- **TypeScript:** Not used
- **Node.js:** 20.19+ or 22.12+

## Prerequisites

- Node.js 20.19+ or 22.12+
- npm
- Internet access for OMDb API requests

## Getting Started

1. Clone the repository:

   ```bash
   git clone https://github.com/lawsonguilbeau/movie-find.git
   cd movie-find
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Start the development server:

   ```bash
   npm run dev
   ```

4. Open the URL printed by Vite, usually `http://localhost:5173`.

## Available Scripts

```bash
npm run dev
npm run build
npm run preview
npm run lint
```
