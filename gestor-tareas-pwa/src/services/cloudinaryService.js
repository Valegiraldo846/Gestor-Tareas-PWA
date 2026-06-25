const CLOUD_NAME = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME;
const UPLOAD_PRESET = import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET;

// Solo para depuración (luego las quitaremos)
console.log("Cloud Name:", CLOUD_NAME);
console.log("Upload Preset:", UPLOAD_PRESET);

export const subirArchivo = async (archivo) => {
  const formData = new FormData();

  formData.append("file", archivo);
  formData.append("upload_preset", UPLOAD_PRESET);

  try {
    const respuesta = await fetch(
      `https://api.cloudinary.com/v1_1/${CLOUD_NAME}/auto/upload`,
      {
        method: "POST",
        body: formData,
      },
    );

    // Siempre leer la respuesta
    const datos = await respuesta.json();

    // Mostrar exactamente lo que responde Cloudinary
    console.log("Respuesta Cloudinary:", datos);

    if (!respuesta.ok) {
      throw new Error(
        datos.error?.message || "No fue posible subir el archivo.",
      );
    }

    return datos.secure_url;
  } catch (error) {
    console.error("Error al subir archivo:", error);
    throw error;
  }
};
