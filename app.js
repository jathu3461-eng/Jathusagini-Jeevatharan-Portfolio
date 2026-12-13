const canvas = document.querySelector("#starfield");
const ctx = canvas.getContext("2d");
const themeToggle = document.querySelector("#themeToggle");
const toast = document.querySelector("#toast");
let width = 0;
let height = 0;
let stars = [];

function resizeCanvas() {
  const ratio = Math.min(window.devicePixelRatio || 1, 2);
  width = window.innerWidth;
  height = window.innerHeight;
  canvas.width = width * ratio;
  canvas.height = height * ratio;
  canvas.style.width = `${width}px`;
  canvas.style.height = `${height}px`;
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  const count = width < 700 ? 80 : 150;
  stars = Array.from({ length: count }, () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    z: Math.random() * 1.2 + 0.2,
    size: Math.random() * 1.8 + 0.4,
  }));
}

function drawStars() {
  ctx.clearRect(0, 0, width, height);
  const isLight = document.body.classList.contains("light-theme");
  ctx.fillStyle = isLight ? "#f6f9ff" : "#03050b";
  ctx.fillRect(0, 0, width, height);

  for (const star of stars) {
    star.y += star.z * 0.2;
    star.x += Math.sin(star.y * 0.006) * 0.08;
    if (star.y > height + 8) {
      star.y = -8;
      star.x = Math.random() * width;
    }
    const glow = Math.min(1, star.z);
    ctx.beginPath();
    ctx.fillStyle = isLight
      ? `rgba(0, 119, 182, ${0.16 + glow * 0.34})`
      : `rgba(120, 226, 255, ${0.26 + glow * 0.6})`;
    ctx.arc(star.x, star.y, star.size * star.z, 0, Math.PI * 2);
    ctx.fill();
  }

  requestAnimationFrame(drawStars);
}

resizeCanvas();
drawStars();
window.addEventListener("resize", resizeCanvas);

function applyTheme(theme) {
  const isLight = theme === "light";
  document.body.classList.toggle("light-theme", isLight);
  themeToggle.querySelector("span").textContent = isLight ? "☀" : "☾";
  themeToggle.setAttribute("aria-label", isLight ? "Switch to dark mode" : "Switch to light mode");
  localStorage.setItem("portfolio-theme", theme);
}

applyTheme(localStorage.getItem("portfolio-theme") || "dark");

themeToggle.addEventListener("click", () => {
  const nextTheme = document.body.classList.contains("light-theme") ? "dark" : "light";
  applyTheme(nextTheme);
});

function showToast(message, duration = 2400) {
  toast.textContent = message;
  toast.classList.add("show");
  window.setTimeout(() => toast.classList.remove("show"), duration);
}

const revealObserver = new IntersectionObserver(
  (entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    }
  },
  { threshold: 0.18 }
);

document.querySelectorAll(".reveal").forEach((element) => revealObserver.observe(element));

document.querySelectorAll(".project-card").forEach((card) => {
  card.addEventListener("pointermove", (event) => {
    const bounds = card.getBoundingClientRect();
    const x = event.clientX - bounds.left;
    const y = event.clientY - bounds.top;
    const rotateX = (y / bounds.height - 0.5) * -9;
    const rotateY = (x / bounds.width - 0.5) * 9;
    card.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-3px)`;
  });
  card.addEventListener("pointerleave", () => {
    card.style.transform = "";
  });
});

const chatLauncher = document.querySelector("#chatLauncher");
const chatbot = document.querySelector("#chatbot");
const closeChat = document.querySelector("#closeChat");
const chatForm = document.querySelector("#chatForm");
const chatInput = document.querySelector("#chatInput");
const chatLog = document.querySelector("#chatLog");


function openChat() {
  chatbot.classList.add("open");
  chatbot.setAttribute("aria-hidden", "false");
  chatInput.focus();
}

function closeChatPanel() {
  chatbot.classList.remove("open");
  chatbot.setAttribute("aria-hidden", "true");
}

function addMessage(text, type) {
  const message = document.createElement("p");
  message.className = type;
  message.textContent = text;
  chatLog.appendChild(message);
  chatLog.scrollTop = chatLog.scrollHeight;
}

function addBotMessage(text) {
  addMessage(text, "bot");
  if ("speechSynthesis" in window && chatbot.classList.contains("open")) {
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 0.96;
    utterance.pitch = 0.9;
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(utterance);
  }
}

function assistantReply(question) {
  const q = question.toLowerCase().trim();

  // Greetings
  if (/^(hi|hello|hey|greetings|howdy|yo|vanakkam)(\s|$)/.test(q)) {
    return "Hello! I am Jathusagini's virtual assistant. I can help you with details about her projects, skills, education, certificates, work experience, and contact information. What would you like to know?";
  }
  if (q.includes("who are you") || q.includes("your name") || q.includes("who is jathu") || q.includes("what is your name")) {
    return "I am the portfolio assistant for Jathusagini Jeevatharan. She is a Software Engineer undergraduate at SLIIT Northern University and a BA (Hons) Translation Studies student at the University of Jaffna.";
  }

  // Projects
  if (q.includes("project") || q.includes("portfolio") || q.includes("work") || q.includes("build") || q.includes("develop")) {
    return "Jathusagini has worked on several practical projects:\n\n" +
           "1. **GovConnect Mobile App**: A React Native & Expo app connecting citizens with government authorities.\n" +
           "2. **AI Veterinary Diagnostic Tool**: Detects animal skin infections using EfficientNet & TensorFlow/Keras.\n" +
           "3. **E-Commerce Website**: A responsive online shop built with HTML, CSS, JS, Node.js, and MySQL.\n" +
           "4. **Student Management System**: Web app for managing student academic records using PHP/Node.js & MySQL.\n" +
           "5. **Movie Ticket Booking System**: Feature-rich booking flow using Java web technologies.\n\n" +
           "Which one would you like to know more about?";
  }
  if (q.includes("govconnect") || q.includes("gov connect") || q.includes("government")) {
    return "GovConnect is a mobile application built with React Native and Expo. It allows citizens to submit public complaints, track division-wise mappings (DS/GN), and receive real-time updates and push notifications from administrators.";
  }
  if (q.includes("veterinary") || q.includes("ai tool") || q.includes("diagnostic") || q.includes("animal")) {
    return "The AI Veterinary Diagnostic Tool is a deep learning project that classifies animal skin infections to support health diagnostics. It uses Python, TensorFlow/Keras, and the EfficientNet architecture for high-accuracy image recognition.";
  }
  if (q.includes("e-commerce") || q.includes("shop") || q.includes("market")) {
    return "The E-Commerce Website is a responsive web application that lets users browse products, manage a shopping cart, and simulate purchases. Built using HTML, CSS, JavaScript, Node.js, and MySQL.";
  }
  if (q.includes("student") || q.includes("management system")) {
    return "The Student Management System helps educational institutions manage records, enrollments, and academic details. It is implemented with HTML, CSS, JavaScript, PHP/Node.js, and MySQL.";
  }
  if (q.includes("movie") || q.includes("ticket") || q.includes("booking")) {
    return "The Movie Ticket Booking System is a web application with dynamic seat selection and tickets booking features. It is built using Java, HTML, CSS, JavaScript, Node.js, and MySQL.";
  }

  // Skills
  if (q.includes("skill") || q.includes("stack") || q.includes("strength") || q.includes("expert")) {
    return "Jathusagini's key strengths include:\n" +
           "• Full-Stack Web Development (HTML, CSS, JavaScript, Node.js, PHP, Java, MySQL)\n" +
           "• AI & Machine Learning (Python, TensorFlow, Deep Learning)\n" +
           "• API Integration & clean architecture\n" +
           "• Problem Solving & Code Review\n" +
           "• Technical Translation (English/Tamil) & communication.";
  }
  if (q.includes("java") || q.includes("python") || q.includes("javascript") || q.includes("js") || q.includes("php") || q.includes("mysql") || q.includes("sql")) {
    return "She is proficient in programming languages like Java, Python, and JavaScript/Node.js, as well as PHP. She uses MySQL for database management and TensorFlow/Keras for AI/Deep Learning.";
  }

  // Education
  if (q.includes("education") || q.includes("degree") || q.includes("study") || q.includes("university") || q.includes("sliit") || q.includes("jaffna")) {
    return "Jathusagini has a unique double-degree academic background:\n" +
           "1. BSc (Hons) in Information Technology Specialized in Software Engineering at SLIIT Northern Uni (2024 - 2028)\n" +
           "2. BA (Hons) in Translation Studies at the University of Jaffna (2024 - 2028)";
  }

  // Experience
  if (q.includes("experience") || q.includes("work") || q.includes("job") || q.includes("intern") || q.includes("translation")) {
    return "She worked as an Intern Translator at the Divisional Secretariat Valikamam South West, Sandilipay (Nov 2026 - Dec 2026). She translated complex official documents with 98% accuracy, utilizing CAT tools to improve efficiency.";
  }

  // Resume
  if (q.includes("resume") || q.includes("cv")) {
    return "You can download her complete Resume/CV using the 'Download Resume' button in the Hero section or the Contact section.";
  }

  // Contact
  if (q.includes("contact") || q.includes("email") || q.includes("phone") || q.includes("mail") || q.includes("address") || q.includes("location")) {
    return "You can contact Jathusagini via:\n" +
           "• Email: jathu3461@gmail.com\n" +
           "• Location: Mavady Alaya Veethy, Chankanai\n" +
           "• GitHub: github.com/jathu3461-eng\n" +
           "• LinkedIn: linkedin.com/in/jathusaginijeevatharan04/\n\n" +
           "You can also use the 'Contact' form on this page to send a message directly to her inbox.";
  }

  // Hire
  if (q.includes("hire") || q.includes("available") || q.includes("offer") || q.includes("vacancy")) {
    return "Jathusagini is available for software engineering roles, full-stack developer internships, and technical collaboration. Please reach out via email (jathu3461@gmail.com) or submit a message through the contact form!";
  }

  // Certificates
  if (q.includes("certificate") || q.includes("certification") || q.includes("uom") || q.includes("cisco")) {
    return "Her certifications include:\n" +
           "• Web Development & Programming in Python from University of Moratuwa (UOM) Open Learning\n" +
           "• Python Essentials badge from Cisco Networking Academy.";
  }

  // Help
  if (q.includes("help") || q.includes("do") || q.includes("can you")) {
    return "I can answer questions like:\n" +
           "• 'What projects has she done?'\n" +
           "• 'Tell me about her skills'\n" +
           "• 'Where does she study?'\n" +
           "• 'How can I contact her?'\n" +
           "• 'What is her work experience?'";
  }

  return "I'm not sure I fully understand that question. Could you ask about Jathusagini's projects, skills, education, experience, or how to contact her?";
}

chatLauncher.addEventListener("click", openChat);
closeChat.addEventListener("click", closeChatPanel);

chatForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const text = chatInput.value.trim();
  if (!text) return;
  addMessage(text, "user");
  chatInput.value = "";
  window.setTimeout(() => addBotMessage(assistantReply(text)), 420);
});



const resumeDownloads = document.querySelectorAll("[download='Jathusagini-Jeevatharan-Resume.pdf']");

resumeDownloads.forEach((downloadLink) => {
  downloadLink.addEventListener("click", () => {
    showToast("Download Started");
  });
});

document.querySelector("#contactForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const submitButton = form.querySelector("button[type='submit']");
  const originalButtonText = submitButton.textContent;

  submitButton.disabled = true;
  submitButton.textContent = "Sending...";

  const data = new FormData(form);
  const name = String(data.get("name") || "").trim();
  const email = String(data.get("email") || "").trim();
  const message = String(data.get("message") || "").trim();

  fetch("https://formsubmit.co/ajax/jathu3461@gmail.com", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Accept": "application/json"
    },
    body: JSON.stringify({
      name: name,
      email: email,
      message: message,
      _subject: `New Portfolio Message from ${name}`
    })
  })
  .then(response => {
    if (response.ok) {
      showToast("Message sent successfully!");
      form.reset();
    } else {
      showToast("Failed to send message. Please try again.");
    }
  })
  .catch(error => {
    console.error("Error submitting contact form:", error);
    showToast("Error sending message. Please check your connection.");
  })
  .finally(() => {
    submitButton.disabled = false;
    submitButton.textContent = originalButtonText;
  });
});

document.querySelectorAll(".avatar-face img").forEach((image) => {
  image.setAttribute("draggable", "false");
  image.addEventListener("contextmenu", (event) => event.preventDefault());
  image.addEventListener("dragstart", (event) => event.preventDefault());
});

document.addEventListener("contextmenu", (event) => {
  if (event.target.closest(".avatar-face")) {
    event.preventDefault();
  }
});

document.addEventListener("keydown", (event) => {
  const key = event.key.toLowerCase();
  const saveShortcut = (event.ctrlKey || event.metaKey) && key === "s";
  const printShortcut = (event.ctrlKey || event.metaKey) && key === "p";
  if (saveShortcut || printShortcut || key === "printscreen") {
    event.preventDefault();
    showToast("Profile image download is disabled");
  }
});
