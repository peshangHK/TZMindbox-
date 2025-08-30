import { useContext, useState } from "react";
import { TodoContext } from "../store/TasksContext";
import TextButtons from "./FilterButtons";
import classes from "./TaskList.module.css";
import ListItem from "./ListItem";

type HANDLESHOW = {
  all: boolean,
  active: boolean,
  completed: boolean,
}

function TaskList() {
  const { tasks, addTask, removeCompletedTasks } = useContext(TodoContext);
  const [description, setDescription] = useState("");
  const [handleShow, setHandleShow]= useState<HANDLESHOW>({
    all: true,
    active: false,
    completed: false,
  })

  const handleAddTask = () => {
    if (description.trim().length === 0) return;
    addTask(description);
    setDescription("");
  };
  function showHandler(type: keyof HANDLESHOW){
    setHandleShow({
      all: false,
      active: false,
      completed: false,
      [type] : true,
    }); 
  };
  const filteredTasks = tasks.filter((task) => {
    if (handleShow.active) return !task.isCompleted;
    if (handleShow.completed) return task.isCompleted;
    return true;
  });
  const reminingItems = tasks.filter((task) => !task.isCompleted).length;
  return (
    <div className={classes.rootContainer}>
      <h4>todos</h4>

      <div className={classes.inputContainer}>
        <input
          type="text"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="What needs to be done?"
        />
        <button onClick={handleAddTask}>Add Task</button>
      </div>
      
      <div className={classes.listContainer}>
        <ul style={{ listStyle: "none", padding: 0 }}>
          {
            filteredTasks.map((task) => (
            <ListItem key={task.taskId} task={task} id={task.taskId}/> ))
          }
        </ul>
      </div>
      {/* Filter Buttons */}
      <div className={classes.statusBarContainer}>
        <div className={classes.textContainer}>
          {reminingItems} items left
        </div>
        <div className={classes.textBtnsContainer}>
          <TextButtons onclick={() => showHandler("all")} name="All" 
             isActive={handleShow.all}/>
          <TextButtons onclick={() => showHandler("active")} name="Active" 
             isActive={handleShow.active}/>
          <TextButtons onclick={() => showHandler("completed")} name="Completed" 
             isActive={handleShow.completed}/>
        </div>
        <div className={classes.lastBtnContainer}>
          <TextButtons onclick={removeCompletedTasks} name="Clear Completed" 
         isActive={false} />
        </div>
      </div>
    </div>
  );
}

export default TaskList;