
document.addEventListener("DOMContentLoaded", () => {
  const caseGrid = document.getElementById("caseGrid");
  const modal = document.getElementById("caseModal");
  const menuToggle = document.getElementById("menuToggle");
  const mainNav = document.getElementById("mainNav");

  // Create case cards from cases.js
  window.BERMUDA_CASES.forEach((item) => {
    const card = document.createElement("article");
    card.className = "case-card";

    card.innerHTML = `
      <div class="case-top">
        <span>FILE ${item.id}</span>
        <span>● ARCHIVED</span>
      </div>

      <div class="case-icon">${item.icon}</div>

      <h3>${item.title}</h3>
      <p>${item.teaser}</p>

      <div class="case-meta">
        ${item.date} // ${item.category}
      </div>

      <button class="case-open" type="button">
        OPEN CASE FILE ↗
      </button>
    `;

    card.querySelector("button").addEventListener("click", () => {
      openCase(item);
    });

    caseGrid.appendChild(card);
  });

  // Open a case file
  function openCase(item) {
    document.getElementById("modalNumber").textContent =
      `CASE FILE ${item.id} / ${item.category}`;

    document.getElementById("modalTitle").textContent = item.title;
    document.getElementById("modalDate").textContent = item.date;
    document.getElementById("modalSummary").textContent = item.summary;

    const facts = document.getElementById("modalFacts");
    const unknowns = document.getElementById("modalUnknowns");

    facts.replaceChildren();
    unknowns.replaceChildren();

    item.facts.forEach((fact) => {
      const li = document.createElement("li");
      li.textContent = fact;
      facts.appendChild(li);
    });

    item.unknowns.forEach((point) => {
      const li = document.createElement("li");
      li.textContent = point;
      unknowns.appendChild(li);
    });

    document.getElementById("modalSources").textContent =
      item.sources;

    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";

    document.getElementById("modalClose").focus();
  }

  // Close a case file
  function closeCase() {
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  document.getElementById("modalClose")
    .addEventListener("click", closeCase);

  modal.addEventListener("click", (event) => {
    if (event.target.dataset.close === "true") {
      closeCase();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (
      event.key === "Escape" &&
      modal.classList.contains("open")
    ) {
      closeCase();
    }
  });

  // Mobile navigation
  menuToggle.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("show");

    menuToggle.setAttribute(
      "aria-expanded",
      String(isOpen)
    );
  });

  mainNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mainNav.classList.remove("show");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });

  // Investigator quiz
  const quizOptions =
    document.querySelectorAll("#quizOptions button");

  const quizFeedback =
    document.getElementById("quizFeedback");

  quizOptions.forEach((button) => {
    button.addEventListener("click", () => {
      quizOptions.forEach((option) => {
        option.classList.remove("correct", "incorrect");
        option.disabled = true;
      });

      if (button.dataset.answer === "b") {
        button.classList.add("correct");

        quizFeedback.textContent =
          "Correct. NOAA says there is no evidence of unusually frequent disappearances in this region.";
      } else {
        button.classList.add("incorrect");

        document.querySelector('[data-answer="b"]')
          .classList.add("correct");

        quizFeedback.textContent =
          "Not quite. The strongest answer is the one supported by the available evidence.";
      }
    });
  });

  // Save investigation progress on this device
  const completeButton =
    document.getElementById("completeButton");

  const completionMessage =
    document.getElementById("completionMessage");

  const saved =
    localStorage.getItem("bermudaFilesReviewed");

  if (saved === "yes") {
    completeButton.textContent =
      "INVESTIGATION REVIEWED ✓";

    completionMessage.textContent =
      "Review status saved on this device.";
  }

  completeButton.addEventListener("click", () => {
    localStorage.setItem("bermudaFilesReviewed", "yes");

    completeButton.textContent =
      "INVESTIGATION REVIEWED ✓";

    completionMessage.textContent =
      "Review status saved on this device.";
  });
});
