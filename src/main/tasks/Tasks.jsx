import React, { useState, useEffect } from "react";

const TaskBoard = () => {
  const [tasks, setTasks] = useState([
    { id: 1, title: "coding", time: 1200, status: "To Do" }, // Time in seconds
    { id: 2, title: "Homework", time: 600, status: "In Progress" },
    { id: 3, title: "Clean", time: 900, status: "Done" },
  ]);
// User needs to be able to add tasks functionality
  const statuses = ["To Do", "In Progress", "Done"];

  // Timer logic
  useEffect(() => {
    const interval = setInterval(() => {
      setTasks((prevTasks) =>
        prevTasks.map((task) =>
          task.status === "In Progress" && task.time > 0
            ? { ...task, time: task.time - 1 }
            : task
        )
      );
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const moveTask = (id, direction) => {
    setTasks((prevTasks) =>
      prevTasks.map((task) =>
        task.id === id
          ? {
              ...task,
              status:
                statuses[
                  Math.max(
                    0,
                    Math.min(statuses.indexOf(task.status) + direction, statuses.length - 1)
                  )
                ],
            }
          : task
      )
    );
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs < 10 ? "0" : ""}${secs}`;
  };

  return (
    <div style={{ display: "flex", gap: "20px" }}>
      {statuses.map((status) => (
        <div key={status} style={{ flex: 1, border: "1px solid #ccc", padding: "10px" }}>
          <h3>{status}</h3>
          {tasks
            .filter((task) => task.status === status)
            .map((task) => (
              <div
                key={task.id}
                style={{
                  border: "1px solid #ddd",
                  padding: "10px",
                  marginBottom: "10px",
                  borderRadius: "5px",
                }}
              >
                <h4>{task.title}</h4>
                <p>Time Left: {formatTime(task.time)}</p>
                <div>
                  <button 
                    onClick={() => moveTask(task.id, -1)}
                    disabled={status === "To Do"}
                    style={{backgroundColor: '#e0a4b0', border: 'none', borderRadius: '5px', padding: '5px 10px', marginRight: '5px'}}
                  >
                    Move Back
                  </button>
                  <button
                    onClick={() => moveTask(task.id, 1)}
                    disabled={status === "Done"}
                  >
                    Move Forward
                  </button>
                  <button >
                    Restart
                  </button>
                  <button onClick={() => delete(tasks.id)}>
                    Delete
                  </button>
                </div>
              </div>
            ))}
        </div>
      ))}
    </div>
  );
};

export default TaskBoard;
