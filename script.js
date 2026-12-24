
const scenes = document.querySelectorAll(".scene");
const motionButton = document.getElementById("motion");
const reducedMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)"
);

function showScene(scene) {
  scene.classList.add("visible");
}

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        showScene(entry.target);
      }
    });
  }, { threshold: 0.12 });

  scenes.forEach((scene) => observer.observe(scene));
} else {
  scenes.forEach(showScene);
}

function setPaused(paused) {
  document.body.classList.toggle("paused", paused);
  motionButton.textContent = paused ? "Play motion" : "Pause motion";
  motionButton.setAttribute("aria-pressed", String(paused));
}

motionButton.addEventListener("click", () => {
  setPaused(!document.body.classList.contains("paused"));
});

if (reducedMotion.matches) {
  scenes.forEach(showScene);
  motionButton.hidden = true;
}
