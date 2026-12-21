// estelle lee · doll: eyes follow the pointer, face leans toward it.
// The little bounce is CSS (see .doll-rig in styles.css).

(function () {
  "use strict";

  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var dolls = [].slice.call(document.querySelectorAll("[data-doll]"));
  if (!dolls.length || reduce) return;

  var EYE_X = 1.2;      // max eye shift, percent of the doll size
  var EYE_Y_UP = 0.7;
  var EYE_Y_DOWN = 0.6;
  var LEAN_X = 2.4;     // max face lean, percent of the doll size
  var LEAN_Y = 1.8;
  var TILT = 2.4;       // max tilt, degrees

  var items = dolls.map(function (el) {
    return {
      el: el,
      follow: el.querySelector(".doll-follow"),
      left: el.querySelector(".eye-iris--left"),
      right: el.querySelector(".eye-iris--right"),
      tx: 0,
      ty: 0,
      x: 0,
      y: 0
    };
  });

  var rafId = 0;
  var lastX = null;
  var lastY = null;

  function clamp(v) {
    return Math.max(-1, Math.min(1, v));
  }

  function tick() {
    rafId = 0;
    var busy = false;

    items.forEach(function (it) {
      it.x += (it.tx - it.x) * 0.16;
      it.y += (it.ty - it.y) * 0.16;

      if (Math.abs(it.tx - it.x) < 0.0015 && Math.abs(it.ty - it.y) < 0.0015) {
        it.x = it.tx;
        it.y = it.ty;
      } else {
        busy = true;
      }

      var eyeY = it.y < 0 ? it.y * EYE_Y_UP : it.y * EYE_Y_DOWN;
      var eyes = "translate(" + (it.x * EYE_X).toFixed(3) + "%, " + eyeY.toFixed(3) + "%)";
      if (it.left) it.left.style.transform = eyes;
      if (it.right) it.right.style.transform = eyes;

      if (it.follow) {
        it.follow.style.transform =
          "translate(" + (it.x * LEAN_X).toFixed(3) + "%, " + (it.y * LEAN_Y).toFixed(3) + "%)" +
          " rotate(" + (it.x * TILT).toFixed(3) + "deg)";
      }
    });

    if (busy) wake();
  }

  function wake() {
    if (!rafId) rafId = window.requestAnimationFrame(tick);
  }

  function setTarget(px, py) {
    lastX = px;
    lastY = py;

    items.forEach(function (it) {
      var r = it.el.getBoundingClientRect();
      if (!r.width || r.bottom < -200 || r.top > window.innerHeight + 200) return;

      var cx = r.left + r.width / 2;
      var cy = r.top + r.height * 0.42;
      var reach = Math.max(240, r.width * 2.4);
      it.tx = clamp(((px - cx) / reach) * 1.25);
      it.ty = clamp(((py - cy) / reach) * 1.25);
    });

    wake();
  }

  function release() {
    lastX = null;
    lastY = null;
    items.forEach(function (it) {
      it.tx = 0;
      it.ty = 0;
    });
    wake();
  }

  window.addEventListener(
    "pointermove",
    function (event) {
      if (event.pointerType === "touch") return;
      setTarget(event.clientX, event.clientY);
    },
    { passive: true }
  );

  window.addEventListener(
    "scroll",
    function () {
      if (lastX !== null) setTarget(lastX, lastY);
    },
    { passive: true }
  );

  window.addEventListener("resize", function () {
    if (lastX !== null) setTarget(lastX, lastY);
  });

  document.addEventListener("mouseleave", release);
  window.addEventListener("blur", release);
})();
