import { useTasks } from "../hooks/useTasks";

import TaskForm from "../components/tasks/TaskForm";
import TaskList from "../components/tasks/TaskList";
import ArchivedTaskList from "../components/tasks/ArchivedTaskList";
import ReportExport from "../components/tasks/ReportExport";
import DashboardStats from "../components/dashboard/DashboardStats";

import { logoutUser } from "../services/authService";

import {
  DashboardContainer,
  DashboardTitle,
  DashboardSubtitle,
  LogoutContainer,
  Section,
  SectionTitle,
  Divider,
} from "../styles/DashboardStyles";

const Dashboard = () => {

  const {
    tasks,
    archivedTasks,

    addTask,
    editTask,

    archiveCurrentTask,
    restoreCurrentTask,

    removeTask,

    // ==========================
    // CRONÓMETRO
    // ==========================
    startCurrentTask,
    pauseCurrentTask,
    finishCurrentTask,

  } = useTasks();

  return (

    <DashboardContainer>

      <DashboardTitle>
        🌱 Gestor de Tareas PWA
      </DashboardTitle>

      <DashboardSubtitle>
        Organiza, controla y realiza el seguimiento de tus tareas desde cualquier
        dispositivo.
      </DashboardSubtitle>

      <LogoutContainer>

        <button onClick={logoutUser}>
          🚪 Cerrar sesión
        </button>

      </LogoutContainer>

      {/* ================= ESTADÍSTICAS ================= */}

      <DashboardStats
        tasks={tasks}
        archivedTasks={archivedTasks}
      />

      <Divider />

      {/* ================= NUEVA TAREA ================= */}

      <Section>

        <SectionTitle>
          ➕ Nueva tarea
        </SectionTitle>

        <TaskForm
          addTask={addTask}
        />

      </Section>

      <Divider />

      {/* ================= REPORTES ================= */}

      <Section>

        <SectionTitle>
          📊 Reportes
        </SectionTitle>

        <ReportExport
          tasks={[
            ...tasks,
            ...archivedTasks,
          ]}
        />

      </Section>

      <Divider />

      {/* ================= TAREAS ACTIVAS ================= */}

      <Section>

        <SectionTitle>
          📋 Tareas activas
        </SectionTitle>

        <TaskList
          tasks={tasks}

          onUpdate={editTask}
          onArchive={archiveCurrentTask}

          onStart={startCurrentTask}
          onPause={pauseCurrentTask}
          onFinish={finishCurrentTask}
        />

      </Section>

      <Divider />

      {/* ================= TAREAS ARCHIVADAS ================= */}

      <Section>

        <SectionTitle>
          📦 Tareas archivadas
        </SectionTitle>

        <ArchivedTaskList
          tasks={archivedTasks}
          onRestore={restoreCurrentTask}
          onDelete={removeTask}
        />

      </Section>

    </DashboardContainer>

  );

};

export default Dashboard;