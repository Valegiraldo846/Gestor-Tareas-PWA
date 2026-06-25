import Swal from "sweetalert2";

import {
  Card,
  CardTitle,
  CardText,
  CardInfo,
  ButtonGroup,
  PrimaryButton,
  SecondaryButton,
} from "../../styles/TaskCardStyles";

const ArchivedTaskCard = ({
  task,
  onRestore,
  onDelete,
}) => {

  const handleRestore = () => {
    Swal.fire({
      title: "¿Restaurar tarea?",
      text: "La tarea volverá a la lista de tareas activas.",
      icon: "question",
      showCancelButton: true,
      confirmButtonText: "Restaurar",
      cancelButtonText: "Cancelar",
    }).then(async (result) => {

      if (result.isConfirmed) {

        await onRestore(task.id);

        Swal.fire({
          icon: "success",
          title: "Tarea restaurada",
          timer: 1200,
          showConfirmButton: false,
        });

      }

    });
  };

  const handleDelete = () => {
    Swal.fire({
      title: "¿Eliminar definitivamente?",
      text: "Esta acción no se puede deshacer.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Eliminar",
      cancelButtonText: "Cancelar",
    }).then(async (result) => {

      if (result.isConfirmed) {

        await onDelete(task.id);

        Swal.fire({
          icon: "success",
          title: "Tarea eliminada",
          timer: 1200,
          showConfirmButton: false,
        });

      }

    });
  };

  return (

    <Card>

      <CardTitle>
        {task.title}
      </CardTitle>

      <CardText>
        {task.description}
      </CardText>

      <CardInfo>
        <strong>Tiempo:</strong> {task.estimatedTime} min
      </CardInfo>

      <CardInfo>
        <strong>Estado:</strong> {task.status}
      </CardInfo>

      {/* ===== EVIDENCIA ===== */}

      {task.fileUrl && (
        <>
          <CardInfo
            style={{
              marginTop: "15px",
              fontWeight: "bold",
            }}
          >
            Evidencia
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

      {/* ===================== */}

      <ButtonGroup>

        <PrimaryButton
          onClick={handleRestore}
        >
          🔄 Restaurar
        </PrimaryButton>

        <SecondaryButton
          onClick={handleDelete}
        >
          🗑️ Eliminar
        </SecondaryButton>

      </ButtonGroup>

    </Card>

  );

};

export default ArchivedTaskCard;