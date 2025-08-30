
import { Task } from "./TasksContext";


export function createTask(description: string): Task {
  return {
    taskId: new Date().toISOString() + Math.random().toString(),
    description,
    isCompleted: false,
  };
}


export function toggleTaskStatus(tasks: Task[], id: string): Task[] {
  return tasks.map((task) =>
    task.taskId === id ? { ...task, isCompleted: !task.isCompleted } : task
  );
}

export function removeCompletedTasks(tasks: Task[]): Task[] {
  return tasks.filter((task) => !task.isCompleted);
}