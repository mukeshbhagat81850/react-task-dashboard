import React, { useEffect, useState } from "react";

const TaskList = () => {
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem("tasks");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  if (!tasks.length) return <p className="mt-4 text-gray-500">No tasks yet.</p>;

  return (
    <div className="mt-4">
      {tasks.map((t, index) => (
        <div
          key={index}
          className="p-2 border-b flex justify-between items-center"
        >
          <span className={t.completed ? "line-through text-gray-500" : ""}>
            {t.text}
          </span>
        </div>
      ))}
    </div>
  );
};

export default TaskList;