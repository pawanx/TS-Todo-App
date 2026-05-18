import { useState } from "react";
import Header from "./components/Header";
import TodoList from "./components/TodoList";
import { todoData } from "./data/TodoData.centent";
import type { Todo } from "./types/Todo";

export default function App() {
  const [todos, setTodos] = useState<Todo[]>(todoData);

  const handleToggle = (id: number) => {
    setTodos((prevTodos) =>
      prevTodos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo,
      ),
    );
  };

  return (
    <div className="container">
      <Header title="My To-Do List" />

      <TodoList todos={todos} onToggle={handleToggle} />
    </div>
  );
}
