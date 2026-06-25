import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import * as XLSX from "xlsx";
import { saveAs } from "file-saver";

import { PrimaryButton, SecondaryButton } from "../../styles/TaskCardStyles";

const ReportExport = ({ tasks }) => {
  // ==========================
  // FECHA
  // ==========================

  const fecha = new Date().toLocaleDateString("es-CO");

  // ==========================
  // CSV
  // ==========================

  const exportCSV = () => {
    const encabezados = [
      "Título",
      "Descripción",
      "Estado",
      "Tiempo estimado",
      "Tiempo trabajado",
      "Archivada",
      "Tiene evidencia",
    ];

    const filas = tasks.map((task) => [
      task.title,

      task.description,

      task.status,

      task.estimatedTime + " min",

      task.timeSpent || 0,

      task.archived ? "Sí" : "No",

      task.fileUrl ? "Sí" : "No",
    ]);

    const csv = [encabezados, ...filas]
      .map((fila) => fila.join(","))
      .join("\n");

    const blob = new Blob([csv], {
      type: "text/csv;charset=utf-8;",
    });

    saveAs(blob, "Reporte_Tareas.csv");
  };

  // ==========================
  // EXCEL
  // ==========================

  const exportExcel = () => {
    const datos = tasks.map((task) => ({
      Título: task.title,

      Descripción: task.description,

      Estado: task.status,

      "Tiempo estimado": task.estimatedTime + " min",

      "Tiempo trabajado": task.timeSpent || 0,

      Archivada: task.archived ? "Sí" : "No",

      Evidencia: task.fileUrl ? "Sí" : "No",
    }));

    const worksheet = XLSX.utils.json_to_sheet(datos);

    const workbook = XLSX.utils.book_new();

    XLSX.utils.book_append_sheet(workbook, worksheet, "Tareas");

    XLSX.writeFile(workbook, "Reporte_Tareas.xlsx");
  };

  // ==========================
  // PDF
  // ==========================

  const exportPDF = () => {
    const pdf = new jsPDF();

    pdf.setFontSize(20);

    pdf.text("Gestor de Tareas PWA", 14, 18);

    pdf.setFontSize(11);

    pdf.text("Reporte General de Tareas", 14, 26);

    pdf.text(`Fecha: ${fecha}`, 14, 33);

    autoTable(pdf, {
      startY: 40,

      head: [["Título", "Estado", "Estimado", "Trabajado", "Archivada"]],

      body: tasks.map((task) => [
        task.title,

        task.status,

        task.estimatedTime + " min",

        (task.timeSpent || 0) + " seg",

        task.archived ? "Sí" : "No",
      ]),

      styles: {
        halign: "center",
      },

      headStyles: {
        fillColor: [37, 99, 235],
      },
    });

    pdf.save("Reporte_Tareas.pdf");
  };

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        gap: "15px",
        flexWrap: "wrap",
        marginTop: "20px",
      }}
    >
      <PrimaryButton onClick={exportPDF}>📄 Exportar PDF</PrimaryButton>

      <SecondaryButton onClick={exportExcel}>📊 Exportar Excel</SecondaryButton>

      <SecondaryButton onClick={exportCSV}>📁 Exportar CSV</SecondaryButton>
    </div>
  );
};

export default ReportExport;
