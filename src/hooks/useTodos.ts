import { useState, useCallback, useMemo } from 'react';
import { v4 as uuidv4 } from 'uuid';
import type { Todo, FilterType } from '../types';
import { useLocalStorage } from './useLocalStorage';

export function useTodos() {
  const [todos, setTodos] = useLocalStorage<Todo[]>('todos', []);
  const [filter, setFilter] = useState<FilterType>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const addTodo = useCallback(
    (text: string, deadline?: string | null, importance: number = 0) => {
      try {
        setIsLoading(true);
        const newTodo: Todo = {
          id: uuidv4(),
          text: text.trim(),
          completed: false,
          createdAt: new Date().toISOString(),
          deadline: deadline || null,
          importance,
        };
        setTodos((prev) => [newTodo, ...prev]);
        setError(null);
      } catch (e) {
        setError('Не вдалося додати завдання. Спробуйте ще раз.');
      } finally {
        setIsLoading(false);
      }
    },
    [setTodos]
  );

  const editTodo = useCallback(
    (id: string, text: string, deadline?: string | null, importance?: number) => {
      try {
        setTodos((prev) =>
          prev.map((todo) =>
            todo.id === id
              ? {
                ...todo,
                text: text.trim(),
                deadline: deadline !== undefined ? deadline : todo.deadline,
                importance: importance !== undefined ? importance : todo.importance,
              }
              : todo
          )
        );
        setError(null);
      } catch (e) {
        setError('Не вдалося редагувати завдання.');
      }
    },
    [setTodos]
  );

  const deleteTodo = useCallback(
    (id: string) => {
      try {
        setTodos((prev) => prev.filter((todo) => todo.id !== id));
        setError(null);
      } catch (e) {
        setError('Не вдалося видалити завдання.');
      }
    },
    [setTodos]
  );

  const toggleTodo = useCallback(
    (id: string) => {
      setTodos((prev) =>
        prev.map((todo) =>
          todo.id === id ? { ...todo, completed: !todo.completed } : todo
        )
      );
    },
    [setTodos]
  );

  const clearCompleted = useCallback(() => {
    setTodos((prev) => prev.filter((todo) => !todo.completed));
  }, [setTodos]);

  const filteredTodos = useMemo(() => {
    let result = todos;

    // Search filter
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase().trim();
      result = result.filter((todo) =>
        todo.text.toLowerCase().includes(query)
      );
    }

    // Status filter
    switch (filter) {
      case 'active':
        result = result.filter((todo) => !todo.completed);
        break;
      case 'completed':
        result = result.filter((todo) => todo.completed);
        break;
      case 'overdue':
        result = result.filter(
          (todo) =>
            !todo.completed &&
            todo.deadline &&
            new Date(todo.deadline) < new Date()
        );
        break;
    }

    return result;
  }, [todos, filter, searchQuery]);

  const counts = useMemo(
    () => ({
      all: todos.length,
      active: todos.filter((t) => !t.completed).length,
      completed: todos.filter((t) => t.completed).length,
      overdue: todos.filter(
        (t) => !t.completed && t.deadline && new Date(t.deadline) < new Date()
      ).length,
    }),
    [todos]
  );

  return {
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
  };
}
