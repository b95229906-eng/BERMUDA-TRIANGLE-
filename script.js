
document.addEventListener("DOMContentLoaded", () => {
  const caseGrid = document.getElementById("caseGrid");
  const modal = document.getElementById("caseModal");
  const menuToggle = document.getElementById("menuToggle");
  const mainNav = document.getElementById("mainNav");

  // Create a photograph and caption for a case.
  function createCaseImage(item, compact = false) {
    const figure = document.createElement("figure");

    figure.style.margin = compact ? "20px 0 12px" : "20px 0";
    figure.style.width = "100%";

    const image = document.createElement("img");
    image.src = item.image;
    image.alt = item.imageAlt;
    image.loading = "lazy";
    image.style.display = "block";
    image.style.width = "100%";
    image.style.height = compact ? "175px" : "auto";
    image.style.maxHeight = compact ? "175px" : "340px";
    image.style.objectFit = "cover";
    image.style.border = "1px solid rgba(168,190,199,.18)";
    image.style.background = "#101e2a";

    const caption = document.createElement("figcaption");
    caption.textContent = item.imageCaption;
    caption.style.color = "#a4b0b6";
    caption.style.fontSize = "10px";
    caption.style.lineHeight = "1.5";
    caption.style.marginTop = "8px";

    image.addEventListener("error", () => {
      image.alt = "Photograph could not be loaded.";
      image.style.display = "none";
      caption.textContent = "Image currently unavailable.";
    });

    figure.append(image, caption);
    return figure;
  }

  // Build the case cards.
  if (caseGrid && Array.isArray(window.BERMUDA_CASES)) {
    window.BERMUDA_CASES.forEach((item) => {
      const card = document.createElement("article");
      card.className = "case-card";

      card.innerHTML = `
        <div class="case-top">
          <span>FILE ${item.id}</span>
          <span>● ARCHIVED</span>
        </div>

        <div class="case-icon" aria-hidden="true">${item.icon}</div>

        <h3>${item.title}</h3>
        <p>${item.teaser}</p>

        <div class="case-meta">
          ${item.date} &nbsp; // &nbsp; ${item.category}
        </div>

        <button class="case-open" type="button">
          OPEN CASE FILE ↗
        </button>
      `;

      // Put the photograph directly below the file heading.
      const imageFigure = createCaseImage(item, true);
      card.querySelector(".case-top").after(imageFigure);

      card.querySelector(".case-open").addEventListener("click", () => {
        openCase(item);
      });

      caseGrid.appendChild(card);
    });
  }

  // Open a case file.
  function openCase(item) {
    document.getElementById("modalNumber").textContent =
      `CASE FILE ${item.id} / ${item.category}`;

    document.getElementById("modalTitle").textContent = item.title;
    document.getElementById("modalDate").textContent = item.date;
    document.getElementById("modalSummary").textContent = item.summary;

    const summary = document.getElementById("modalSummary");

    // Remove the previous case photograph.
    const oldImage = document.getElementById("modalCaseImage");
    if (oldImage) oldImage.remove();

    // Add the photograph for the selected case.
    const imageFigure = createCaseImage(item, false);
    imageFigure.id = "modalCaseImage";
    summary.before(imageFigure);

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

    document.getElementById("modalSources").textContent = item.sources;

    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";

    document.getElementById("modalClose").focus();
  }

  // Close a case file.
  function closeCase() {
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  document.getElementById("modalClose").addEventListener("click", closeCase);

  modal.addEventListener("click", (event) => {
    if (event.target.dataset.close === "true") {
      closeCase();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && modal.classList.contains("open")) {
      closeCase();
    }
  });

  // Mobile navigation.
  menuToggle.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("show");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  mainNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mainNav.classList.remove("show");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });

  // Evidence knowledge-check.
  const quizOptions = document.querySelectorAll("#quizOptions button");
  const quizFeedback = document.getElementById("quizFeedback");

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

        const correctAnswer = document.querySelector(
          '#quizOptions [data-answer="b"]'
        );

        if (correctAnswer) {
          correctAnswer.classList.add("correct");
        }

        quizFeedback.textContent =
          "Not quite. The strongest answer is the one supported by the available evidence.";
      }
    });
  });

  // Save the review status in this browser.
  const completeButton = document.getElementById("completeButton");
  const completionMessage = document.getElementById("completionMessage");

  const saved = localStorage.getItem("bermudaFilesReviewed");

  if (saved === "yes") {
    completeButton.textContent = "INVESTIGATION REVIEWED ✓";
    completionMessage.textContent = "Review status saved on this device.";
  }

  completeButton.addEventListener("click", () => {
    localStorage.setItem("bermudaFilesReviewed", "yes");
    completeButton.textContent = "INVESTIGATION REVIEWED ✓";
    completionMessage.textContent = "Review status saved on this device.";
  });
});
