const technicalSkills = [
  "Identificar inteligências artificiais generativas, suas arquiteturas e funcionamento.",
  "Treinar IA utilizando os fundamentos do aprendizado de máquina.",
  "Criar um chatbot personalizado utilizando processamento de linguagem natural (NLP).",
  "Estruturar e codificar soluções utilizando inteligências artificiais.",
  "Corrigir erros em scripts, builds e deploys com ChatGPT.",
  "Refatorar códigos com ChatGPT.",
  "Aplicar treinamento personalizado do ChatGPT via API, incluindo coleta e pré-processamento de dados, ajuste de parâmetros e avaliação do modelo e redes neurais.",
  "Implementar o ChatGPT em aplicações de chatbot usando suas bibliotecas e APIs."
];

const knowledgeAreas = [
  {
    icon: "⌘", title: "Inteligência Artificial", topics: [
      ["1.1. Definição"],
      ["1.2. Modelos"],
      ["1.2.1. Supervisionado", "sub"], ["1.2.2. Não supervisionado", "sub"], ["1.2.3. Por reforço", "sub"],
      ["1.3. Campos de atuação"],
      ["1.3.1. NLP (Natural Language Processing)", "sub"], ["1.3.2. STT e TTS", "sub"],
      ["1.3.3. Visão computacional", "sub"], ["1.3.4. Sistemas especialistas", "sub"], ["1.3.5. Redes neurais", "sub"]
    ]
  },
  {
    icon: "✧", title: "IA Generativa", topics: [
      ["2.1. Definição"], ["2.2. Aplicações"], ["2.3. Características"],
      ["2.3.1. Treinamento", "sub"], ["2.3.2. Métricas de avaliação", "sub"],
      ["2.4. ChatGPT"], ["2.4.1. Interface", "sub"], ["2.4.2. Utilização", "sub"], ["2.4.3. Comandos", "sub"]
    ]
  },
  {
    icon: "▥", title: "Produtividade", topics: [
      ["3.1. Pesquisas"], ["3.2. Correção de bugs"], ["3.3. Refatoração"],
      ["3.4. Aprendizado de tecnologias"], ["3.5. Guia de estudos"]
    ]
  },
  {
    icon: "⚙", title: "Modelos Personalizados", topics: [
      ["4.1. Definição"], ["4.2. API da OpenAI"], ["4.3. Documentação"],
      ["4.3.1. Criação", "sub"], ["4.3.2. Implementação", "sub"],
      ["4.4. Treinamento"], ["4.5. Avaliação"], ["4.6. Testes"], ["4.7. Publicação"]
    ]
  }
];

const skillsContainer = document.getElementById("technicalSkills");
technicalSkills.forEach((skill, index) => {
  const article = document.createElement("article");
  article.className = "skill-card reveal";
  const number = document.createElement("span");
  number.className = "skill-number";
  number.textContent = String(index + 1).padStart(2, "0");
  const text = document.createElement("p");
  text.textContent = skill;
  article.append(number, text);
  skillsContainer.append(article);
});

const knowledgeContainer = document.getElementById("knowledgeGrid");
knowledgeAreas.forEach((area) => {
  const article = document.createElement("article");
  article.className = "knowledge-card reveal";
  const heading = document.createElement("div");
  heading.className = "knowledge-head";
  const icon = document.createElement("span");
  icon.className = "knowledge-icon";
  icon.textContent = area.icon;
  const title = document.createElement("h3");
  title.textContent = area.title;
  heading.append(icon, title);
  const list = document.createElement("ol");
  area.topics.forEach(([topic, level]) => {
    const item = document.createElement("li");
    if (level) item.className = level;
    item.textContent = topic;
    list.append(item);
  });
  article.append(heading, list);
  knowledgeContainer.append(article);
});

// Animação das partículas/kagune estilizadas atravessando a Hero.
const fallingLayer = document.getElementById("fallingLayer");
for (let i = 0; i < 24; i++) {
  const particle = document.createElement("span");
  particle.className = "fall";
  particle.style.left = `${Math.random() * 100}%`;
  particle.style.setProperty("--length", `${35 + Math.random() * 100}px`);
  particle.style.setProperty("--duration", `${5 + Math.random() * 8}s`);
  particle.style.setProperty("--delay", `${-Math.random() * 12}s`);
  particle.style.setProperty("--angle", `${-18 + Math.random() * 36}deg`);
  particle.style.setProperty("--drift", `${-100 + Math.random() * 200}px`);
  particle.style.setProperty("--opacity", `${.2 + Math.random() * .65}`);
  fallingLayer.append(particle);
}

// Menu mobile.
const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");
menuToggle.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
}));

// Destaque do item de navegação conforme a seção visível.
const navLinks = [...document.querySelectorAll(".nav-link")];
const sections = [...document.querySelectorAll("main section[id]")];
const sectionObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(link => link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`));
    }
  });
}, { rootMargin: "-35% 0px -55% 0px" });
sections.forEach(section => sectionObserver.observe(section));

// Entrada suave dos elementos.
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: .08 });
document.querySelectorAll(".reveal").forEach(element => revealObserver.observe(element));

// Foto de perfil opcional: escolhida localmente, sem enviar para servidor.
document.getElementById("photoInput").addEventListener("change", event => {
  const file = event.target.files?.[0];
  if (!file) return;
  if (!file.type.startsWith("image/")) {
    alert("Selecione um arquivo de imagem.");
    return;
  }
  const reader = new FileReader();
  reader.onload = () => {
    const preview = document.getElementById("profilePreview");
    preview.src = reader.result;
    preview.hidden = false;
    document.querySelector(".photo-placeholder").hidden = true;
  };
  reader.readAsDataURL(file);
});

document.getElementById("year").textContent = new Date().getFullYear();
