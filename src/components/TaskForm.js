import React, { useState } from "react";

function TaskForm({ addTask }) {

  const [task, setTask] = useState("");
  const [goalDays, setGoalDays] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (task.trim() === "" || goalDays.trim() === "") return;

    const days = parseInt(goalDays, 10);
    if (isNaN(days) || days <= 0) {
      alert("Please enter a valid number of days");
      return;
    }

    addTask(task, days);
    setTask("");
    setGoalDays("");
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Enter task name"
        value={task}
        onChange={(e) => setTask(e.target.value)}
      />

      <input
        type="number"
        placeholder="Goal (days)"
        value={goalDays}
        onChange={(e) => setGoalDays(e.target.value)}
        min="1"
      />

      <button type="submit">Add Task</button>
    </form>
  );
}

export default TaskForm;