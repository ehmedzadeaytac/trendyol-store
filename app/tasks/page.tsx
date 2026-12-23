import TaskList from "@/components/TaskList";

export default function TasksPage() {
  return (
    <div className="max-w-2xl">
      <h1 className="text-4xl font-bold">Tasks</h1>
      <p className="mb-6 mt-2 text-gray-500">Project requirements for students.</p>
      <TaskList />
    </div>
  );
}
