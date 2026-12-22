/* VL M&C — scroll voyage: the ship follows the route and the compasses turn with the scroll. */
(function () {
  "use strict";
  var ring = document.querySelector(".hm-ring");
  var voy = document.getElementById("voyage");
  if (!voy || !window.matchMedia || matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  var svg = document.getElementById("voySvg");
  var sea = voy.querySelector(".voy-sea");
  var pin = voy.querySelector(".voy-pin");
  var route = document.getElementById("voyRoute");
  var ship = document.getElementById("voyShip");
  var tilt = document.getElementById("voyTilt");
  var rose = document.getElementById("voyRose");
  var bar = voy.querySelector(".voy-bar i");
  var caps = voy.querySelectorAll(".voy-caps li");
  var stops = voy.querySelectorAll(".voy-stop");
  if (!route.getTotalLength) return;

  var len = route.getTotalLength(), W = 2000, H = 420;
  /* Route length at each stop (x always grows along the route) */
  var at = Array.prototype.map.call(stops, function (s) {
    var x = +s.getAttribute("data-x"), a = 0, b = len;
    for (var i = 0; i < 24; i++) { var m = (a + b) / 2; if (route.getPointAtLength(m).x < x) a = m; else b = m; }
    return (a + b) / 2;
  });
  /* The ship rests at each stop: scroll share where it arrives and leaves */
  var ARR = [0, .27, .58, .92], DEP = [.05, .36, .67, 1];

  function distance(p) {
    for (var i = 0; i < 3; i++) {
      if (p <= DEP[i]) return at[i];
      if (p < ARR[i + 1]) {
        var k = (p - DEP[i]) / (ARR[i + 1] - DEP[i]);
        return at[i] + (at[i + 1] - at[i]) * k * k * (3 - 2 * k);
      }
    }
    return at[3];
  }

  route.style.strokeDasharray = len + " " + len;
  voy.classList.add("is-live");

  var shown = -1, view = "", queued = false;
  function draw(p) {
    var d = distance(p), pt = route.getPointAtLength(d);
    var a = route.getPointAtLength(Math.max(0, d - 6)), b = route.getPointAtLength(Math.min(len, d + 6));
    var slope = Math.atan2(b.y - a.y, b.x - a.x) * 180 / Math.PI;
    ship.setAttribute("transform", "translate(" + pt.x.toFixed(1) + "," + pt.y.toFixed(1) + ")");
    tilt.setAttribute("transform", "rotate(" + (slope * .22 + Math.sin(d / 26) * 2).toFixed(2) + ")");
    rose.setAttribute("transform", "rotate(" + (p * 360).toFixed(1) + ")");
    route.style.strokeDashoffset = len - d;
    bar.style.transform = "scaleX(" + p.toFixed(4) + ")";

    /* Camera: show the whole height and follow the ship sideways */
    var vw = Math.min(W, H * sea.clientWidth / Math.max(1, sea.clientHeight));
    var x = Math.max(0, Math.min(W - vw, pt.x - vw / 2));
    var v = x.toFixed(1) + " 0 " + vw.toFixed(1) + " " + H;
    if (v !== view) { view = v; svg.setAttribute("viewBox", v); }

    var n = 0;
    for (var i = 1; i < 4; i++) if (p >= ARR[i] - .025) n = i;
    if (n !== shown) {
      shown = n;
      for (i = 0; i < 4; i++) { caps[i].classList.toggle("on", i === n); stops[i].classList.toggle("on", i <= n); }
    }
  }
  function frame() {
    queued = false;
    if (ring) ring.style.rotate = (window.pageYOffset * .12).toFixed(1) + "deg";
    var r = voy.getBoundingClientRect(), h = window.innerHeight;
    if (view && (r.bottom < -h || r.top > 2 * h)) return;
    var top = parseFloat(getComputedStyle(pin).top) || 0;
    draw(Math.max(0, Math.min(1, (top - r.top) / Math.max(1, r.height - pin.offsetHeight))));
  }
  function queue() { if (!queued) { queued = true; requestAnimationFrame(frame); } }
  window.addEventListener("scroll", queue, { passive: true });
  window.addEventListener("resize", queue);
  frame();
})();
