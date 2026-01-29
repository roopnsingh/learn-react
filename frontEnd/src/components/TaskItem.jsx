export default function Task(props) {
    const handleComplete = () => {
      props.onToggle(props.id);
    };
  
    const handleDelete = () => {
      props.onDelete(props.id);
    };
  
    return (
      <div className="task">
        <h3>{props.title}</h3>
        <p>{props.description}</p>
        <p>{props.dueDate}</p>
  
        <button onClick={handleComplete}>
          {props.completed ? "Undo" : "Done"}
        </button>
  
        <button onClick={handleDelete}>Delete</button>
  
      </div>
    );
  }
  