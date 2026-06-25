import TaskCard from "./TaskCard";

const TaskList = ({
  tasks,
  onUpdate,
  onArchive,

  // ===== CRONÓMETRO =====
  onStart,
  onPause,
  onFinish,
}) => {
  if (tasks.length === 0) {
    return <p>No hay tareas activas.</p>;
  }

  return (
    <>
      {tasks.map((task) => (
        <TaskCard
          key={task.id}
          task={task}
          onUpdate={onUpdate}
          onArchive={onArchive}
          // ===== CRONÓMETRO =====
          onStart={onStart}
          onPause={onPause}
          onFinish={onFinish}
        />
      ))}
    </>
  );
};

export default TaskList;
