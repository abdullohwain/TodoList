import TodoItem from "./TodoItem";

function TodoList({ todos, deleteTodo }) {
  return (
    <ul className="space-y-2">
      {todos.length === 0 ? (
        <p className="text-center text-gray-400">Hozircha hechnima yoq</p>
      ) : (
        todos.map((todo) => (
          <TodoItem key={todo.id} todo={todo} deleteTodo={deleteTodo} />
        ))
      )}
    </ul>
  );
}

export default TodoList;
