const bookingForm = document.getElementById("bookingForm");
const formMessage = document.getElementById("formMessage");
const artistSelect = document.getElementById("artistSelect");

const urlParams = new URLSearchParams(window.location.search);
const preselectedArtist = urlParams.get("artist");

if (artistSelect && (preselectedArtist === "Ghostly" || preselectedArtist === "Amr Diab")) {
  artistSelect.value = preselectedArtist;
}

if (bookingForm && formMessage) {
  bookingForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const selectedArtist = artistSelect ? artistSelect.value : "Ghostly";
    const fullName = document.getElementById("fullName").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const notes = document.getElementById("notes").value.trim();

    if (!fullName || !email || !phone || !notes) {
      formMessage.textContent = "يرجى إدخال جميع الحقول المطلوبة.";
      formMessage.style.color = "#f87171";
      return;
    }

    if (!email.includes("@") || !email.includes(".")) {
      formMessage.textContent = "يرجى إدخال بريد إلكتروني صحيح.";
      formMessage.style.color = "#f87171";
      return;
    }

    formMessage.textContent = "تم استلام طلب حجز حفل " + selectedArtist + " بنجاح.";
    formMessage.style.color = "#4ade80";
    bookingForm.reset();
  });
}