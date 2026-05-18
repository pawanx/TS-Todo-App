import TodoItem from "./TodoItem";
import type { Todo } from "../types/Todo";

interface TodoListProps {
  todos: Todo[];
  onToggle: (id: number) => void;
}

const TodoList = ({ todos, onToggle }: TodoListProps) => {
  return (
    <ul className="list-group">
      {todos.map((todo) => (
        <TodoItem key={todo.id} todo={todo} onToggle={onToggle} />
      ))}
    </ul>
  );
};

export default TodoList;
