import { useEffect, useRef, useCallback } from 'react';
import type { Todo } from '../types';
import { toast } from 'react-toastify';

export function useDeadlineReminder(todos: Todo[]) {
  const notifiedIds = useRef<Set<string>>(new Set());

  const speakReminder = useCallback((text: string) => {
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'uk-UA';
      utterance.rate = 0.9;
      utterance.pitch = 1;
      utterance.volume = 0.7;
      window.speechSynthesis.speak(utterance);
    }
  }, []);

  useEffect(() => {
    const checkDeadlines = () => {
      const now = new Date();

      todos.forEach((todo) => {
        if (
          !todo.completed &&
          todo.deadline &&
          !notifiedIds.current.has(todo.id)
        ) {
          const deadline = new Date(todo.deadline);
          if (deadline < now) {
            notifiedIds.current.add(todo.id);

            toast.warn(`⏰ Дедлайн минув: "${todo.text}"`, {
              position: 'top-right',
              autoClose: 8000,
              hideProgressBar: false,
              closeOnClick: true,
              pauseOnHover: true,
              draggable: true,
              theme: 'colored',
              style: {
                background: '#F2C4CD',
                color: '#051F45',
                fontFamily: 'Muli, sans-serif',
              },
            });

            speakReminder(`Увага! Дедлайн минув для завдання: ${todo.text}`);
          }
        }
      });
    };

    checkDeadlines();
    const interval = setInterval(checkDeadlines, 30000); // check every 30s

    return () => clearInterval(interval);
  }, [todos, speakReminder]);
}
