import React, { useState, useEffect } from "react";

const TaskForm = () => {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem("tasks");
    return savedTasks ? JSON.parse(savedTasks) : [];
  });

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const handleAddTask = () => {
    if (!task.trim()) return;
    setTasks([...tasks, { text: task, completed: false }]);
    setTask("");
  };

  const handleDelete = (index) => {
    setTasks(tasks.filter((_, i) => i !== index));
  };

  const handleToggle = (index) => {
    setTasks(
      tasks.map((t, i) =>
        i === index ? { ...t, completed: !t.completed } : t
      )
    );
  };

  return (
    <div>
      <div className="mt-6 flex flex-col sm:flex-row gap-3">
        <input
          type="text"
          placeholder="Enter your task"
          value={task}
          onChange={(e) => setTask(e.target.value)}
          className="border rounded-lg px-4 py-2 flex-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <button
          onClick={handleAddTask}
          className="bg-blue-600 text-white px-7 py-2 rounded-lg hover:bg-blue-700 transition duration-300 ease-in-out"
        >
          Add Task
        </button>
      </div>
      <div className="mt-6">
        {tasks.map((t, index) => (
          <div
            key={index}
            className="p-3 bg-gray-300 rounded-lg mb-2 flex justify-between items-center"
          >
            <span className={t.completed ? "line-through text-gray-500" : ""}>
              {t.text}
            </span>
            <div className="flex gap-2">
              <button
                onClick={() => handleToggle(index)}
                className="bg-green-500 text-white px-3 py-1 rounded"
              >
                Complete
              </button>
              <button
                onClick={() => handleDelete(index)}
                className="bg-red-500 text-white px-3 py-1 rounded"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TaskForm;