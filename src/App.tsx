import { useState } from "react";
import "./App.css";

function App() {
  type Task = {
    id: number;
    text: string;
    completed: boolean;
  };

  const tasks: Task[] = [
    { id: 1, text: "Задача 1", completed: false },
    { id: 2, text: "Задача 2", completed: false },
    { id: 3, text: "Задача 3", completed: false },
  ];

  return (
    <>
      <h1>Мой сайт RPG</h1>

      <span> Побойня Артём</span>
      <span>Уровень - 1</span>
      <span>XP 0/100</span>

      <button>Добавить новую задачу</button>

      <button>Добавить новую ежедневную задачу</button>

      <div>
        <p>Задачи на сегодня:</p>

        <ul>
          {tasks.map((task) => (
            <li key={task.id}>
              {task.id} {task.text} <input type="checkbox" checked={task.completed} />
            </li>
          ))}
        </ul>

        <p>Ежедневные:</p>

        <ul>
          <li>Задача 1</li>
        </ul>
      </div>
    </>
  );
}

export default App;
