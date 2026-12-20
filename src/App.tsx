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

// Сколько XP нужно, чтобы перейти с уровня N на N+1
const xpForLevelUp = (level: number) => 100 * level;

// Считаем уровень и прогресс из общего XP
function getLevelInfo(totalXp: number) {
  let level = 1;
  let xpLeft = totalXp;

  while (xpLeft >= xpForLevelUp(level)) {
    xpLeft -= xpForLevelUp(level);
    level++;
  }

  return { level, xpInLevel: xpLeft, xpNeeded: xpForLevelUp(level) };
}

// Компонент для отображения списка задач
function TaskList({ tasks, onToggle }: TaskListProps) {
  return (
    <ul>
      {tasks.map((task) => (
        <li key={task.id}>
          {task.text}
          {" XP: "}
          {task.xp}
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
    { id: 1, text: "Задача 1", completed: false, xp: 10 },
    { id: 2, text: "Задача 2", completed: false, xp: 20 },
    { id: 3, text: "Задача 3", completed: false, xp: 30 },
  ]);

  const [dailyTasks, setDailyTasks] = useState<Task[]>([
    { id: 1, text: "Ежедневная задача 1", completed: false, xp: 10 },
    { id: 2, text: "Ежедневная задача 2", completed: false, xp: 20 },
  ]);

  // Состояния для формы добавления задачи
  const [newTaskText, setNewTaskText] = useState<string>("");
  const [newTaskXp, setNewTaskXp] = useState<number>(10);

  // Общий XP, уровень и прогресс считаются из него
  const [totalXp, setTotalXp] = useState<number>(0);
  const { level, xpInLevel, xpNeeded } = getLevelInfo(totalXp);

  // Общая функция переключения задачи: меняет галочку и XP
  const toggleTask = (
    list: Task[],
    setList: (tasks: Task[]) => void,
    id: number,
  ) => {
    const task = list.find((t) => t.id === id);
    if (!task) return;

    // выполнили: +xp, сняли галочку: -xp (ниже нуля не уходим)
    setTotalXp((prev) =>
      Math.max(0, prev + (task.completed ? -task.xp : task.xp)),
    );

    setList(
      list.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)),
    );
  };

  // Функции для добавления новой задачи
  const addTask = () => {
    const text = newTaskText.trim();
    if (!text || newTaskXp <= 0) return;

    const newTask: Task = {
      id: Date.now(),
      text,
      completed: false,
      xp: newTaskXp,
    };
    setTasks([...tasks, newTask]);
    setNewTaskText("");
    setNewTaskXp(10);
  };

  const addDailyTask = () => {
    const text = newTaskText.trim();
    if (!text || newTaskXp <= 0) return;

    const newDailyTask: Task = {
      id: Date.now(),
      text,
      completed: false,
      xp: newTaskXp,
    };
    setDailyTasks([...dailyTasks, newDailyTask]);
    setNewTaskText("");
    setNewTaskXp(10);
  };

  return (
    <>
      <h1>Мой сайт RPG</h1>

      <div>
        <span>Побойня Артём</span>
        <span> Уровень - {level}</span>
        <span>
          {" "}
          XP: {xpInLevel}/{xpNeeded}
        </span>
      </div>

      <input
        type="text"
        value={newTaskText}
        onChange={(e) => setNewTaskText(e.target.value)}
        placeholder="Текст задачи"
      />

      <input
        type="number"
        value={newTaskXp}
        onChange={(e) => setNewTaskXp(parseInt(e.target.value) || 0)}
        placeholder="XP за задачу"
      />

      <button onClick={addTask}>Добавить новую задачу</button>
      <button onClick={addDailyTask}>Добавить новую ежедневную задачу</button>

      <div>
        <p>Задачи на сегодня:</p>
        <TaskList
          tasks={tasks}
          onToggle={(id) => toggleTask(tasks, setTasks, id)}
        />

        <p>Ежедневные:</p>
        <TaskList
          tasks={dailyTasks}
          onToggle={(id) => toggleTask(dailyTasks, setDailyTasks, id)}
        />
      </div>
    </>
  );
}

export default App;