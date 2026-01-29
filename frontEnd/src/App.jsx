import Task from "./components/TaskItem.jsx";
import TaskForm from "./components/TaskForm.jsx";

export default function App() {
  return (
    <div>
      <h2>Task Manager</h2>

      <TaskForm onAdd={(task) => console.log(task)} />
      <Task
        id={1}
        title="Learn React"
        description="Practice components and props"
        completed={false}
        dueDate= {new Date().getDate()}
        onToggle={(id) => console.log("Toggle task:", id)}
        onDelete={(id) => console.log("Delete task:", id)}
      />
    </div>
  );
}
