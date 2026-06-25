import {
  StatsContainer,
  StatCard,
  StatIcon,
  StatNumber,
  StatTitle,
} from "../../styles/DashboardStatsStyles";

const DashboardStats = ({ tasks, archivedTasks }) => {
  const totalTasks = tasks.length + archivedTasks.length;

  const pendingTasks = tasks.filter(
    (task) => task.status === "Pendiente",
  ).length;

  const completedTasks = tasks.filter(
    (task) => task.status === "Completada",
  ).length;

  const archived = archivedTasks.length;

  return (
    <StatsContainer>
      <StatCard>
        <StatIcon>📋</StatIcon>

        <StatNumber>{totalTasks}</StatNumber>

        <StatTitle>Total de tareas</StatTitle>
      </StatCard>

      <StatCard>
        <StatIcon>⏳</StatIcon>

        <StatNumber>{pendingTasks}</StatNumber>

        <StatTitle>Pendientes</StatTitle>
      </StatCard>

      <StatCard>
        <StatIcon>✅</StatIcon>

        <StatNumber>{completedTasks}</StatNumber>

        <StatTitle>Completadas</StatTitle>
      </StatCard>

      <StatCard>
        <StatIcon>📦</StatIcon>

        <StatNumber>{archived}</StatNumber>

        <StatTitle>Archivadas</StatTitle>
      </StatCard>
    </StatsContainer>
  );
};

export default DashboardStats;
