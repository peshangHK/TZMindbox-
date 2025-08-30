import { useContext } from "react";
import { TodoContext, type Task } from "../store/TasksContext";
import classes from "./ListItem.module.css";

type ListItemProps = {
  task: Task;
  id: string;
};

function ListItem({ task, id }: ListItemProps) {
  const {toggleTaskStatus } = useContext(TodoContext);
  return (
    <li key={id}>
      <label>
        <input
        type="checkbox"
        checked={task.isCompleted}
        onChange={() => toggleTaskStatus(id)}
        className={classes.input}
        />
        <span
        style={{
          textDecoration: task.isCompleted ? "line-through" : "none",
        }}
        >
        {task.description}
        </span>
      </label>
    </li>
  );

}
export default ListItem;