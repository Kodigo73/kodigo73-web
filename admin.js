import { DB } from "./db.js";
import { subirArchivo } from "./storage.js";
import { getUsuarioActual } from "./auth-utils.js";
import { notiOK, notiError } from "./notificaciones.js";

const form = document.querySelector("#form-video");
const lista = document.querySelector("#lista-videos");

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const user = await getUsuarioActual();
  if (!user) {
    notiError("Debes iniciar sesión");
    return;
  }

  const titulo = document.querySelector("#titulo").value.trim();
  const tipo = document.querySelector("#tipo").value;
  const descripcion = document.querySelector("#descripcion").value.trim();
  const archivoVideo = document.querySelector("#archivo-video").files[0];
  const archivoMiniatura = document.querySelector("#archivo-miniatura").files[0];

  if (!titulo || !archivoVideo || !archivoMiniatura) {
    notiError("Faltan datos o archivos");
    return;
  }

  try {
    const rutaVideo = `videos/${Date.now()}_${archivoVideo.name}`;
    const urlVideo = await subirArchivo(rutaVideo, archivoVideo);

    const rutaMini = `miniaturas/${Date.now()}_${archivoMiniatura.name}`;
    const urlMini = await subirArchivo(rutaMini, archivoMiniatura);

    await DB.addVideo({
      titulo,
      tipo,
      descripcion,
      url: urlVideo,
      miniatura: urlMini,
      likes: 0,
      usuario_id: user.id
    });

    notiOK("Vídeo subido correctamente");
    form.reset();
    cargarVideos();
  } catch (e) {
    console.error(e);
    notiError("Error subiendo vídeo");
  }
});

async function cargarVideos() {
  try {
    const videos = await DB.getVideos();
    lista.innerHTML = videos.map(v => `
      <div class="video-admin">
        <h3>${v.titulo}</h3>
        <img src="${v.miniatura}" width="200">
        <p>Tipo: ${v.tipo}</p>
        <p>Likes: ${v.likes}</p>
      </div>
    `).join("");
  } catch (e) {
    console.error(e);
    notiError("Error cargando videos");
  }
}

cargarVideos();
