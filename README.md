# CalisthenicsHub – CIT 31300 Final Project

A simple React website about calisthenics (bodyweight training).
Made by **Vladyslav Lesyk**.

## Built with
- React (Vite)
- React Router (`react-router-dom`)
- Tailwind CSS

## How to run it
You need Node.js installed.

```bash
npm install
npm run dev
```
Then open http://localhost:5173 in your browser.

## How I set it up
```bash
npm create vite@latest calisthenics-final -- --template react
cd calisthenics-final
npm install react-router-dom
npm install tailwindcss @tailwindcss/vite
```
I added `tailwindcss()` to `vite.config.js` and `@import "tailwindcss";` to `src/index.css`.

## Pages
- **Home** (`/`) – header, carousel, intro
- **About** (`/about`) – about me and an FAQ accordion
- **Workouts** (`/workouts`) – workouts loaded from `public/data/workouts.json`, click one to open a modal
- **Contact** (`/contact`) – contact form, a modal shows when you send it

## Components
Navbar (with hamburger menu), Header, Footer, Carousel, Accordion, Modal, WorkoutCard

## Files
```
public/data/workouts.json
src/
  App.jsx
  main.jsx
  index.css
  pages/       Home, About, Workouts, Contact, Navbar
  components/  Header, Footer, Carousel, Accordion, Modal, WorkoutCard
```

Documentation: `VladyslavLesyk.pdf`
