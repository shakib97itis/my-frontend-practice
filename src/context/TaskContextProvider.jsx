import {useImmerReducer} from 'use-immer';
import TaskContext from './TaskContext';
import taskReducer from '../reducers/taskReducer';
import {initialTasks} from '../data/tasks';

export default function TaskContextProvider({children}) {
  const [tasks, dispatch] = useImmerReducer(taskReducer, initialTasks);

  const getNextId = (data) => {
    const maxId = data.reduce((prev, current) =>
      prev && prev.id > current.id ? prev.id : current.id,
    );

    return maxId + 1;
  };

  // handlers
  const handleAddTask = (text) => {
    dispatch({
      type: 'added',
      text,
      id: getNextId(tasks),
    });
  };

  const handleChangeTask = (task) => {
    dispatch({
      type: 'changed',
      task,
    });
  };

  const handleDeleteTask = (taskId) => {
    dispatch({
      type: 'deleted',
      id: taskId,
    });
  };

  return (
    <TaskContext.Provider
      value={{tasks, handleAddTask, handleChangeTask, handleDeleteTask}}
    >
      {children}
    </TaskContext.Provider>
  );
}
