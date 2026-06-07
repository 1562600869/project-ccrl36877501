import { Task, Project } from "./types";

export async function fetchTeamTasks(teamId: string): Promise<{ tasks: Task[]; error: string | null }> {
  const res = await fetch(`/api/teams/${teamId}/tasks`);
  if (!res.ok) {
    return { tasks: [], error: "Failed to load tasks" };
  }
  const tasks: Task[] = await res.json();
  return { tasks, error: null };
}

export async function fetchProjects(): Promise<{ projects: Project[]; error: string | null }> {
  const res = await fetch("/api/projects");
  if (!res.ok) {
    return { projects: [], error: "Failed to load projects" };
  }
  const projects: Project[] = await res.json();
  return { projects, error: null };
}
