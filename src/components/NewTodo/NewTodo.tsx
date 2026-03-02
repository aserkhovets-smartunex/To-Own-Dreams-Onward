import React, { useState } from 'react';
import StarRating from '../StarRating/StarRating';
import DeadlinePicker from '../DeadlinePicker/DeadlinePicker';
import './NewTodo.scss';

interface NewTodoProps {
  onAdd: (text: string, deadline?: string | null, importance?: number) => void;
}

const NewTodo: React.FC<NewTodoProps> = ({ onAdd }) => {
  const [text, setText] = useState('');
  const [deadline, setDeadline] = useState<string | null>(null);
  const [importance, setImportance] = useState(0);
  const [expanded, setExpanded] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim()) return;
    onAdd(text, deadline, importance);
    setText('');
    setDeadline(null);
    setImportance(0);
    setExpanded(false);
  };

  return (
    <form className="new-todo" onSubmit={handleSubmit}>
      <div className="new-todo__main">
        <input
          type="text"
          className="new-todo__input"
          placeholder="Що потрібно зробити? ✨"
          value={text}
          onChange={(e) => setText(e.target.value)}
          onFocus={() => setExpanded(true)}
        />
        <button
          type="submit"
          className="new-todo__submit"
          disabled={!text.trim()}
        >
          +
        </button>
      </div>

      {expanded && (
        <div className="new-todo__extras">
          <div className="new-todo__extra-item">
            <DeadlinePicker value={deadline} onChange={setDeadline} />
          </div>
          <div className="new-todo__extra-item">
            <span className="new-todo__label">Важливість:</span>
            <StarRating value={importance} onChange={setImportance} size="small" />
          </div>
        </div>
      )}
    </form>
  );
};

export default NewTodo;
