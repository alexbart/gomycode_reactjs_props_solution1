# Getting Started with Create React App

This project was bootstrapped with [Create React App](https://github.com/facebook/create-react-app).

## Available Scripts

In the project directory, you can run:

### `npm start`

Runs the app in the development mode.\
Open [http://localhost:3000](http://localhost:3000) to view it in your browser.

The page will reload when you make changes.\
You may also see any lint errors in the console.

### `npm test`

Launches the test runner in the interactive watch mode.\
See the section about [running tests](https://facebook.github.io/create-react-app/docs/running-tests) for more information.

### `npm run build`

Builds the app for production to the `build` folder.\
It correctly bundles React in production mode and optimizes the build for the best performance.

The build is minified and the filenames include the hashes.\
Your app is ready to be deployed!

See the section about [deployment](https://facebook.github.io/create-react-app/docs/deployment) for more information.

### `npm run eject`

**Note: this is a one-way operation. Once you `eject`, you can't go back!**

If you aren't satisfied with the build tool and configuration choices, you can `eject` at any time. This command will remove the single build dependency from your project.

Instead, it will copy all the configuration files and the transitive dependencies (webpack, Babel, ESLint, etc) right into your project so you have full control over them. All of the commands except `eject` will still work, but they will point to the copied scripts so you can tweak them. At this point you're on your own.

You don't have to ever use `eject`. The curated feature set is suitable for small and middle deployments, and you shouldn't feel obligated to use this feature. However we understand that this tool wouldn't be useful if you couldn't customize it when you are ready for it.

## Learn More

You can learn more in the [Create React App documentation](https://facebook.github.io/create-react-app/docs/getting-started).

To learn React, check out the [React documentation](https://reactjs.org/).

### Code Splitting

This section has moved here: [https://facebook.github.io/create-react-app/docs/code-splitting](https://facebook.github.io/create-react-app/docs/code-splitting)

### Analyzing the Bundle Size

This section has moved here: [https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size](https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size)

### Making a Progressive Web App

This section has moved here: [https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app](https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app)

### Advanced Configuration

This section has moved here: [https://facebook.github.io/create-react-app/docs/advanced-configuration](https://facebook.github.io/create-react-app/docs/advanced-configuration)

### Deployment

This section has moved here: [https://facebook.github.io/create-react-app/docs/deployment](https://facebook.github.io/create-react-app/docs/deployment)

### `npm run build` fails to minify

This section has moved here: [https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify](https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify)


 ####

 # ⚽ FIFA Player Cards (React App)

## 📌 Overview

This project is a simple React application that displays FIFA-style player cards using **React Bootstrap**. Each card shows player details such as name, team, nationality, jersey number, age, and image.

---

## 🚀 Features

* Display multiple football players as cards
* Uses **React Bootstrap** for UI
* Dynamic rendering using `.map()`
* Props destructuring
* Default props for fallback values
* Clean and responsive layout

---

## 🛠️ Tech Stack

* React (Create React App)
* React Bootstrap
* JavaScript (ES6)
* CSS (inline styling)

---

## 📁 Project Structure

```
src/
│
├── assets/              # Local images (optional)
├── components/
│   ├── Player.js
│   └── PlayersList.js
│
├── players.js           # Player data
├── App.js
└── index.js
```

---

## ⚙️ Installation & Setup

1. Clone the repository:

```bash
git clone https://github.com/your-username/fifa-player-cards.git
cd fifa-player-cards
```

2. Install dependencies:

```bash
npm install
```

3. Install React Bootstrap:

```bash
npm install react-bootstrap bootstrap
```

4. Start the app:

```bash
npm start
```

---

## 📊 Player Data Example

```js
{
  name: "Lionel Messi",
  team: "Inter Miami",
  nationality: "Argentina",
  jerseyNumber: 10,
  age: 37,
  image: "image-url"
}
```

---

## 🧩 Components

### Player.js

* Displays a single player using a Bootstrap Card
* Uses props destructuring
* Includes default props

### PlayersList.js

* Imports player data
* Maps through players array
* Renders multiple Player components

---

## 🎨 Styling

* Inline styles used for layout and spacing
* Bootstrap handles most of the UI design

---

## ⚠️ Notes

* If images don’t load, use:

  * Local images (recommended)
  * Reliable URLs (e.g., Wikipedia)
* Ensure correct import paths for local assets

---

## 🔥 Future Improvements

* Add player ratings ⭐
* Add search/filter functionality 🔍
* Add animations (hover effects, transitions)
* Convert cards to FIFA Ultimate Team style 🎮

---

## 👨‍💻 Author

Alex Kiprop

---

## 📜 License

This project is open-source and free to use.
