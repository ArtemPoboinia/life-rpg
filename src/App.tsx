import { useState } from "react";
import "./App.css";

// Типы для задач и пропсов компонента TaskList
type Task = {
  id: number;
  text: string;
  completed: boolean;
  xp: number;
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
          {task.text}{" XP: "}{task.xp}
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
    { id: 1, text: "Задача 1", completed: false , xp: 10},
    { id: 2, text: "Задача 2", completed: false , xp: 20},
    { id: 3, text: "Задача 3", completed: false , xp: 30},
  ]);

  const [dailyTasks, setDailyTasks] = useState<Task[]>([
    { id: 1, text: "Ежедневная задача 1", completed: false , xp: 10},
    { id: 2, text: "Ежедневная задача 2", completed: false , xp: 20},
  ]);

  // Состояние для хранения текста новой задач
  const [newTaskText, setNewTaskText] = useState<string>("");

  const [newTaskXP, setNewTaskXP] = useState<number>(10);

  const [totalXP, setTotalXP] = useState(0);

  const xpForLevelUp = (level: number) => 100 * level;

  function getLevelInfo(totalXP: number) {
    let level = 1;
    let xpLeft = totalXP;

    while (xpLeft >= xpForLevelUp(level)) {
      xpLeft -= xpForLevelUp(level);
      level++;
    }

    return { level, xpInLevel: xpLeft, xpNeeded: xpForLevelUp(level) };
  }

  const { level, xpInLevel, xpNeeded } = getLevelInfo(totalXP);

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
    if (!text || newTaskXP <= 0) return;

    const newTask: Task = {
      id: Date.now(),
      text,
      completed: false,
      xp: newTaskXP,
    };
    setTasks([...tasks, newTask]);
    setNewTaskText("");
  };

  const addDailyTask = () => {
    const text = newTaskText.trim();
    if (!text || newTaskXP <= 0) return;

    const newDailyTask: Task = {
      id: Date.now(),
      text,
      completed: false,
      xp: newTaskXP,
    };
    setDailyTasks([...dailyTasks, newDailyTask]);
    setNewTaskText("");
  };

  return (
    <>
      <h1>Мой сайт RPG</h1>

      <div>
        <span>Побойня Артём</span>
        <span>Уровень - {level}</span>
        <span> XP: {xpInLevel}/{xpNeeded}</span>
      </div>

      <input
        type="text"
        value={newTaskText}
        onChange={(e) => setNewTaskText(e.target.value)}
        placeholder="Текст задачи"
      />

      <input
        type="number"
        value={newTaskXP}
        onChange={(e) => setNewTaskXP(parseInt(e.target.value) || 0)}
        placeholder="XP за задачу"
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
