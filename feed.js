
import { DB } from "./db.js";
import { notiOK, notiError } from "./notificaciones.js";
import { getUsuarioActual } from "./auth-utils.js";

const cont = document.querySelector("#videos");
const filtros = document.querySelector("#filtros");
const modal = document.querySelector("#modal-comentarios");

let videos = [];
let videoAbierto = null;

async function cargarVideos() {
  try {
    videos = await DB.getVideos();
    renderFiltros();
    renderVideos(videos);
  } catch (e) {
    console.error(e);
    notiError("Error cargando videos");
  }
}

function renderFiltros() {
  filtros.innerHTML = `
    <button data-f="recientes">Recientes</button>
    <button data-f="likes">Más Likes</button>
    <button data-f="batallas">Batallas</button>
    <button data-f="artistas">Artistas</button>
  `;

  filtros.querySelectorAll("button").forEach(b =>
    b.addEventListener("click", () => aplicarFiltro(b.dataset.f))
  );
}

function aplicarFiltro(tipo) {
  let lista = [...videos];

  if (tipo === "recientes")
    lista.sort((a, b) => new Date(b.creado_en) - new Date(a.creado_en));

  if (tipo === "likes")
    lista.sort((a, b) => (b.likes || 0) - (a.likes || 0));

  if (tipo === "batallas")
    lista = lista.filter(v => v.tipo === "batalla");

  if (tipo === "artistas")
    lista = lista.filter(v => v.tipo === "artista");

  renderVideos(lista);
}

function renderVideos(lista) {
  cont.innerHTML = lista.map(v => `
    <div class="video-card">
      <h3>${v.titulo}</h3>
      <img src="${v.miniatura}" style="width:100%;max-height:160px;object-fit:cover">
      <video src="${v.url}" controls></video>

      <div class="acciones">
        <span class="like-btn" data-id="${v.id}">❤️ ${v.likes || 0}</span>
        <span class="comentarios-btn" data-id="${v.id}">💬 Comentarios</span>
      </div>
    </div>
  `).join("");

  document.querySelectorAll(".like-btn").forEach(btn =>
    btn.addEventListener("click", () => likeVideo(btn.dataset.id, btn))
  );

  document.querySelectorAll(".comentarios-btn").forEach(btn =>
    btn.addEventListener("click", () => abrirComentarios(btn.dataset.id))
  );
}

async function likeVideo(id, btn) {
  try {
    const v = videos.find(x => x.id === id);
    const nuevosLikes = (v.likes || 0) + 1;

    await DB.updateVideo(id, { likes: nuevosLikes });

    v.likes = nuevosLikes;
    btn.textContent = `❤️ ${nuevosLikes}`;

    notiOK("Like añadido");
  } catch {
    notiError("Error al dar like");
  }
}

async function abrirComentarios(id) {
  const video = videos.find(v => v.id === id);
  videoAbierto = id;

  modal.classList.remove("oculto");
  modal.innerHTML = `
    <div class="modal-box">
      <h2>${video.titulo}</h2>

      <div class="lista-comentarios" id="lista-comentarios"></div>

      <textarea id="nuevo-comentario" placeholder="Escribe un comentario..."></textarea>
      <button id="btn-enviar">Enviar</button>
      <button id="btn-cerrar">Cerrar</button>
    </div>
  `;

  document.querySelector("#btn-cerrar").onclick = () =>
    modal.classList.add("oculto");

  document.querySelector("#btn-enviar").onclick = () =>
    enviarComentario(id);

  const comentarios = await DB.getComentarios(id);

  document.querySelector("#lista-comentarios").innerHTML =
    comentarios.map(c => `<p>${c.texto}</p>`).join("");
}

async function enviarComentario(videoId) {
  const user = await getUsuarioActual();
  if (!user) {
    notiError("Debes iniciar sesión");
    return;
  }

  const textarea = document.querySelector("#nuevo-comentario");
  const texto = textarea.value.trim();

  if (!texto) return;

  await DB.addComentario(videoId, user.id, texto);

  notiOK("Comentario enviado");
  abrirComentarios(videoId);
}

cargarVideos();
