import AddTask from './components/AddTask';
import TaskList from './components/TaskList';
import TaskContextProvider from './context/TaskContextProvider';

export default function App() {
  return (
    <TaskContextProvider>
      <h1>Prague itinerary</h1>

      <AddTask />

      <TaskList />
    </TaskContextProvider>
  );
}
