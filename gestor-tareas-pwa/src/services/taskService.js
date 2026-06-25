import {
  collection,
  addDoc,
  getDocs,
  updateDoc,
  deleteDoc,
  doc,
  serverTimestamp,
  query,
  where,
} from "firebase/firestore";

import { db } from "../firebase/firebaseConfig";

/* ===========================
   CREAR TAREA
=========================== */

export const createTask = async (uid, task) => {
  const tasksRef = collection(db, "users", uid, "tasks");

  return await addDoc(tasksRef, {
    ...task,
    archived: false,
    createdAt: serverTimestamp(),
  });
};

/* ===========================
   OBTENER TAREAS ACTIVAS
=========================== */

export const getTasks = async (uid) => {
  const tasksRef = collection(db, "users", uid, "tasks");

  const q = query(tasksRef, where("archived", "==", false));

  const snapshot = await getDocs(q);

  return snapshot.docs.map((document) => ({
    id: document.id,
    ...document.data(),
  }));
};

/* ===========================
   OBTENER TAREAS ARCHIVADAS
=========================== */

export const getArchivedTasks = async (uid) => {
  const tasksRef = collection(db, "users", uid, "tasks");

  const q = query(tasksRef, where("archived", "==", true));

  const snapshot = await getDocs(q);

  return snapshot.docs.map((document) => ({
    id: document.id,
    ...document.data(),
  }));
};

/* ===========================
   EDITAR TAREA
=========================== */

export const updateTask = async (uid, taskId, data) => {
  const taskRef = doc(db, "users", uid, "tasks", taskId);

  return await updateDoc(taskRef, data);
};

/* ===========================
   ARCHIVAR
=========================== */

export const archiveTask = async (uid, taskId) => {
  const taskRef = doc(db, "users", uid, "tasks", taskId);

  return await updateDoc(taskRef, {
    archived: true,
  });
};

/* ===========================
   RESTAURAR
=========================== */

export const restoreTask = async (uid, taskId) => {
  const taskRef = doc(db, "users", uid, "tasks", taskId);

  return await updateDoc(taskRef, {
    archived: false,
  });
};

/* ===========================
   ELIMINAR DEFINITIVO
=========================== */

export const deleteTask = async (uid, taskId) => {
  const taskRef = doc(db, "users", uid, "tasks", taskId);

  return await deleteDoc(taskRef);
};

/* ===========================
   ===== CRONÓMETRO =====
=========================== */

/**
 * Inicia el cronómetro
 */
export const startTimer = async (uid, taskId) => {
  const taskRef = doc(db, "users", uid, "tasks", taskId);

  return await updateDoc(taskRef, {
    isRunning: true,
    startedAt: Date.now(),
  });
};

/**
 * Pausa el cronómetro
 */
export const pauseTimer = async (uid, taskId, timeSpent) => {
  const taskRef = doc(db, "users", uid, "tasks", taskId);

  return await updateDoc(taskRef, {
    isRunning: false,
    startedAt: null,
    timeSpent,
  });
};

/**
 * Finaliza el cronómetro
 */
export const finishTimer = async (uid, taskId, timeSpent) => {
  const taskRef = doc(db, "users", uid, "tasks", taskId);

  return await updateDoc(taskRef, {
    isRunning: false,
    startedAt: null,
    timeSpent,
    status: "Completada",
  });
};