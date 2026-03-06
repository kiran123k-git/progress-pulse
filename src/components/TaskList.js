import React from "react";

function TaskList({ tasks, deleteTask, toggleComplete, editTask }) {

  const handleEdit = (index, currentText) => {
    const newText = prompt("Edit your task:", currentText);
    if (newText !== null && newText.trim() !== "") {
      editTask(index, newText);
    }
  };

  if (tasks.length === 0) {
    return <p>No tasks yet</p>;
  }

  return (
    <ul>
      {tasks.map((task, index) => (
        <li key={index}>

          <input
            type="checkbox"
            checked={task.completed}
            onChange={() => toggleComplete(index)}
          />

          <span
            style={{
              marginLeft: "10px",
              textDecoration: task.completed ? "line-through" : "none",
              color: task.completed ? "gray" : "black"
            }}
          >
            {task.text}
          </span>

          <button onClick={() => handleEdit(index, task.text)}>
            Edit
          </button>

          <button onClick={() => deleteTask(index)}>
            Delete
          </button>

        </li>
      ))}
    </ul>
  );
}

export default TaskList;