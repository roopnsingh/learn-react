import TaskItem from "./TaskItem";

export default function TaskList({tasks, onDelete, onToggle}){
    return (
        <div className="TaskContainer">
            {tasks.lenght === 0 && <p>No task yet</p>}
            {tasks.map((task) => (
                <TaskItem 
                    key={task.id}
                    {...task}
                    onDelete={onDelete}
                    onToggle={onToggle}
                />
            ))

            }
        </div>
    );
}