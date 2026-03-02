import React, { useCallback } from 'react';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import { useTodos } from './hooks/useTodos';
import { useStars } from './hooks/useStars';
import { usePrediction } from './hooks/usePrediction';
import { useDeadlineReminder } from './hooks/useDeadlineReminder';

import NewTodo from './components/NewTodo/NewTodo';
import TodoList from './components/TodoList/TodoList';
import SearchBar from './components/SearchBar/SearchBar';
import FilterBar from './components/FilterBar/FilterBar';
import StarsDisplay from './components/StarsDisplay/StarsDisplay';
import Loading from './components/Loading/Loading';
import ErrorDisplay from './components/ErrorDisplay/ErrorDisplay';
import PredictionPopup from './components/PredictionPopup/PredictionPopup';
import Congratulation from './components/Congratulation/Congratulation';

import './App.scss';

const App: React.FC = () => {
  const {
    todos,
    filteredTodos,
    filter,
    setFilter,
    searchQuery,
    setSearchQuery,
    isLoading,
    error,
    setError,
    addTodo,
    editTodo,
    deleteTodo,
    toggleTodo,
    clearCompleted,
    counts,
  } = useTodos();

  const { totalStars, shouldCelebrate, currentMilestone, dismissCelebration } =
    useStars(todos);

  const { showPrediction, currentPrediction, triggerPrediction, dismissPrediction } =
    usePrediction();

  useDeadlineReminder(todos);

  const handleToggle = useCallback(
    (id: string) => {
      const todo = todos.find((t) => t.id === id);
      if (todo && !todo.completed) {
        // About to complete - trigger prediction
        triggerPrediction();
      }
      toggleTodo(id);
    },
    [todos, toggleTodo, triggerPrediction]
  );

  return (
    <div className="app">
      <div className="app__container">
        {/* Header */}
        <header className="app__header">
          <div className="app__header-left">
            <h1 className="app__title">To Own Dreams Onward</h1>
            <p className="app__subtitle">Крок за кроком до мрії 💕</p>
          </div>
          <div className="app__header-right">
            <StarsDisplay totalStars={totalStars} />
          </div>
        </header>

        {/* Add todo */}
        <section className="app__section">
          <NewTodo onAdd={addTodo} />
        </section>

        {/* Search & Filter */}
        <section className="app__section app__controls">
          <SearchBar value={searchQuery} onChange={setSearchQuery} />
          <FilterBar current={filter} onChange={setFilter} counts={counts} />
        </section>

        {/* Error */}
        {error && (
          <ErrorDisplay message={error} onDismiss={() => setError(null)} />
        )}

        {/* Loading */}
        {isLoading && <Loading />}

        {/* Todo list */}
        <section className="app__section">
          <TodoList
            todos={filteredTodos}
            onToggle={handleToggle}
            onDelete={deleteTodo}
            onEdit={editTodo}
          />
        </section>

        {/* Clear completed */}
        {counts.completed > 0 && (
          <div className="app__footer">
            <button className="app__clear-btn" onClick={clearCompleted}>
              🧹 Очистити виконані ({counts.completed})
            </button>
          </div>
        )}
      </div>

      {/* Popups */}
      <PredictionPopup
        message={currentPrediction}
        show={showPrediction}
        onClose={dismissPrediction}
      />

      <Congratulation
        milestone={currentMilestone}
        show={shouldCelebrate}
        onClose={dismissCelebration}
      />

      <ToastContainer
        position="top-right"
        autoClose={6000}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="colored"
      />
    </div>
  );
};

export default App;
