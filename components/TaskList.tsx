"use client";

import { useState } from "react";

const initialTasks = [
  { id: 1, title: "Create Next.js project with App Router", done: true },
  { id: 2, title: "Implement pages: Home, Products, Product Detail", done: true },
  { id: 3, title: "Add Comments and Rating system", done: false },
  { id: 4, title: "Create Tasks, About and Contact pages", done: false },
  { id: 5, title: "Add responsive and modern UI with Tailwind CSS", done: false },
  { id: 6, title: "Deploy the project (Vercel recommended)", done: false },
];

export default function TaskList() {
  const [tasks, setTasks] = useState(initialTasks);

  function toggleTask(id: number) {
    setTasks(
      tasks.map((task) => (task.id === id ? { ...task, done: !task.done } : task))
    );
  }

  return (
    <div className="space-y-3">
      {tasks.map((task) => (
        <label
          key={task.id}
          className="flex cursor-pointer items-center gap-3 rounded-xl border border-gray-200 bg-white p-4"
        >
          <input
            type="checkbox"
            checked={task.done}
            onChange={() => toggleTask(task.id)}
            className="h-5 w-5 accent-orange-500"
          />
          <span className={task.done ? "text-gray-400 line-through" : ""}>{task.title}</span>
        </label>
      ))}
    </div>
  );
}
