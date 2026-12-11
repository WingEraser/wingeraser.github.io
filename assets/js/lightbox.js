(function () {
  var dialog = document.getElementById("lightbox");
  if (!dialog) return;

  var image = dialog.querySelector(".lightbox-image");
  var closeButton = dialog.querySelector(".lightbox-close");
  var lastTrigger = null;

  function closeLightbox() {
    if (dialog.open) dialog.close();
  }

  document.querySelectorAll("[data-lightbox]").forEach(function (trigger) {
    trigger.addEventListener("click", function () {
      var full = trigger.getAttribute("data-full");
      var thumbnail = trigger.querySelector("img");
      if (!full || !thumbnail) return;

      lastTrigger = trigger;
      image.src = full;
      image.alt = thumbnail.alt || "";
      document.documentElement.classList.add("lightbox-open");
      dialog.showModal();
      closeButton.focus();
    });
  });

  closeButton.addEventListener("click", closeLightbox);

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && dialog.open) {
      event.preventDefault();
      closeLightbox();
    }
  });

  dialog.addEventListener("click", function (event) {
    if (event.target === dialog) closeLightbox();
  });

  dialog.addEventListener("close", function () {
    image.removeAttribute("src");
    image.alt = "";
    document.documentElement.classList.remove("lightbox-open");
    if (lastTrigger) lastTrigger.focus();
  });
})();
