// إضافة حركة للبطاقات عند التمرير (ظهور تدريجي)
document.addEventListener("DOMContentLoaded", () => {
  const elements = document.querySelectorAll(".feature-item, .car-card, .about-text, .about-image");

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.animation = "fadeIn 1s ease forwards";
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1
  });

  elements.forEach(el => {
    el.style.opacity = 0;
    observer.observe(el);
  });
});
const questions = document.querySelectorAll(".faq-question");

  questions.forEach((btn) => {
    btn.addEventListener("click", () => {
      const answer = btn.nextElementSibling;
      const icon = btn.querySelector(".icon");
      const isActive = btn.classList.contains("active");

      // إغلاق الكل
      document.querySelectorAll(".faq-answer").forEach((ans) => {
        ans.style.maxHeight = null;
      });
      document.querySelectorAll(".faq-question").forEach((q) => {
        q.classList.remove("active");
        q.querySelector(".icon").textContent = "+";
      });

      // فتح أو إغلاق الحالي
      if (!isActive) {
        btn.classList.add("active");
        answer.style.maxHeight = answer.scrollHeight + "px";
        icon.textContent = "-";
      }
    });
  });
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('nav-menu');

    hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    });
    