export default function NewTask({ onClick }) {
    return (
      <button
        onClick={onClick}
        className="fixed bottom-6 right-6 w-14 h-14 rounded-full bg-indigo-600 
                   flex items-center justify-center text-white text-3xl
                   shadow-lg hover:bg-indigo-700 hover:scale-105 
                   active:scale-95 transition transform"
        aria-label="Add new task"
      >
        +
      </button>
    );
  }
  