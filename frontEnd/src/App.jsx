import { useState } from "react";

import TaskList from "./components/TaskList.jsx";
import Header from "./components/pages/header.jsx";
import Footer from "./components/pages/footer.jsx";
import TaskForm from "./components/TaskForm.jsx";
import NewTask from "./components/NewTask.jsx";

import data from "./components/data/data.jsx";

export default function App() {
  const [tasks, setTasks] = useState(data);
  const [open, setOpen] = useState(false);

  // Add Task
  const onAdd = (task) => {
    setTasks((prev) => [task, ...prev]);
  };

  // Delete Task
  const onDelete = (id) => {
    setTasks((prev) => prev.filter((task) => task.id !== id));
  };

  // Toggle Complete
  const onToggle = (id) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id
          ? { ...task, completed: !task.completed }
          : task
      )
    );
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-100">
      <Header />

      {/* Main Content */}
      <main className="flex-1 p-4 md:p-8 max-w-7xl mx-auto w-full">
        <TaskList
          tasks={tasks}
          onDelete={onDelete}
          onToggle={onToggle}
        />
      </main>

      <Footer />

      {/* Floating Button */}
      <NewTask onClick={() => setOpen(true)} />

      {/* Modal Form */}
      <TaskForm
        isOpen={open}
        onClose={() => setOpen(false)}
        onAdd={onAdd}
      />
    </div>
  );
}
