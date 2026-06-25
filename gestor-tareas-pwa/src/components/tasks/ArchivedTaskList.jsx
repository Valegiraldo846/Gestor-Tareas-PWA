import ArchivedTaskCard from "./ArchivedTaskCard";

const ArchivedTaskList = ({
  tasks,
  onRestore,
  onDelete,
}) => {

  if (tasks.length === 0) {
    return (
      <p>No hay tareas archivadas.</p>
    );
  }

  return (
    <>
      {tasks.map((task) => (
        <ArchivedTaskCard
          key={task.id}
          task={task}
          onRestore={onRestore}
          onDelete={onDelete}
        />
      ))}
    </>
  );
};

export default ArchivedTaskList;