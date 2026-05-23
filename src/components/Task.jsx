import {useState} from 'react';
import useTasks from '../hooks/useTasks';

export default function Task({task}) {
  const [isEditing, setIsEditing] = useState(false);
  const {handleChangeTask, handleDeleteTask} = useTasks();

  let taskContent;

  if (isEditing) {
    taskContent = (
      <>
        <input
          value={task.text}
          onChange={(e) => {
            handleChangeTask({
              ...task,
              text: e.target.value,
            });
          }}
        />
        <button onClick={() => setIsEditing(false)}>Save</button>
      </>
    );
  } else {
    taskContent = (
      <>
        {task.text}
        <button onClick={() => setIsEditing(true)}>Edit</button>
      </>
    );
  }

  return (
    <li>
      <label>
        <input
          type="checkbox"
          checked={task.done}
          onChange={(e) => {
            handleChangeTask({
              ...task,
              done: e.target.checked,
            });
          }}
        />

        {taskContent}

        <button onClick={() => handleDeleteTask(task.id)}>Delete</button>
      </label>
    </li>
  );
}
