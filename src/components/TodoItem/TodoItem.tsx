import React, { useState } from 'react';
import dayjs from 'dayjs';
import relativeTime from 'dayjs/plugin/relativeTime';
import 'dayjs/locale/uk';
import type { Todo } from '../../types';
import StarRating from '../StarRating/StarRating';
import DeadlinePicker from '../DeadlinePicker/DeadlinePicker';
import './TodoItem.scss';

dayjs.extend(relativeTime);
dayjs.locale('uk');

interface TodoItemProps {
  todo: Todo;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onEdit: (id: string, text: string, deadline?: string | null, importance?: number) => void;
}

const TodoItem: React.FC<TodoItemProps> = ({ todo, onToggle, onDelete, onEdit }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);
  const [editDeadline, setEditDeadline] = useState<string | null>(todo.deadline || null);
  const [editImportance, setEditImportance] = useState(todo.importance);

  const isOverdue =
    !todo.completed && todo.deadline && new Date(todo.deadline) < new Date();

  const handleSave = () => {
    if (editText.trim()) {
      onEdit(todo.id, editText, editDeadline, editImportance);
      setIsEditing(false);
    }
  };

  const handleCancel = () => {
    setEditText(todo.text);
    setEditDeadline(todo.deadline || null);
    setEditImportance(todo.importance);
    setIsEditing(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') handleSave();
    if (e.key === 'Escape') handleCancel();
  };

  return (
    <div
      className={`todo-item ${todo.completed ? 'todo-item--completed' : ''} ${isOverdue ? 'todo-item--overdue' : ''}`}
    >
      {isEditing ? (
        <div className="todo-item__edit">
          <input
            type="text"
            className="todo-item__edit-input"
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
            onKeyDown={handleKeyDown}
            autoFocus
          />
          <div className="todo-item__edit-extras">
            <DeadlinePicker value={editDeadline} onChange={setEditDeadline} />
            <div className="todo-item__edit-stars">
              <StarRating value={editImportance} onChange={setEditImportance} size="small" />
            </div>
          </div>
          <div className="todo-item__edit-actions">
            <button className="todo-item__save" onClick={handleSave}>
              ✓
            </button>
            <button className="todo-item__cancel" onClick={handleCancel}>
              ✕
            </button>
          </div>
        </div>
      ) : (
        <>
          <button
            className={`todo-item__checkbox ${todo.completed ? 'todo-item__checkbox--checked' : ''}`}
            onClick={() => onToggle(todo.id)}
            aria-label={todo.completed ? 'Mark incomplete' : 'Mark complete'}
          >
            {todo.completed ? '✓' : ''}
          </button>

          <div className="todo-item__content">
            <span className="todo-item__text">{todo.text}</span>
            <div className="todo-item__meta">
              {todo.deadline && (
                <span
                  className={`todo-item__deadline ${isOverdue ? 'todo-item__deadline--overdue' : ''}`}
                >
                  📅 {dayjs(todo.deadline).format('DD.MM.YYYY HH:mm')}
                  {isOverdue && ' (прострочено!)'}
                </span>
              )}
              {todo.importance > 0 && (
                <span className="todo-item__stars">
                  {'★'.repeat(todo.importance)}
                </span>
              )}
            </div>
          </div>

          <div className="todo-item__actions">
            <button
              className="todo-item__btn todo-item__btn--edit"
              onClick={() => setIsEditing(true)}
              title="Редагувати"
            >
              ✏️
            </button>
            <button
              className="todo-item__btn todo-item__btn--delete"
              onClick={() => onDelete(todo.id)}
              title="Видалити"
            >
              🗑️
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default TodoItem;
