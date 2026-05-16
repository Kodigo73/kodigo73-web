const STORAGE_KEY = "kodigo73-db";

function loadDB() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) {
    return {
      videos: [
        {
          id: "demo-1",
          titulo: "Vídeo de demostración",
          tipo: "batalla",
          descripcion: "Este es un vídeo de ejemplo para que el feed se vea con contenido.",
          url: "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
          miniatura: "https://via.placeholder.com/400x225/111111/ffffff?text=Demo",
          likes: 0,
          fecha: Date.now(),
          comentarios: []
        }
      ]
    };
  }
  return JSON.parse(raw);
}

function saveDB(data) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

function resolvePath(path) {
  return path.split("/").filter(Boolean);
}

function findVideo(db, id) {
  return db.videos.find((video) => video.id === id);
}

export const FB = {
  async getAll(col) {
    const parts = resolvePath(col);
    const db = loadDB();

    if (parts.length === 1 && parts[0] === "videos") {
      return db.videos;
    }

    if (parts.length === 3 && parts[0] === "videos" && parts[2] === "comentarios") {
      const video = findVideo(db, parts[1]);
      return video?.comentarios || [];
    }

    return [];
  },

  async add(col, data) {
    const parts = resolvePath(col);
    const db = loadDB();

    if (parts.length === 1 && parts[0] === "videos") {
      const id = `video-${Date.now()}`;
      db.videos.push({ ...data, id, comentarios: data.comentarios || [] });
      saveDB(db);
      return { id };
    }

    if (parts.length === 3 && parts[0] === "videos" && parts[2] === "comentarios") {
      const video = findVideo(db, parts[1]);
      if (!video) throw new Error("Video no encontrado");
      video.comentarios = video.comentarios || [];
      video.comentarios.push({ ...data, id: `comentario-${Date.now()}` });
      saveDB(db);
      return { id: video.comentarios[video.comentarios.length - 1].id };
    }

    throw new Error("Ruta inválida");
  },

  async set(col, id, data) {
    const parts = resolvePath(col);
    const db = loadDB();

    if (parts.length === 1 && parts[0] === "videos") {
      const index = db.videos.findIndex((video) => video.id === id);
      if (index === -1) throw new Error("Video no encontrado");
      db.videos[index] = { ...data, id };
      saveDB(db);
      return;
    }

    throw new Error("Ruta inválida");
  },

  async eliminar(col, id) {
    const parts = resolvePath(col);
    const db = loadDB();

    if (parts.length === 1 && parts[0] === "videos") {
      db.videos = db.videos.filter((video) => video.id !== id);
      saveDB(db);
      return;
    }

    throw new Error("Ruta inválida");
  }
};
