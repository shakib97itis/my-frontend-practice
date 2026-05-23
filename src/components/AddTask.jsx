import {useState} from 'react';
import useTasks from '../hooks/useTasks';

export default function AddTask() {
  const [text, setText] = useState('');
  const {handleAddTask} = useTasks();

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
