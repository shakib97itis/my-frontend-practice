import {useState} from 'react';
import {useTasksDispatch} from '../context/TaskContext';

export default function AddTask() {
  const [text, setText] = useState('');
  const {handleAddTask} = useTasksDispatch();

  const handleChangeText = (e) => {
    setText(e.target.value);
  };

  return (
    <>
      <input placeholder="Add task" value={text} onChange={handleChangeText} />
      <button
        onClick={() => {
          setText('');
          handleAddTask(text);
        }}
      >
        Add
      </button>
    </>
  );
}
