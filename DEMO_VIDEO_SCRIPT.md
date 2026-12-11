# Demo video script (about 5 minutes)

Have the website and VS Code open side by side. Show the code while you explain it.

**1. Intro (0:00–0:30)**
"Hi, I'm Vladyslav Lesyk. This is CalisthenicsHub, my React final project. I made it with Vite, React Router and Tailwind CSS."

**2. Components (0:30–1:30)** — show the `pages` and `components` folders
"My pages are in the pages folder: Home, About, Workouts, Contact and the Navbar. The smaller components are in the components folder: Header, Footer, Carousel, Accordion, Modal and WorkoutCard."
Open `Header.jsx`: "Header uses props.title and props.subtitle, so every page passes in its own text."
On Home, click the carousel arrows: "The Carousel gets the slides as a prop and uses useState to keep track of which slide is showing."
On About, open the FAQ: "The Accordion gets the questions as a prop. useState remembers which question is open."

**3. Routing (1:30–2:15)** — open `App.jsx`
"I wrapped the app in BrowserRouter. Each Route has a path and a page component. Navbar and Footer are outside Routes, so they show on every page."
Click through the menu: "The Navbar uses Link, so the page doesn't reload."
Make the window small: "On small screens the hamburger shows. Clicking it changes the menuOpen state, which shows or hides the links."

**4. Data (2:15–3:15)** — open `workouts.json`, then `Workouts.jsx`
"The workout data is in a JSON file in the public folder. On the Workouts page, useEffect fetches it when the page loads and saves it with setWorkouts. Then I use map to make a WorkoutCard for each workout and pass the name, level and muscles as props."

**5. Hook + Modal (3:15–4:30)**
Click "View details": "selectedWorkout is a useState that starts as null. When I click View details, it gets set to that workout, so isOpen becomes true and the Modal shows the details. Close sets it back to null."
Open `Modal.jsx`: "If isOpen is false, the Modal returns null, so nothing shows."
Fill in the Contact form and send: "The form inputs use useState. On submit I call preventDefault and set showModal to true, which opens the Message Sent modal."

**6. Wrap up (4:30–5:00)**
"The site is responsive with Tailwind breakpoints, and the README explains how to install and run it. Thanks for watching."
