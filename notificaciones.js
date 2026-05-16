const cont = document.querySelector("#notificaciones");

function crearNoti(texto, tipo = "ok") {
  if (!cont) return;
  const div = document.createElement("div");
  div.className = "noti";
  div.textContent = texto;
  if (tipo === "error") div.style.background = "#cc0000";
  cont.appendChild(div);
  setTimeout(() => div.remove(), 3000);
}

export function notiOK(msg) {
  crearNoti(msg, "ok");
}

export function notiError(msg) {
  crearNoti(msg, "error");
}
