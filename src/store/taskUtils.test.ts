
import { createTask, toggleTaskStatus, removeCompletedTasks } from "./TaskUtils";
import { Task } from "./TasksContext";

describe("taskUtils", () => {
  it("creates a new task with description", () => {
    const task = createTask("Test task");
    expect(task.description).toBe("Test task");
    expect(task.isCompleted).toBe(false);
    expect(task.taskId).toBeDefined();
  });

  const sampleTasks: Task[] = [
    { taskId: "1", description: "Task 1", isCompleted: false },
    { taskId: "2", description: "Task 2", isCompleted: true },
  ];

  it("toggles a task status", () => {
    const result = toggleTaskStatus(sampleTasks, "1");
    expect(result.find((t) => t.taskId === "1")?.isCompleted).toBe(true);
  });

  it("removes completed tasks", () => {
    const result = removeCompletedTasks(sampleTasks);
    expect(result.length).toBe(1);
    expect(result[0].taskId).toBe("1");
  });
});
