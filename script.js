// ================= CONTAS =================
let contas = [null, null, null];
let atual = 0;

// Carrega conta cadastrada do localStorage
window.addEventListener("DOMContentLoaded", () => {
  let saved = localStorage.getItem("contaAtual");
  if (saved) {
    contas[0] = JSON.parse(saved);
    atualizarTela();
  }
});

// ================= TROCAR ABA =================
function trocarAba(i) {
  atual = i;
  atualizarTela();
}

// ================= SALDO =================
function depositar() {
  if (!contas[atual]) { alert("Cadastre uma conta primeiro!"); return; }
  let valor = Number(prompt("Quanto deseja depositar?"));
  if (valor > 0) {
    contas[atual].saldo += valor;
    adicionarExtrato("Deposito", valor);
    atualizarTela();
  }
}

function sacar() {
  if (!contas[atual]) { alert("Cadastre uma conta primeiro!"); return; }
  let valor = Number(prompt("Quanto deseja sacar?"));
  if (valor > 0 && valor <= contas[atual].saldo) {
    contas[atual].saldo -= valor;
    adicionarExtrato("Saque", -valor);
    atualizarTela();
  } else {
    alert("Saldo insuficiente!");
  }
}

// ================= ANALISE DE CREDITO =================
function analisarCredito() {
  if (!contas[atual]) { alert("Cadastre uma conta primeiro!"); return; }
  let loading = document.getElementById("loading");
  loading.style.display = "block";
  setTimeout(() => {
    loading.style.display = "none";
    alert("Credito aprovado! Limite: R$ " + (contas[atual].limite || "1000"));
  }, 2000);
}

// ================= EXTRATO =================
function adicionarExtrato(tipo, valor) {
  let lista = document.getElementById("listaExtrato");
  if (!lista) return;
  let li = document.createElement("li");
  let sinal = valor >= 0 ? "+" : "";
  li.textContent = tipo + ": " + sinal + "R$ " + Math.abs(valor).toFixed(2);
  li.style.color = valor >= 0 ? "#4ade80" : "#f87171";
  lista.prepend(li);
}

// ================= ATUALIZAR TELA =================
function atualizarTela() {
  let c = contas[atual];
  if (!c) return;

  document.getElementById('saldo').innerText = "Saldo: R$ " + c.saldo.toFixed(2);

  document.getElementById('cartao').innerHTML =
    '<h3>Pablo Bank</h3>' +
    '<p style="font-size:18px; letter-spacing:3px;">' + c.numero + '</p>' +
    '<p>' + c.nome.toUpperCase() + '</p>' +
    '<p>Validade: ' + c.validade + '</p>' +
    '<p>CVV: ' + c.cvv + '</p>';

  desenharGrafico();
}

// ================= GRAFICO =================
function desenharGrafico() {
  let canvas = document.getElementById("grafico");
  if (!canvas) return;

  let ctx = canvas.getContext("2d");

  ctx.clearRect(0, 0, 300, 100);

  let valores = [10, 30, 20, 50, 40, 80];

  ctx.beginPath();
  ctx.moveTo(0, 100 - valores[0]);

  valores.forEach((v, i) => {
    ctx.lineTo(i * 50, 100 - v);
  });

  ctx.strokeStyle = "cyan";
  ctx.lineWidth = 2;
  ctx.stroke();
}

// ================= IA CHAT =================
function enviarMensagem() {
  let input = document.getElementById("userInput");
  let chat = document.getElementById("chatBox");

  let msg = input.value;
  if (!msg.trim()) return;

  chat.innerHTML += "<p><b>Voce:</b> " + msg + "</p>";

  let resposta = gerarResposta(msg);

  let p = document.createElement("p");
  p.innerHTML = "<b>Pablo IA:</b> ";
  chat.appendChild(p);

  digitarTexto(resposta, p);
  falar(resposta);

  input.value = "";
  chat.scrollTop = chat.scrollHeight;
}

// ================= IA RESPOSTAS =================
function gerarResposta(msg) {
  msg = msg.toLowerCase();

  if (msg.includes("saldo")) return "Seu saldo atual esta disponivel na tela.";
  if (msg.includes("cartao")) return "Seu cartao esta ativo e pronto para uso.";
  if (msg.includes("oi") || msg.includes("ola")) return "Ola! Eu sou o Pablo IA, no que posso ajudar?";
  if (msg.includes("ajuda")) return "Posso te ajudar com saldo, cartao, transferencias e investimentos.";
  if (msg.includes("extrato")) return "Confira seu extrato no painel ao lado.";

  let respostas = [
    "Estou analisando isso...",
    "Processando informacao...",
    "Interessante!",
    "Tudo certo por aqui!",
    "Executando comando..."
  ];

  return respostas[Math.floor(Math.random() * respostas.length)];
}

// ================= EFEITO DIGITANDO =================
function digitarTexto(texto, elemento) {
  let i = 0;

  let intervalo = setInterval(() => {
    elemento.innerHTML += texto[i];
    i++;
    if (i >= texto.length) clearInterval(intervalo);
  }, 20);
}

// ================= VOZ =================
function falar(texto) {
  let voz = new SpeechSynthesisUtterance(texto);
  voz.lang = "pt-BR";
  speechSynthesis.speak(voz);
}

// ================= MODO HACKER =================
function hackear() {
  let div = document.getElementById("hack");
  if (!div) return;

  div.style.display = "block";
  div.style.background = "rgba(0,0,0,0.9)";
  div.style.color = "#00ff00";
  div.style.fontFamily = "monospace";
  div.style.padding = "15px";
  div.style.borderRadius = "10px";
  div.style.marginTop = "10px";

  let textos = [
    "Acessando banco de dados...",
    "Quebrando criptografia...",
    "Decodificando pacotes...",
    "Acesso autorizado!"
  ];

  let i = 0;

  let intervalo = setInterval(() => {
    div.innerHTML = textos[i];
    i++;
    if (i >= textos.length) clearInterval(intervalo);
  }, 1000);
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
