// Smooth scroll for navigation buttons
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", function(e) {
    e.preventDefault();
    document.querySelector(this.getAttribute("href"))
      .scrollIntoView({ behavior: "smooth" });
  });
});

// Quiz scoring logic
document.addEventListener("DOMContentLoaded", () => {
  const quizForm = document.querySelector("#quiz form");
  const resultBox = document.createElement("div");
  resultBox.className = "quiz-result";
  quizForm.appendChild(resultBox);

  quizForm.addEventListener("submit", function(e) {
    e.preventDefault();

    // Correct answers
    const answers = {
      q1: "Spear Phishing",
      q2: "156",
      q3: "$2.4M",
      q4: "Unpatched Systems",
      q5: "Multi-Factor Authentication"
    };

    let score = 0;
    let total = Object.keys(answers).length;

    // Check each answer
    for (let q in answers) {
      const selected = quizForm.querySelector(`input[name="${q}"]:checked`);
      if (selected && selected.nextSibling.textContent.trim() === answers[q]) {
        score++;
      }
    }

    // Show result
    resultBox.innerHTML = `<p>You scored <strong>${score}/${total}</strong>.</p>`;
    if (score === total) {
      resultBox.innerHTML += "<p>Excellent! You understood the case study thoroughly.</p>";
    } else {
      resultBox.innerHTML += "<p>Review the sections again to improve your score.</p>";
    }
  });
});
