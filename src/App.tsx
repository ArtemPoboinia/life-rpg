import { useState } from "react";
import "./App.css";

// Типы для задач и пропсов компонента TaskList
type Task = {
  id: number;
  text: string;
  completed: boolean;
};

type TaskListProps = {
  tasks: Task[];
  onToggle: (id: number) => void;
};

// Компонент для отображения списка задач
function TaskList({ tasks, onToggle }: TaskListProps) {
  return (
    <ul>
      {tasks.map((task) => (
        <li key={task.id}>
          {task.text}{" "}
          <input
            type="checkbox"
            checked={task.completed}
            onChange={() => onToggle(task.id)}
          />
        </li>
      ))}
    </ul>
  );
}

function App() {
  // Состояния для хранения задач и ежедневных задач
  const [tasks, setTasks] = useState<Task[]>([
    { id: 1, text: "Задача 1", completed: false },
    { id: 2, text: "Задача 2", completed: false },
    { id: 3, text: "Задача 3", completed: false },
  ]);

  const [dailyTasks, setDailyTasks] = useState<Task[]>([
    { id: 1, text: "Ежедневная задача 1", completed: false },
    { id: 2, text: "Ежедневная задача 2", completed: false },
  ]);

  const [newTaskText, setNewTaskText] = useState<string>("");

  // Функции для переключения состояния выполнения задач
  const toggleTaskCompletion = (id: number) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task,
      ),
    );
  };

  const toggleDailyTaskCompletion = (id: number) => {
    setDailyTasks(
      dailyTasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task,
      ),
    );
  };

  // Функции для добавления новой задачи
  const addTask = () => {
    const text = newTaskText.trim();
    if (!text) return;

    const newTask: Task = {
      id: Date.now(),
      text,
      completed: false,
    };
    setTasks([...tasks, newTask]);
    setNewTaskText("");
  };

  const addDailyTask = () => {
    const text = newTaskText.trim();
    if (!text) return;

    const newDailyTask: Task = {
      id: Date.now(),
      text,
      completed: false,
    };
    setDailyTasks([...dailyTasks, newDailyTask]);
    setNewTaskText("");
  };

  return (
    <>
      <h1>Мой сайт RPG</h1>

      <div>
        <span>Побойня Артём</span>
        <span>Уровень - 1</span>
        <span>XP 0/100</span>
      </div>

      <input
        type="text"
        value={newTaskText}
        onChange={(e) => setNewTaskText(e.target.value)}
        placeholder="Текст задачи"
      />

      <button onClick={addTask}>Добавить новую задачу</button>
      <button onClick={addDailyTask}>Добавить новую ежедневную задачу</button>

      <div>
        <p>Задачи на сегодня:</p>
        <TaskList tasks={tasks} onToggle={toggleTaskCompletion} />

        <p>Ежедневные:</p>
        <TaskList tasks={dailyTasks} onToggle={toggleDailyTaskCompletion} />
      </div>
    </>
  );
}

export default App;
