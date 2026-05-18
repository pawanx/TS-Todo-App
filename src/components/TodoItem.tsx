import type { Todo } from "../types/Todo";

interface TodoItemProps {
  todo: Todo;
  onToggle: (id: number) => void;
}

const TodoItem = ({ todo, onToggle }: TodoItemProps) => {
  return (
    <li className="list-group-item">
      <input
        className="form-check-input"
        type="checkbox"
        checked={todo.completed}
        onChange={() => onToggle(todo.id)}
      />
      {"            "}
      {todo.text}

      {todo.completed && <span> - Done</span>}
    </li>
  );
};

export default TodoItem;
