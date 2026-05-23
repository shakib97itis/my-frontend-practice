import {createContext, useContext} from 'react';
export const TaskContext = createContext(null);
export const TaskDispatchContext = createContext(null);

export function useTasks() {
  return useContext(TaskContext);
}

export function useTasksDispatch() {
  return useContext(TaskDispatchContext);
}

export function taskReducer(tasks, action) {
  switch (action.type) {
    case 'added': {
      tasks.push({
        id: action.id,
        text: action.text,
        done: false,
      });
      break;
    }
    case 'changed': {
      const taskIndex = tasks.findIndex((t) => t.id === action.task.id);
      tasks[taskIndex] = action.task;
      break;
    }
    case 'deleted': {
      return tasks.filter((t) => t.id !== action.id);
    }

    default: {
      throw Error(`No action matched with ${action.type}`);
    }
  }
}
