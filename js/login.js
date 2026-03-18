document.addEventListener("DOMContentLoaded", () => {

  const usuariosIniciales = [
    { nombre: "Juan", password: "juan", saldo: 100000 },
    { nombre: "Carlos", password: "carlos", saldo: 0 }
  ];

  // Inicializar usuarios si no existen
  if (!localStorage.getItem("usuarios")) {
    localStorage.setItem("usuarios", JSON.stringify(usuariosIniciales));
  }

  const usuarios = JSON.parse(localStorage.getItem("usuarios"));

  const btnLogin = document.getElementById("btnLogin");
  const mensaje = document.getElementById("mensaje");

  btnLogin.addEventListener("click", () => {

    const nombre = document.getElementById("usuario").value.trim();
    const password = document.getElementById("password").value.trim();

    const usuarioEncontrado = usuarios.find(user =>
      user.nombre.toLowerCase() === nombre.toLowerCase() &&
      user.password === password
    );

    if (usuarioEncontrado) {
      localStorage.setItem("usuarioActivo", JSON.stringify(usuarioEncontrado));
      window.location.href = "panel.html";
    } else {
      mensaje.textContent = "Usuario o contraseña incorrectos";
    }

  });

});