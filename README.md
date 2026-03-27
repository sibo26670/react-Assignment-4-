# React Todo App

A todo app I made using React, Vite and Tailwind CSS.

## Screenshot

![App Screenshot](screenshots/app.png)

## What it does

- You can add a todo by typing and pressing **Add** or hitting Enter
- Click on a todo to mark it as done (it gets a strikethrough)
- Click **Delete** to remove a todo
- Shows a message when there are no todos

## Project Structure

```
react-project/
├── public/
├── screenshots/
│   └── app.png
├── src/
│   ├── components/
│   │   ├── Button.jsx
│   │   └── Todo.jsx
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
└── vite.config.js
```

## Components

### Button

A button component that takes 3 props:

| Prop | Type | Description |
|------|------|-------------|
| `title` | `string` | the text on the button |
| `bgColor` | `string` | background color class from Tailwind |
| `onClick` | `function` | what happens when clicked |

### Todo

This component handles everything: adding, completing and deleting todos. I used it inside App.jsx like this:

```jsx
import Todo from "./components/Todo";

function App() {
  return (
    <div className="min-h-screen bg-gray-100">
      <Todo />
    </div>
  );
}
```

## How to run

```bash
npm install
npm run dev
```

Opens at http://localhost:5173
