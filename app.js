const state = {
  studentName: "",
  completedLevels: new Set(),
  lastScore: 0
};

const questions = [
  {
    q: "1. ¿Qué eje representa la altura (arriba y abajo) en el espacio 3D de Blender?",
    options: ["Eje X", "Eje Y", "Eje Z", "Eje W"],
    answer: 2
  },
  {
    q: "2. ¿De qué color es el eje X en el viewport de Blender?",
    options: ["Rojo", "Verde", "Azul", "Amarillo"],
    answer: 0
  },
  {
    q: "3. ¿Qué coordenada corresponde al origen exacto del mundo 3D?",
    options: ["(1, 1, 1)", "(0, 0, 0)", "(0, 1, 0)", "(10, 0, 0)"],
    answer: 1
  },
  {
    q: "4. ¿Cuál es el atajo de teclado para mover (Grab) un objeto?",
    options: ["M", "R", "G", "S"],
    answer: 2
  },
  {
    q: "5. Si presionas 'R + Z + 90', ¿qué acción realiza Blender?",
    options: [
      "Mueve el objeto 90 metros en Z",
      "Rota el objeto 90° alrededor del eje Z",
      "Escala el objeto un 90% en Z",
      "Duplica el objeto 90 veces"
    ],
    answer: 1
  },
  {
    q: "6. ¿Qué diferencia hay entre coordenadas Globales y Locales?",
    options: [
      "Las Locales son fijas para toda la escena",
      "Las Globales giran junto con cada objeto",
      "Las Locales siguen la orientación del propio objeto",
      "No existe ninguna diferencia"
    ],
    answer: 2
  },
  {
    q: "7. ¿Por qué es recomendable usar vista Ortográfica en tareas de CAD?",
    options: [
      "Porque agrega sombras cinematográficas",
      "Porque mantiene líneas paralelas sin deformación por perspectiva",
      "Porque oculta los ejes X, Y, Z",
      "Porque reduce automáticamente el tamaño del archivo"
    ],
    answer: 1
  },
  {
    q: "8. ¿Qué atajo se utiliza para aplicar la escala (Apply Scale) en Modo Objeto?",
    options: ["Ctrl + P", "Ctrl + Z", "Ctrl + A", "Alt + S"],
    answer: 2
  },
  {
    q: "9. ¿Qué problema ocurre al dejar una escala no uniforme (ej. 2.5, 1.0, 1.0) sin aplicar?",
    options: [
      "El objeto se borra al guardar",
      "Modificadores como Bevel se deforman",
      "El eje Z cambia a color rojo",
      "Blender bloquea la cámara"
    ],
    answer: 1
  },
  {
    q: "10. ¿Para qué sirve la herramienta Snap (imán) al posicionar piezas 3D?",
    options: [
      "Para renderizar más rápido",
      "Para cambiar el color del fondo",
      "Para alinear piezas con precisión a vértices o incrementos de la grilla",
      "Para convertir mallas en texto"
    ],
    answer: 2
  }
];

const welcomeView = document.getElementById("welcomeView");
const dashboardView = document.getElementById("dashboardView");
const registerForm = document.getElementById("registerForm");
const studentNameInput = document.getElementById("studentName");
const userBadgeText = document.getElementById("userBadgeText");
const tabButtons = document.querySelectorAll(".tab-btn");
const sections = document.querySelectorAll(".content-section");

// Registro inicial
registerForm.addEventListener("submit", function (e) {
  e.preventDefault();
  const name = studentNameInput.value.trim();
  if (name.length < 3) return;
  state.studentName = name;
  userBadgeText.textContent = name;
  welcomeView.classList.add("hidden");
  dashboardView.classList.remove("hidden");
});

// Cambio de pestañas
tabButtons.forEach(function (btn) {
  btn.addEventListener("click", function () {
    switchTab(btn.dataset.target);
  });
});

function switchTab(targetId) {
  tabButtons.forEach(function (btn) {
    btn.classList.toggle("active", btn.dataset.target === targetId);
  });
  sections.forEach(function (sec) {
    sec.classList.toggle("hidden", sec.id !== targetId);
    sec.classList.toggle("active", sec.id === targetId);
  });
}

function completeLevel(levelNum, nextTarget) {
  state.completedLevels.add(levelNum);
  const doneTab = document.querySelector('.tab-btn[data-target="level' + levelNum + '"]');
  if (doneTab) doneTab.classList.add("done");
  updateProgress();
  switchTab(nextTarget);
}

function updateProgress() {
  const count = state.completedLevels.size;
  const pct = Math.round((count / 3) * 100);
  document.getElementById("progressTitle").textContent = count + " de 3 niveles completados";
  document.getElementById("progressPct").textContent = pct + "%";
  document.getElementById("progressFill").style.width = pct + "%";
}

// Mini actividades teóricas
function checkMiniActivity(level, choice, btn) {
  const answers = { 1: "Z", 2: "R", 3: "scale" };
  const messages = {
    1: {
      ok: "¡Correcto! En Blender el eje Z (azul) controla la altura.",
      err: "No exactamente. Recuerda que Z (azul) es arriba/abajo."
    },
    2: {
      ok: "¡Exacto! R = Rotate, Z = eje vertical y 90 = ángulo en grados.",
      err: "Casi: G mueve y S escala; para girar se usa R."
    },
    3: {
      ok: "¡Bien detectado! Aplicar la escala (Ctrl + A) evita biseles estirados.",
      err: "Intenta de nuevo: ese defecto viene de una escala sin aplicar."
    }
  };
  const feedback = document.getElementById("feedback" + level);
  const isOk = choice === answers[level];
  feedback.textContent = isOk ? messages[level].ok : messages[level].err;
  feedback.style.color = isOk ? "#22c55e" : "#f59e0b";
  if (btn) btn.blur();
}

// Simulador interactivo Nivel 2
const ctrlTx = document.getElementById("ctrlTx");
const ctrlTy = document.getElementById("ctrlTy");
const ctrlRz = document.getElementById("ctrlRz");
const ctrlSc = document.getElementById("ctrlSc");
const labPiece = document.getElementById("labPiece");

function updateLab() {
  const tx = ctrlTx.value;
  const ty = ctrlTy.value;
  const rz = ctrlRz.value;
  const sc = ctrlSc.value;
  document.getElementById("valTx").textContent = tx;
  document.getElementById("valTy").textContent = ty;
  document.getElementById("valRz").textContent = rz;
  document.getElementById("valSc").textContent = parseFloat(sc).toFixed(1);
  labPiece.style.transform =
    "translate(" + tx + "px, " + (-ty) + "px) rotate(" + rz + "deg) scale(" + sc + ")";
}

[ctrlTx, ctrlTy, ctrlRz, ctrlSc].forEach(function (el) {
  el.addEventListener("input", updateLab);
});

document.getElementById("resetLabBtn").addEventListener("click", function () {
  ctrlTx.value = 0;
  ctrlTy.value = 0;
  ctrlRz.value = 0;
  ctrlSc.value = 1;
  updateLab();
});

// Renderizar las 10 preguntas del examen
function renderQuiz() {
  const form = document.getElementById("quizForm");
  let html = "";
  questions.forEach(function (item, idx) {
    html += '<div class="question-card"><p>' + item.q + "</p>";
    item.options.forEach(function (opt, optIdx) {
      html +=
        '<label class="option-label">' +
        '<input type="radio" name="q' + idx + '" value="' + optIdx + '" />' +
        "<span>" + opt + "</span>" +
        "</label>";
    });
    html += "</div>";
  });
  form.innerHTML = html;
}
renderQuiz();

// Calificación del examen
document.getElementById("submitQuizBtn").addEventListener("click", function () {
  let score = 0;
  for (let i = 0; i < questions.length; i++) {
    const selected = document.querySelector('input[name="q' + i + '"]:checked');
    if (selected && parseInt(selected.value, 10) === questions[i].answer) {
      score += 1;
    }
  }
  state.lastScore = score;
  const approved = score >= 7;

  const resultBox = document.getElementById("resultBox");
  const resultTitle = document.getElementById("resultTitle");
  const resultScore = document.getElementById("resultScore");
  const resultMsg = document.getElementById("resultMsg");
  const downloadBtn = document.getElementById("downloadPdfBtn");

  resultBox.classList.remove("hidden");
  resultScore.textContent = "Calificación: " + score.toFixed(1) + " / 10.0";

  if (approved) {
    resultTitle.textContent = "¡Aprobado!";
    resultTitle.style.color = "#22c55e";
    resultMsg.textContent = "Alcanzaste la nota mínima (7.0). Ya puedes descargar o guardar tu certificado en PDF.";
    downloadBtn.classList.remove("hidden");
  } else {
    resultTitle.textContent = "Aún no alcanzas la nota mínima";
    resultTitle.style.color = "#f59e0b";
    resultMsg.textContent = "Necesitas al menos 7.0 / 10.0 para generar el certificado. Repasa los niveles e inténtalo de nuevo.";
    downloadBtn.classList.add("hidden");
  }
});

// Reintentar
document.getElementById("retryQuizBtn").addEventListener("click", function () {
  document.getElementById("quizForm").reset();
  document.getElementById("resultBox").classList.add("hidden");
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// Generar certificado en PDF (vía diálogo de impresión del navegador)
document.getElementById("downloadPdfBtn").addEventListener("click", function () {
  const today = new Date().toLocaleDateString("es-EC", {
    year: "numeric",
    month: "long",
    day: "numeric"
  });
  document.getElementById("certStudentName").textContent = state.studentName;
  document.getElementById("certScore").textContent = state.lastScore.toFixed(1) + " / 10.0";
  document.getElementById("certDate").textContent = today;
  document.getElementById("certCode").textContent = "ID: CAD-" + Date.now().toString().slice(-5);
  window.print();
});