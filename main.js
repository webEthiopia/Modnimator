/*
  Code Of Modnimator
  Owner: Michael Mekonnen(github:webEthiopia) 2026, Licensed by MIT.
*/

import { Matrix } from "./math/index.js";

// Main Panel System

const panels = document.querySelectorAll(".panel");

let draggedPanel = null;

const isValid = (panel) => {
  if (!panel) return false;
  return (
    panel.dataset.area === "center" ||
    panel.id === "center-workspace" ||
    panel.id === "scene" ||
    panel.id === "terminal" ||
    panel.id === "editor"
  );
};

document.querySelectorAll(".drag-handle").forEach((handle) => {
  handle.addEventListener("dragstart", (e) => {
    const panel = handle.closest(".panel");

    if (isValid(panel)) {
      e.preventDefault();
      return;
    }

    draggedPanel = panel;
    setTimeout(() => (draggedPanel.style.opacity = "0.5"), 0);
  });

  handle.addEventListener("dragend", () => {
    if (draggedPanel) draggedPanel.style.opacity = "1";
    draggedPanel = null;
  });
});

panels.forEach((panel) => {
  panel.addEventListener("dragover", (e) => {
    e.preventDefault();

    if (
      draggedPanel &&
      draggedPanel !== panel &&
      !isValid(draggedPanel) &&
      !isValid(panel)
    ) {
      panel.classList.add("drag-over");
    }
  });

  panel.addEventListener("dragleave", () => {
    panel.classList.remove("drag-over");
  });

  panel.addEventListener("drop", (e) => {
    e.preventDefault();
    panel.classList.remove("drag-over");

    if (
      draggedPanel &&
      draggedPanel !== panel &&
      !isValid(draggedPanel) &&
      !isValid(panel)
    ) {
      const targetArea = panel.dataset.area;
      panel.dataset.area = draggedPanel.dataset.area;
      draggedPanel.dataset.area = targetArea;
    }
  });
});

function initPanelResizers() {
  let activeResizer = null;

  function startResize(type) {
    activeResizer = type;
    document.body.style.userSelect = "none";

    document
      .querySelectorAll("iframe, canvas")
      .forEach((el) => (el.style.pointerEvents = "none"));

    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseup", stopResize);
  }

  function onMouseMove(e) {
    if (!activeResizer) return;
    if (activeResizer === "right") {
      const width = Math.max(
        200,
        Math.min(document.body.clientWidth - e.clientX, 600),
      );
      document.documentElement.style.setProperty(
        "--right-width",
        `${width}px`,
      );
    } else if (activeResizer === "bottom") {
      const height = Math.max(
        150,
        Math.min(document.body.clientHeight - e.clientY, 500),
      );
      document.documentElement.style.setProperty(
        "--bottom-height",
        `${height}px`,
      );
    }
  }

  function stopResize() {
    if (!activeResizer) return;
    activeResizer = null;
    document.body.style.userSelect = "";

    document
      .querySelectorAll("iframe, canvas")
      .forEach((el) => (el.style.pointerEvents = ""));

    window.removeEventListener("mousemove", onMouseMove);
    window.removeEventListener("mouseup", stopResize);
  }

  document
    .getElementById("resizer-right")
    ?.addEventListener("mousedown", () => startResize("right"));
  document
    .getElementById("resizer-bottom")
    ?.addEventListener("mousedown", () => startResize("bottom"));
}

initPanelResizers()

/**
 * @type {HTMLCanvasElement}
 */
const scene = document.getElementById("scene-view")
const sceneCtx = scene.getContext("2d")

const A = new Matrix(
  [2,0],
  [0,3],
  [0,2]
);

console.log(A.determinant());