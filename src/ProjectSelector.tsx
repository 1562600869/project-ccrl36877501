import React, { useEffect, useState } from "react";
import { Project } from "./types";
import { fetchProjects } from "./api";

interface ProjectSelectorProps {
  onSelect: (projectId: string) => void;
}

export default function ProjectSelector({ onSelect }: ProjectSelectorProps) {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchProjects().then(({ projects, error }) => {
      setProjects(projects);
      setError(error);
      setLoading(false);
    });
  }, []);

  if (loading) {
    return <div className="spinner">Loading...</div>;
  }

  if (error) {
    return <div className="error">{error}</div>;
  }

  if (projects.length === 0) {
    return <div className="empty">No projects found</div>;
  }

  return (
    <select onChange={(e) => onSelect(e.target.value)} defaultValue="">
      <option value="" disabled>Select a project</option>
      {projects.map((p) => (
        <option key={p.id} value={p.id}>{p.name}</option>
      ))}
    </select>
  );
}
