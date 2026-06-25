import Swal from "sweetalert2";

import TaskTimer from "./TaskTimer";

import {
  Card,
  CardTitle,
  CardText,
  CardInfo,
  ButtonGroup,
  PrimaryButton,
  SecondaryButton,
} from "../../styles/TaskCardStyles";

const TaskCard = ({
  task,
  onUpdate,
  onArchive,

  // ===== CRONÓMETRO =====
  onStart,
  onPause,
  onFinish,
}) => {
  const handleEdit = async () => {
    const { value: formValues } = await Swal.fire({
      title: "Editar tarea",
      html: `
        <input
          id="swal-title"
          class="swal2-input"
          value="${task.title}"
        >

        <textarea
          id="swal-description"
          class="swal2-textarea"
        >${task.description}</textarea>

        <input
          id="swal-time"
          class="swal2-input"
          type="number"
          value="${task.estimatedTime}"
        >

        <select
          id="swal-status"
          class="swal2-select"
        >
          <option value="Pendiente"
          ${task.status === "Pendiente" ? "selected" : ""}>
            Pendiente
          </option>

          <option value="En proceso"
          ${task.status === "En proceso" ? "selected" : ""}>
            En proceso
          </option>

          <option value="Completada"
          ${task.status === "Completada" ? "selected" : ""}>
            Completada
          </option>

        </select>
      `,
      showCancelButton: true,
      confirmButtonText: "Guardar",

      preConfirm: () => {
        const title = document.getElementById("swal-title").value.trim();

        if (!title) {
          Swal.showValidationMessage("Ingrese un nombre.");

          return false;
        }

        return {
          title,

          description: document.getElementById("swal-description").value,

          estimatedTime: document.getElementById("swal-time").value,

          status: document.getElementById("swal-status").value,
        };
      },
    });

    if (formValues) {
      await onUpdate(task.id, formValues);

      Swal.fire({
        icon: "success",
        title: "Tarea actualizada",
        timer: 1200,
        showConfirmButton: false,
      });
    }
  };

  const handleArchive = () => {
    Swal.fire({
      title: "¿Archivar tarea?",
      text: "La tarea se moverá a archivadas.",
      icon: "question",
      showCancelButton: true,
      confirmButtonText: "Archivar",
    }).then(async (result) => {
      if (result.isConfirmed) {
        await onArchive(task.id);

        Swal.fire({
          icon: "success",
          title: "Tarea archivada",
          timer: 1200,
          showConfirmButton: false,
        });
      }
    });
  };

  return (
    <Card>
      <CardTitle>{task.title}</CardTitle>

      <CardText>{task.description}</CardText>

      <CardInfo>
        <strong>Tiempo estimado:</strong> {task.estimatedTime} min
      </CardInfo>

      <CardInfo>
        <strong>Estado:</strong> {task.status}
      </CardInfo>

      {/* ===== CRONÓMETRO ===== */}

      <TaskTimer
        task={task}
        onStart={onStart}
        onPause={onPause}
        onFinish={onFinish}
      />

      {/* ===== EVIDENCIA ===== */}

      {task.fileUrl && (
        <>
          <CardInfo
            style={{
              marginTop: "20px",
              fontWeight: "bold",
            }}
          >
            📎 Evidencia
          </CardInfo>

          {task.fileType === "image" ? (
            <img
              src={task.fileUrl}
              alt="Evidencia"
              style={{
                width: "100%",
                maxHeight: "250px",
                objectFit: "cover",
                borderRadius: "10px",
                marginTop: "10px",
                border: "1px solid #4b5563",
              }}
            />
          ) : (
            <a
              href={task.fileUrl}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: "inline-block",
                marginTop: "10px",
                color: "#60a5fa",
                textDecoration: "none",
                fontWeight: "bold",
              }}
            >
              📄 Ver PDF
            </a>
          )}
        </>
      )}

      <ButtonGroup>
        <PrimaryButton onClick={handleEdit}>✏️ Editar</PrimaryButton>

        <SecondaryButton onClick={handleArchive}>📦 Archivar</SecondaryButton>
      </ButtonGroup>
    </Card>
  );
};

export default TaskCard;
