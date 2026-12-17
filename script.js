/* ============================================================
   1. Explorador de capas (Cloud, Fog, Edge, Mist)
   ============================================================ */
const layerInfo = {
  cloud: {
    title: "Cloud: la nube",
    desc: "Entrega recursos informáticos por internet desde centros de datos con miles de equipos. Destaca por su escalabilidad y su almacenamiento masivo.",
    example: "Netflix, Google Docs o Salesforce funcionan sobre servicios en la nube."
  },
  fog: {
    title: "Fog: la niebla",
    desc: "Procesa los datos en nodos previos a la nube (routers, gateways, dispositivos inteligentes). Analiza dentro de la misma red donde se originan y reduce la latencia.",
    example: "Sensores de una ciudad inteligente que controlan el tráfico en tiempo real."
  },
  edge: {
    title: "Edge: el borde",
    desc: "Es una capa intermedia entre la nube y los dispositivos. Procesa en las puertas de enlace (gateways) situadas en el borde de la red local, lo que aumenta la seguridad y el rendimiento.",
    example: "Sistemas de un coche que detectan colisiones en tiempo real."
  },
  mist: {
    title: "Mist: la bruma",
    desc: "El procesamiento ocurre dentro de los propios dispositivos IoT, con reglas predefinidas y poca potencia. Es el nivel más cercano al dato.",
    example: "Un sensor de temperatura que enciende o apaga la calefacción según unos márgenes."
  }
};

const layerButtons = document.querySelectorAll(".layer");
const layerTitle = document.getElementById("layer-title");
const layerDesc = document.getElementById("layer-desc");
const layerExample = document.getElementById("layer-example");

function showLayer(key) {
  const info = layerInfo[key];
  layerTitle.textContent = info.title;
  layerDesc.textContent = info.desc;
  layerExample.textContent = info.example;
  layerButtons.forEach(btn => {
    btn.setAttribute("aria-pressed", btn.dataset.layer === key ? "true" : "false");
  });
}

layerButtons.forEach(btn => {
  btn.addEventListener("click", () => showLayer(btn.dataset.layer));
});
showLayer("cloud");

/* ============================================================
   2. Pestañas SaaS / PaaS / IaaS (con teclado)
   ============================================================ */
const tabs = Array.from(document.querySelectorAll('[role="tab"]'));

function selectTab(tab) {
  tabs.forEach(t => {
    const active = t === tab;
    t.setAttribute("aria-selected", active ? "true" : "false");
    t.tabIndex = active ? 0 : -1;
    document.getElementById(t.getAttribute("aria-controls")).hidden = !active;
  });
  tab.focus();
}

tabs.forEach((tab, i) => {
  tab.addEventListener("click", () => selectTab(tab));
  tab.addEventListener("keydown", e => {
    if (e.key === "ArrowRight") selectTab(tabs[(i + 1) % tabs.length]);
    if (e.key === "ArrowLeft") selectTab(tabs[(i - 1 + tabs.length) % tabs.length]);
  });
});

/* ============================================================
   3. Simulador de tráfico: servidor local vs. cloud
   ============================================================ */
const LOCAL_CAPACITY = 3; // unidades de capacidad fija del servidor local
const MAX_TRAFFIC = 10;

const slider = document.getElementById("traffic");
const trafficOut = document.getElementById("traffic-out");
const barLocal = document.getElementById("bar-local");
const barCloud = document.getElementById("bar-cloud");
const statusLocal = document.getElementById("status-local");
const statusCloud = document.getElementById("status-cloud");

function updateSimulator() {
  const traffic = Number(slider.value);
  trafficOut.textContent = traffic;

  // Servidor local: la carga puede superar su capacidad
  const localLoad = Math.min(traffic / LOCAL_CAPACITY, 1);
  barLocal.style.width = (localLoad * 100) + "%";
  if (traffic > LOCAL_CAPACITY) {
    barLocal.classList.add("over");
    statusLocal.textContent = "Saturado: la web va lenta o cae";
  } else {
    barLocal.classList.remove("over");
    statusLocal.textContent = "Aguanta la carga";
  }

  // Cloud: escala los recursos con la demanda
  barCloud.style.width = (traffic / MAX_TRAFFIC * 100) + "%";
  statusCloud.textContent = traffic === 1
    ? "1 recurso en uso"
    : "Escala a " + traffic + " recursos y paga solo esos";
}

slider.addEventListener("input", updateSimulator);
updateSimulator();

/* ============================================================
   4. Test de repaso
   ============================================================ */
const questions = [
  {
    q: "¿Qué nivel de la nube está dirigido a los desarrolladores?",
    options: ["SaaS", "PaaS", "IaaS"],
    answer: 1,
    why: "PaaS ofrece plataforma para programar y desplegar aplicaciones. SaaS es para usuarios finales e IaaS para administradores."
  },
  {
    q: "¿Dónde se almacenan físicamente los datos de la nube?",
    options: ["En el móvil del usuario", "En centros de datos (data centers)", "Solo en el router de la oficina"],
    answer: 1,
    why: "Los data centers reúnen miles de equipos y su ubicación suele ser secreta por seguridad."
  },
  {
    q: "¿Qué tipo de computación procesa los datos dentro de los propios dispositivos IoT?",
    options: ["Fog computing", "Edge computing", "Mist computing"],
    answer: 2,
    why: "Mist es el nivel más cercano al dato: sensores y microcontroladores con reglas predefinidas."
  },
  {
    q: "¿Qué es una desventaja de usar la nube?",
    options: ["Actualizaciones automáticas", "Dependencia de la conexión a internet", "Pago por uso"],
    answer: 1,
    why: "Sin conexión, por ejemplo en un corte eléctrico, no se accede a los servicios."
  },
  {
    q: "¿Cuál es un objetivo principal de la nube verde?",
    options: ["Maximizar la eficiencia energética", "Comprar más servidores propios", "Aumentar las emisiones de carbono"],
    answer: 0,
    why: "La nube verde busca eficiencia energética, reciclaje y menos materiales peligrosos."
  }
];

const quizProgress = document.getElementById("quiz-progress");
const quizQuestion = document.getElementById("quiz-question");
const quizOptions = document.getElementById("quiz-options");
const quizFeedback = document.getElementById("quiz-feedback");
const quizNext = document.getElementById("quiz-next");

let current = 0;
let score = 0;

function renderQuestion() {
  const item = questions[current];
  quizProgress.textContent = "Pregunta " + (current + 1) + " de " + questions.length;
  quizQuestion.textContent = item.q;
  quizFeedback.textContent = "";
  quizNext.hidden = true;
  quizOptions.innerHTML = "";

  item.options.forEach((text, index) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.textContent = text;
    btn.addEventListener("click", () => answer(index));
    quizOptions.appendChild(btn);
  });
}

function answer(index) {
  const item = questions[current];
  const buttons = quizOptions.querySelectorAll("button");
  buttons.forEach((b, i) => {
    b.disabled = true;
    if (i === item.answer) b.classList.add("correct");
    if (i === index && index !== item.answer) b.classList.add("wrong");
  });

  if (index === item.answer) {
    score++;
    quizFeedback.textContent = "Correcto. " + item.why;
  } else {
    quizFeedback.textContent = "No es esa. " + item.why;
  }

  quizNext.textContent = current === questions.length - 1 ? "Ver resultado" : "Siguiente pregunta";
  quizNext.hidden = false;
  quizNext.focus();
}

function showResult() {
  quizProgress.textContent = "Test terminado";
  quizQuestion.textContent = "Has acertado " + score + " de " + questions.length;
  quizOptions.innerHTML = "";
  quizFeedback.textContent = score === questions.length
    ? "Repaso perfecto de la UT03."
    : "Repasa las secciones de arriba y vuelve a intentarlo.";
  quizNext.textContent = "Repetir el test";
  quizNext.hidden = false;
  quizNext.dataset.restart = "true";
}

quizNext.addEventListener("click", () => {
  if (quizNext.dataset.restart === "true") {
    current = 0;
    score = 0;
    delete quizNext.dataset.restart;
    renderQuestion();
    return;
  }
  current++;
  if (current < questions.length) {
    renderQuestion();
  } else {
    showResult();
  }
});

renderQuestion();

/* ============================================================
   5. Resalta en el menú la sección que estás viendo
   ============================================================ */
const navLinks = document.querySelectorAll(".topbar nav a");
const sections = Array.from(navLinks).map(a => document.querySelector(a.getAttribute("href")));

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navLinks.forEach(a => {
          a.classList.toggle("active", a.getAttribute("href") === "#" + entry.target.id);
        });
      }
    });
  }, { rootMargin: "-40% 0px -55% 0px" });

  sections.forEach(s => s && observer.observe(s));
}

/* ============================================================
   6. Nota de versión (cambia este texto y haz git push
      para ver el despliegue automático en Vercel)
   ============================================================ */
const VERSION = "v2";
document.getElementById("build-note").textContent = "Versión " + VERSION;
