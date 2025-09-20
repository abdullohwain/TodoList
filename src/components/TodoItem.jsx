function TodoItem({ todo, deleteTodo }) {
    return (
      <li className="flex items-center justify-between bg-base-200 p-3 rounded-lg shadow">
        <span>{todo.text}</span>
        <button
          className="btn btn-error btn-sm"
          onClick={() => deleteTodo(todo.id)}
        >
          O'chirish
        </button>
      </li>
    );
  }
  
  export default TodoItem;
  