import './App.css';
import { TodoProvider } from './store/TasksContext';
import TaskList from './components/TaskList';
function App() {
  return (
    <TodoProvider>
      <TaskList />
    </TodoProvider>
  );
}

export default App;
