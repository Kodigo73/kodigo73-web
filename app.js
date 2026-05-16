const btn = document.querySelector("#toggle-tema");

if (btn) {
  btn.addEventListener("click", () => {
    document.body.classList.toggle("modo-gris");
  });
}
