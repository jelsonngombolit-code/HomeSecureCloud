document.getElementById("loginForm").addEventListener("submit", function(e) {
  e.preventDefault();

  const user = document.getElementById("username").value.trim();
  const pass = document.getElementById("password").value.trim();
  const msg = document.getElementById("message");

  if (user === "admin" && pass === "1234") {
    msg.style.color = "#00ff9d";
    msg.textContent = "Login efetuado com sucesso!";
    setTimeout(() => {
      window.location.href = "dashboard.html"; // redirecionamento
    }, 1500);
  } else {
    msg.style.color = "#ff4d6d";
    msg.textContent = "Usuário ou senha incorretos.";
  }
});
