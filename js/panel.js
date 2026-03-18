document.addEventListener("DOMContentLoaded", () => {

  const usuarioActivo = JSON.parse(localStorage.getItem("usuarioActivo"));
  let usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];

  // Si no hay sesión activa, volver al login
  if (!usuarioActivo) {
    window.location.href = "index.html";
    return;
  }

  const bienvenida = document.getElementById("bienvenida");
  const saldoSpan = document.getElementById("saldo");
  const mensajeOperacion = document.getElementById("mensajeOperacion");
  const inputMonto = document.getElementById("monto");

  bienvenida.textContent = "Bienvenido " + usuarioActivo.nombre;
  saldoSpan.textContent = usuarioActivo.saldo;

  function actualizarDatos() {
    const index = usuarios.findIndex(u => u.nombre === usuarioActivo.nombre);

    if (index !== -1) {
      usuarios[index] = usuarioActivo;
      localStorage.setItem("usuarios", JSON.stringify(usuarios));
    }

    localStorage.setItem("usuarioActivo", JSON.stringify(usuarioActivo));
    saldoSpan.textContent = usuarioActivo.saldo;
  }

  // ============================
  // DEPOSITAR
  // ============================
  document.getElementById("btnDepositar").addEventListener("click", () => {

    const monto = parseFloat(inputMonto.value);

    if (isNaN(monto) || monto <= 0) {
      mensajeOperacion.textContent = "Monto inválido";
      return;
    }

    usuarioActivo.saldo += monto;
    actualizarDatos();

    mensajeOperacion.textContent = "Depósito realizado correctamente";

    // 🔥 RESET
    inputMonto.value = 0;
    inputMonto.focus();
  });

  // ============================
  // RETIRAR
  // ============================
  document.getElementById("btnRetirar").addEventListener("click", () => {

    const monto = parseFloat(inputMonto.value);

    if (isNaN(monto) || monto <= 0) {
      mensajeOperacion.textContent = "Monto inválido";
      return;
    }

    if (monto > usuarioActivo.saldo) {
      mensajeOperacion.textContent = "Saldo insuficiente";
      return;
    }

    usuarioActivo.saldo -= monto;
    actualizarDatos();

    mensajeOperacion.textContent = "Retiro realizado correctamente";

    // 🔥 RESET
    inputMonto.value = 0;
    inputMonto.focus();
  });

  // ============================
  // LOGOUT
  // ============================
  document.getElementById("btnLogout").addEventListener("click", () => {
    localStorage.removeItem("usuarioActivo");
    window.location.href = "index.html";
  });

});