// ================= CADASTRO =================
function cadastrar() {
  let nome = document.getElementById('nome').value;
  let nascimento = document.getElementById('nascimento').value;
  let cpf = document.getElementById('cpf').value;
  let senha = document.getElementById('senha').value;
  let limite = document.getElementById('limite').value;

  if (!nome || !cpf || !senha) {
    alert("Preencha pelo menos Nome, CPF e Senha!");
    return;
  }

  // Salva os dados no localStorage para usar no dashboard
  let conta = {
    nome: nome,
    nascimento: nascimento,
    cpf: cpf,
    senha: senha,
    limite: limite,
    saldo: 0,
    numero: gerarNumero(),
    cvv: gerarCVV(),
    validade: gerarValidade()
  };

  localStorage.setItem("contaAtual", JSON.stringify(conta));

  alert("Cadastro realizado com sucesso!");
  window.location.href = "dashboard.html";
}

function gerarNumero() {
  return Math.floor(1000 + Math.random()*9000) + " " +
    Math.floor(1000 + Math.random()*9000) + " " +
    Math.floor(1000 + Math.random()*9000) + " " +
    Math.floor(1000 + Math.random()*9000);
}

function gerarCVV() {
  return String(Math.floor(100 + Math.random()*900));
}

function gerarValidade() {
  return "12/30";
}

// ================= FUNDO ESTRELADO =================
const canvas = document.getElementById("stars");
if (canvas) {
  const ctx = canvas.getContext("2d");
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  let estrelas = [];

  for (let i = 0; i < 200; i++) {
    estrelas.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 2
    });
  }

  function animar() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "white";

    estrelas.forEach(e => {
      ctx.beginPath();
      ctx.arc(e.x, e.y, e.r, 0, Math.PI * 2);
      ctx.fill();

      e.y += 0.5;
      if (e.y > canvas.height) e.y = 0;
    });

    requestAnimationFrame(animar);
  }

  animar();
}
