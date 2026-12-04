function updateOpenStatus() {
  const statusEl = document.getElementById("open-status");
  if (!statusEl) return;

  const now = new Date();
  const day = now.getDay(); // 0 = Sunday, 1..6 = Monday..Saturday
  const minutesNow = now.getHours() * 60 + now.getMinutes();

  // Monday - Saturday: 10:00 - 21:00; Sunday: closed
  const isOpen =
    day >= 1 &&
    day <= 6 &&
    minutesNow >= 10 * 60 &&
    minutesNow < 21 * 60;

  if (isOpen) {
    statusEl.textContent = "● Ανοιχτά τώρα";
    statusEl.classList.remove("is-closed");
  } else {
    statusEl.textContent = "● Κλειστά τώρα";
    statusEl.classList.add("is-closed");
  }
}

updateOpenStatus();