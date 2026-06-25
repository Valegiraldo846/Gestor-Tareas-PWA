import { useState } from "react";
import Swal from "sweetalert2";

import { subirArchivo } from "../../services/cloudinaryService";

import {
  FormContainer,
  FormTitle,
  Input,
  TextArea,
  SubmitButton,
  Label,
  FileInput,
} from "../../styles/TaskFormStyles";

const TaskForm = ({ addTask }) => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [estimatedTime, setEstimatedTime] = useState("");
  const [file, setFile] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (title.trim() === "") {
      Swal.fire({
        icon: "warning",
        title: "Nombre obligatorio",
        text: "Debe ingresar el nombre de la tarea.",
      });
      return;
    }

    try {
      let fileUrl = "";
      let fileType = "";

      if (file) {
        Swal.fire({
          title: "Subiendo archivo...",
          text: "Espere un momento.",
          allowOutsideClick: false,
          didOpen: () => {
            Swal.showLoading();
          },
        });

        fileUrl = await subirArchivo(file);

        fileType = file.type.startsWith("image/")
          ? "image"
          : "pdf";

        Swal.close();
      }

      await addTask({
        title,
        description,
        estimatedTime,
        status: "Pendiente",

        // Cronómetro
        timeSpent: 0,
        isRunning: false,
        startedAt: null,

        // Archivo
        archived: false,
        fileUrl,
        fileType,
      });

      Swal.fire({
        icon: "success",
        title: "Tarea creada correctamente",
        timer: 1500,
        showConfirmButton: false,
      });

      setTitle("");
      setDescription("");
      setEstimatedTime("");
      setFile(null);

      const inputFile = document.getElementById("task-file");

      if (inputFile) {
        inputFile.value = "";
      }

    } catch (error) {

      console.error(error);

      Swal.fire({
        icon: "error",
        title: "Error",
        text: "No fue posible crear la tarea.",
      });

    }
  };

  return (
    <FormContainer onSubmit={handleSubmit}>

      <FormTitle>
        Nueva tarea
      </FormTitle>

      <Input
        type="text"
        placeholder="Nombre de la tarea"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <TextArea
        placeholder="Descripción"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />

      <Input
        type="number"
        placeholder="Tiempo estimado (minutos)"
        value={estimatedTime}
        onChange={(e) => setEstimatedTime(e.target.value)}
      />

      <Label>
        Evidencia (Imagen o PDF)
      </Label>

      <FileInput
        id="task-file"
        type="file"
        accept="image/*,.pdf"
        onChange={(e) => setFile(e.target.files[0])}
      />

      <SubmitButton type="submit">
        Crear tarea
      </SubmitButton>

    </FormContainer>
  );
};

export default TaskForm;