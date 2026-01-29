export default function Task(props) {
  const handleComplete = () => {
    props.onToggle(props.id);
  };

  const handleDelete = () => {
    props.onDelete(props.id);
  };

  return (
    <div
      className={`bg-white rounded-xl shadow-md p-4 border transition 
      ${props.completed ? "opacity-70 bg-slate-100" : "hover:shadow-lg"}`}
    >
      <div className="flex justify-between items-start">
        <div>
          <h3
            className={`text-lg font-semibold 
            ${props.completed ? "line-through text-slate-500" : "text-slate-800"}`}
          >
            {props.title}
          </h3>

          <p className="text-sm text-slate-600 mt-1">
            {props.description}
          </p>

          <p className="text-xs text-slate-400 mt-2">
            Due: {props.dueDate}
          </p>
        </div>
      </div>

      <div className="flex gap-3 mt-4">
        <button
          onClick={handleComplete}
          className={`px-4 py-1.5 rounded-lg text-sm font-medium transition
          ${
            props.completed
              ? "bg-yellow-500 hover:bg-yellow-600"
              : "bg-green-600 hover:bg-green-700"
          } text-white`}
        >
          {props.completed ? "Undo" : "Done"}
        </button>

        <button
          onClick={handleDelete}
          className="px-4 py-1.5 rounded-lg text-sm font-medium bg-red-600 hover:bg-red-700 text-white transition"
        >
          Delete
        </button>
      </div>
    </div>
  );
}
