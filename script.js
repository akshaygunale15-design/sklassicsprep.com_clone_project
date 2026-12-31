const modal = document.getElementById("app-modal");
const modalTitle = document.getElementById("modal-title");
const modalBody = document.getElementById("modal-body");
const closeBtn = modal?.querySelector(".modal-close");

function openModal(title, htmlContent) {
  if (!modal || !modalTitle || !modalBody) return;
  modalTitle.textContent = title;
  modalBody.innerHTML = htmlContent;
  modal.hidden = false;
}

function closeModal() {
  if (!modal) return;
  modal.hidden = true;
}

closeBtn?.addEventListener("click", closeModal);
modal?.addEventListener("click", (e) => {
  if (e.target === modal) closeModal();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !modal?.hidden) closeModal();
});

// Login / Register / Free Trial modal
document.querySelectorAll("[data-auth]").forEach((el) => {
  el.addEventListener("click", (e) => {
    e.preventDefault();
    const isLogin = el.dataset.auth === "login";
    const mode = isLogin ? "Login" : "Create Account (7-Day Free Trial)";
    openModal(
      mode,
      `
      <p style="color:#94a3b8;font-size:0.9rem;">Enter your details to continue on Sklassics Quiz.</p>
      <form class="modal-form" id="auth-form">
        <input type="email" required placeholder="Email address" />
        <input type="password" required placeholder="Password" />
        <button type="submit" class="btn-gradient">${isLogin ? "Login" : "Start Free Trial"}</button>
      </form>
      `
    );

    document.getElementById("auth-form")?.addEventListener("submit", (ev) => {
      ev.preventDefault();
      modalBody.innerHTML = `<p style="color:#10b981;margin-top:12px;">Signed in for demo. Connect this form to your backend auth API.</p>`;
    });
  });
});

// Quiz card launch
document.querySelectorAll(".quiz-link[data-quiz]").forEach((link) => {
  link.addEventListener("click", (e) => {
    e.preventDefault();
    const quizName = link.dataset.quiz;
    const levels = link.dataset.levels || "1";
    openModal(
      quizName,
      `
      <p style="color:#94a3b8;margin-top:8px;">This track has <strong>${levels}</strong> level(s).</p>
      <p style="color:#94a3b8;font-size:0.88rem;margin-top:8px;">Replace this modal with <code>window.location.href = 'quiz.html?track=...'</code> once your quiz page is ready.</p>
      `
    );
  });
});

// Exams / Quizzes / Live Test info modals
document.querySelectorAll("[data-modal]").forEach((el) => {
  el.addEventListener("click", (e) => {
    e.preventDefault();
    const type = el.dataset.modal;
    if (type === "exams") {
      openModal(
        "All 50+ Exams",
        "<p style='color:#94a3b8;margin-top:8px;'>NEET, JEE Main, JEE Advanced, EAMCET, GATE, UPSC, CAT, CUET, NDA, SSC, and state CETs.</p>"
      );
    } else if (type === "quizzes") {
      window.location.href = "https://sklassicsprep.com/login";
      
    } else if (type === "live") {
      openModal(
        "India-Scale Live Test",
        "<p style='color:#94a3b8;margin-top:8px;'>Next mock slot opens at 6:00 PM IST with All India Rank &amp; analytics.</p>"
      );
    }
  });
});
