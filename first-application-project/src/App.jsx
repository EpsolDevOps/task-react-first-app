import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useEffect, useState } from "react";

import './index.css'

function App() {
  const [taskTitle, setTaskTitle] = useState("");
  const [taskPriority, setTaskPriority] = useState("Medium");
  const [task, setTask] = useState([]);

  useEffect(() => {
    const savedTask = localStorage.getItem("tasks");
    if (savedTask) {
      setTask(JSON.parse(savedTask));
    }
  }, []
  );


  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(task));
  }, [task]
  );


  const handleAddTask = (e) => {
    e.preventDefault();
    if (taskTitle === "") {
      alert("Please enter the task title.");
      return;
    }

    const newTask = {
      id: Date.now(),
      title: taskTitle,
      priority: taskPriority
    };

    setTask([...task, newTask]);

    setTaskTitle("");
    setTaskPriority("Medium");
  }

  return (
    <div>
      <form className="task-form" onSubmit={handleAddTask}>
        <input type="text"
          placeholder="Enter the Task title"
          value={taskTitle}
          onChange={(e) => setTaskTitle(e.target.value)}
        />

        <select value={taskPriority}
          onChange={(e) => setTaskPriority(e.target.value)}
        >
          <option value="High"> High </option>
          <option value="Medium"> Medium </option>
          <option value="Low"> Low </option>
        </select>

        <button type="submit">Add Task</button>
      </form>


      <div className="task-list">
        {
          task.length === 0 ? (
            <p>No task available!</p>
          ) : (
            task.map((t) => (
              <div
                key={task.id}
              >

                <div>
                  <h4>{t.title} - {t.priority}</h4>
                </div>

              </div>
            )
            )
          )
        }

      </div>
    </div>
  )


}


export default App;
