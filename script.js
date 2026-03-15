const contactForm = document.getElementById("contactForm");

if (contactForm) {
  contactForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    if (name === "" || email === "" || message === "") {
      alert("Semua field harus diisi.");
      return;
    }

    if (!email.includes("@") || !email.includes(".")) {
      alert("Format email tidak valid.");
      return;
    }

    alert("Pesan berhasil dikirim. Terima kasih sudah menghubungi Kids Fun!");
    contactForm.reset();
  });
}