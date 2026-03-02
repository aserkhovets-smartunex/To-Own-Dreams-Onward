import React from 'react';
import type { Todo } from '../../types';
import TodoItem from '../TodoItem/TodoItem';
import './TodoList.scss';

interface TodoListProps {
  todos: Todo[];
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onEdit: (id: string, text: string, deadline?: string | null, importance?: number) => void;
}

const TodoList: React.FC<TodoListProps> = ({ todos, onToggle, onDelete, onEdit }) => {
  if (todos.length === 0) {
    return (
      <div className="todo-list__empty">
        <span className="todo-list__empty-icon">📝</span>
        <p className="todo-list__empty-text">
          Поки що тут порожньо...<br />
          Додай своє перше завдання!
        </p>
      </div>
    );
  }

  return (
    <div className="todo-list">
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onToggle={onToggle}
          onDelete={onDelete}
          onEdit={onEdit}
        />
      ))}
    </div>
  );
};

export default TodoList;
