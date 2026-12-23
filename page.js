// Marks the device this page is open on.
const agent = navigator.userAgent;
const os = /iPhone|iPad/.test(agent) || (/Macintosh/.test(agent) && navigator.maxTouchPoints > 1) ? "ios"
  : /Android/.test(agent) ? "android" : /Macintosh/.test(agent) ? "mac" : /Windows/.test(agent) ? "windows" : null;
const heading = os && document.querySelector(`[data-os="${os}"] h3`);
if (heading) heading.insertAdjacentHTML("beforeend", '<span class="here">You\'re here</span>');

// The bots look at the mouse, as they do in Desk.
if (matchMedia("(hover: hover) and (prefers-reduced-motion: no-preference)").matches) {
  const faces = [...document.querySelectorAll(".faces .face")];
  const REACH = 7;
  let next = 0;
  addEventListener("pointermove", ({ clientX, clientY }) => {
    cancelAnimationFrame(next);
    next = requestAnimationFrame(() => {
      const boxes = faces.map((face) => face.getBoundingClientRect());
      faces.forEach((face, i) => {
        const x = clientX - (boxes[i].left + boxes[i].width / 2);
        const y = clientY - (boxes[i].top + boxes[i].height / 2);
        const far = Math.hypot(x, y) || 1;
        const pull = Math.min(1, far / 200) * REACH;
        face.style.setProperty("--x", `${(x / far) * pull}px`);
        face.style.setProperty("--y", `${(y / far) * pull}px`);
      });
    });
  }, { passive: true });
}
