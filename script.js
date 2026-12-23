document.addEventListener("DOMContentLoaded", () => {
  const yearEl = document.getElementById("current-year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  const form = document.getElementById("contact-form");
  const statusEl = document.getElementById("form-status");
  if (!form || !statusEl) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = form.elements.name.value.trim();
    const email = form.elements.email.value.trim();
    const message = form.elements.message.value.trim();

    statusEl.className = "form-status";

    if (!name || !email || !message) {
      statusEl.textContent = "Vui lòng điền đầy đủ họ tên, email và nội dung.";
      statusEl.classList.add("is-error");
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
      statusEl.textContent = "Địa chỉ email chưa hợp lệ.";
      statusEl.classList.add("is-error");
      form.elements.email.focus();
      return;
    }

    statusEl.textContent = `Cảm ơn ${name}! Đã ghi nhận lời nhắn (chế độ mẫu, chưa gửi máy chủ).`;
    statusEl.classList.add("is-success");
    form.reset();
  });
});
