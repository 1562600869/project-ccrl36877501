# ccrl36877501 - Coding Task

In `TeamBoard.tsx`, `fetchTeamTasks` returns `{tasks: Task[], error: string | null}`, but the component currently ignores `error` and doesn't handle loading state. Fix it to show a loading spinner, display errors (e.g., "Failed to load tasks"), and render an empty state when tasks is empty. Also, update `ProjectSelector.tsx` to show a "No projects found" message when the list is empty, and handle API failure gracefully.

## Requirements
- Language: TypeScript
- Type: 外部前端bug修复
- Please implement a complete solution in the appropriate files
- Create files in the src/ directory
- Make sure the code is runnable