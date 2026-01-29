import { useState } from "react";

export default function TaskForm({ onAdd }) {
  const [task, setTask] = useState({
    title: "",
    description: "",
    dueDate: "",
    completed: false,
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setTask((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!task.title.trim()) return;

    onAdd({
      ...task,
      id: Date.now(),
    });

    setTask({
      title: "",
      description: "",
      dueDate: "",
      completed: false,
    });
  };

  return (
    <form className="taskForm" onSubmit={handleSubmit}>
      <label>Title</label>
      <input
        type="text"
        name="title"
        value={task.title}
        onChange={handleChange}
        placeholder="Enter task title"
      />

      <label>Description</label>
      <textarea
        name="description"
        value={task.description}
        onChange={handleChange}
        placeholder="Enter task description"
      />

      <label>Due Date</label>
      <input
        type="date"
        name="dueDate"
        value={task.dueDate}
        onChange={handleChange}
      />

      <button type="submit">Add Task</button>
    </form>
  );
}
