import React, { useEffect, useState } from "react";
import { Task } from "./types";
import { fetchTeamTasks } from "./api";

interface TeamBoardProps {
  teamId: string;
}

export default function TeamBoard({ teamId }: TeamBoardProps) {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setLoading(true);
    setError(null);
    fetchTeamTasks(teamId).then(({ tasks, error }) => {
      setTasks(tasks);
      setError(error);
      setLoading(false);
    });
  }, [teamId]);

  if (loading) {
    return <div className="spinner">Loading...</div>;
  }

  if (error) {
    return <div className="error">{error}</div>;
  }

  if (tasks.length === 0) {
    return <div className="empty">No tasks found</div>;
  }

  return (
    <div className="team-board">
      <h2>Team Tasks</h2>
      <ul>
        {tasks.map((task) => (
          <li key={task.id}>
            <strong>{task.title}</strong> — {task.assignee} [{task.status}]
          </li>
        ))}
      </ul>
    </div>
  );
}
