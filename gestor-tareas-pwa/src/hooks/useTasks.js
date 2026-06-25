import { useEffect, useState } from "react";
import { auth } from "../firebase/firebaseConfig";

import {
  createTask,
  getTasks,
  getArchivedTasks,
  updateTask,
  archiveTask,
  restoreTask,
  deleteTask,
  startTimer,
  pauseTimer,
  finishTimer,
} from "../services/taskService";

export const useTasks = () => {
  const [tasks, setTasks] = useState([]);
  const [archivedTasks, setArchivedTasks] = useState([]);

  const user = auth.currentUser;

  // ==========================
  // Cargar tareas activas
  // ==========================

  const loadTasks = async () => {
    if (!user) return;

    const data = await getTasks(user.uid);

    setTasks(data);
  };

  // ==========================
  // Cargar tareas archivadas
  // ==========================

  const loadArchivedTasks = async () => {
    if (!user) return;

    const data = await getArchivedTasks(user.uid);

    setArchivedTasks(data);
  };

  useEffect(() => {
    if (user) {
      loadTasks();
      loadArchivedTasks();
    }
  }, [user]);

  // ==========================
  // Crear
  // ==========================

  const addTask = async (task) => {
    await createTask(user.uid, task);

    await loadTasks();
    await loadArchivedTasks();
  };

  // ==========================
  // Editar
  // ==========================

  const editTask = async (id, data) => {
    await updateTask(user.uid, id, data);

    await loadTasks();
    await loadArchivedTasks();
  };

  // ==========================
  // Archivar
  // ==========================

  const archiveCurrentTask = async (id) => {
    await archiveTask(user.uid, id);

    await loadTasks();
    await loadArchivedTasks();
  };

  // ==========================
  // Restaurar
  // ==========================

  const restoreCurrentTask = async (id) => {
    await restoreTask(user.uid, id);

    await loadTasks();
    await loadArchivedTasks();
  };

  // ==========================
  // Eliminar
  // ==========================

  const removeTask = async (id) => {
    await deleteTask(user.uid, id);

    await loadTasks();
    await loadArchivedTasks();
  };

  // ==========================
  // Iniciar cronómetro
  // ==========================

  const startCurrentTask = async (id) => {
    await startTimer(user.uid, id);

    await loadTasks();
    await loadArchivedTasks();
  };

  // ==========================
  // Pausar cronómetro
  // ==========================

  const pauseCurrentTask = async (id, timeSpent) => {
    await pauseTimer(user.uid, id, timeSpent);

    await loadTasks();
    await loadArchivedTasks();
  };

  // ==========================
  // Finalizar cronómetro
  // ==========================

  const finishCurrentTask = async (id, timeSpent) => {
    await finishTimer(user.uid, id, timeSpent);

    await loadTasks();
    await loadArchivedTasks();
  };

  return {
    tasks,
    archivedTasks,

    addTask,
    editTask,

    archiveCurrentTask,
    restoreCurrentTask,

    removeTask,

    startCurrentTask,
    pauseCurrentTask,
    finishCurrentTask,

    loadTasks,
    loadArchivedTasks,
  };
};