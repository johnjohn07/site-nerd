document.addEventListener("DOMContentLoaded", () => {
  // Animação suave do título
  gsap.from(".titulo-login", {
    opacity: 0,
    y: -50,
    duration: 1,
    ease: "power2.out"
  });

  // Animação de entrada dos inputs e botão
  gsap.to("form input, #entrar", {
    opacity: 1,
    y: 0,
    duration: 1,
    stagger: 0.2,
    ease: "power2.out",
  });

  const button = document.querySelector("#entrar");

  button.onclick = function (event) {
    event.preventDefault();

    button.textContent = "Carregando...";

    setTimeout(() => {
      window.location.href = "home.html"; // redireciona após 2 segundos
    }, 2000);
  };

  // Pulsação do botão ao passar o mouse
  button.onmouseover = () => {
    gsap.to(button, {
      scale: 1.1,
      duration: 0.2,
      ease: "power1.inOut",
      repeat: -1,
      yoyo: true,
    });
  };

  // Para a pulsação ao retirar o mouse
  button.onmouseout = () => {
    gsap.to(button, { scale: 1, duration: 0.2 });
  };
});
