import { createContext, useState, ReactNode } from "react";

export type Task = {
  taskId: string;
  description: string;
  isCompleted: boolean;
};

type TodoContextType = {
  tasks: Task[];
  addTask: (description: string) => void;
  removeCompletedTasks: () => void;
  toggleTaskStatus: (id: string) => void;
 
};

export const TodoContext = createContext<TodoContextType>({
  tasks: [],
  addTask: () => {},
  removeCompletedTasks: () => {},
  toggleTaskStatus: () => {},
});

type Props = {
  children: ReactNode;
};

export const TodoProvider = ({ children }: Props) => {
  const [tasks, setTasks] = useState<Task[]>([]);

  const addTask = (description: string) => {
    const newTask: Task = {
      taskId: new Date().toISOString() + Math.random().toString(),
      description,
      isCompleted: false,
    };
    setTasks((prev) => [...prev, newTask]);
  };

  const removeCompletedTasks = () => {
    setTasks((prev) => prev.filter((task) => !task.isCompleted));
  };
  const toggleTaskStatus = (id: string) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.taskId === id ? { ...task, isCompleted: !task.isCompleted } : task
      )
    );
  };
  const value: TodoContextType = {
    tasks,
    addTask,
    removeCompletedTasks,
    toggleTaskStatus,
  };

  return <TodoContext.Provider value={value}>{children}</TodoContext.Provider>;
};