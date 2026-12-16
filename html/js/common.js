(function () {
  "use strict";

  document.addEventListener("DOMContentLoaded", function () {
    if (window.CardCache) {
      window.CardCache.fetchAndCacheCard();
    }

    var modal = document.getElementById("commentModal");
    if (!modal) return;

    var modalBox = modal.querySelector(".modal-box");
    var openButtons = document.querySelectorAll(".js-open-comment-modal");
    var closeButtons = modal.querySelectorAll(".js-close-comment-modal");

    function openModal() {
      modal.classList.remove("hidden");
    }

    function closeModal() {
      modal.classList.add("hidden");
    }

    openButtons.forEach(function (btn) {
      btn.addEventListener("click", openModal);
    });

    closeButtons.forEach(function (btn) {
      btn.addEventListener("click", closeModal);
    });

    modal.addEventListener("click", closeModal);

    if (modalBox) {
      modalBox.addEventListener("click", function (e) {
        e.stopPropagation();
      });
    }
  });
})();
