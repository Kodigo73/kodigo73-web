import { login, registro } from "./auth-utils.js";
import { notiOK, notiError } from "./notificaciones.js";

const formLogin = document.querySelector("#form-login");
const formRegistro = document.querySelector("#form-registro");

if (formLogin) {
  formLogin.addEventListener("submit", async (e) => {
    e.preventDefault();
    const email = document.querySelector("#email").value.trim();
    const password = document.querySelector("#password").value.trim();

    const { error } = await login(email, password);
    if (error) {
      notiError("Error al iniciar sesión");
    } else {
      notiOK("Sesión iniciada");
      window.location.href = "./feed.html";
    }
  });
}

if (formRegistro) {
  formRegistro.addEventListener("submit", async (e) => {
    e.preventDefault();
    const email = document.querySelector("#email").value.trim();
    const password = document.querySelector("#password").value.trim();
    const password2 = document.querySelector("#password2").value.trim();

    if (password !== password2) {
      notiError("Las contraseñas no coinciden");
      return;
    }

    const { error } = await registro(email, password);
    if (error) {
      notiError("Error al registrar");
    } else {
      notiOK("Cuenta creada, revisa tu email");
      window.location.href = "./login.html";
    }
  });
}
