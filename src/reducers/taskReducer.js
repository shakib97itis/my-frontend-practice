export default function taskReducer(tasks, action) {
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
