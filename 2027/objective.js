// A small linear program: nine topics are the vertices, the visitor picks the objective.
(() => {
  const fig = document.querySelector(".figure"), svg = fig.querySelector("svg");
  const input = fig.querySelector("input"), out = fig.querySelector("strong");
  const topics = [...document.querySelectorAll(".topics li")].map(li => li.textContent);
  const at = [8, 47, 82, 128, 163, 205, 243, 284, 325];
  const tilt = -0.35, rad = d => d * Math.PI / 180;
  const pts = at.map(d => {
    const x = 172 * Math.cos(rad(d)), y = 138 * Math.sin(rad(d));
    return [x * Math.cos(tilt) - y * Math.sin(tilt), x * Math.sin(tilt) + y * Math.cos(tilt)];
  });
  const line = (c, t, half) => {
    const x = c[0] * t, y = c[1] * t;
    return `x1="${x - c[1] * half}" y1="${y + c[0] * half}" x2="${x + c[1] * half}" y2="${y - c[0] * half}"`;
  };
  function draw(deg) {
    const c = [Math.cos(rad(deg)), -Math.sin(rad(deg))];
    const val = pts.map(p => p[0] * c[0] + p[1] * c[1]);
    const top = Math.max(...val), best = val.indexOf(top), poly = pts.map(p => p.join()).join(" ");
    let levels = "";
    for (let t = top - 32; t > -200; t -= 32) levels += `<line class="level" ${line(c, t, 260)}/>`;
    const p = pts[best], h = 74, n = [-c[1], c[0]];
    svg.innerHTML = `<defs><clipPath id="in"><polygon points="${poly}"/></clipPath></defs>
      <polygon class="region" points="${poly}"/><g clip-path="url(#in)">${levels}</g><polygon class="region" style="fill:none" points="${poly}"/>
      <line class="support" x1="${p[0] - n[0] * h}" y1="${p[1] - n[1] * h}" x2="${p[0] + n[0] * h}" y2="${p[1] + n[1] * h}"/>
      <line class="arrow" x1="0" y1="0" x2="${c[0] * 58}" y2="${c[1] * 58}"/>
      <polygon class="arrowhead" points="${c[0] * 72},${c[1] * 72} ${c[0] * 55 + n[0] * 8},${c[1] * 55 + n[1] * 8} ${c[0] * 55 - n[0] * 8},${c[1] * 55 - n[1] * 8}"/>
      ${pts.map((q, i) => `<circle class="vertex${i === best ? " best" : ""}" cx="${q[0]}" cy="${q[1]}" r="${i === best ? 10 : 6}"/>`).join("")}`;
    if (out.textContent !== topics[best]) out.textContent = topics[best];
    input.setAttribute("aria-valuetext", topics[best]);
  }
  const aim = e => {
    const b = svg.getBoundingClientRect();
    const d = Math.atan2(b.top + b.height / 2 - e.clientY, e.clientX - b.left - b.width / 2) * 180 / Math.PI;
    input.value = Math.round((d + 360) % 360); draw(+input.value);
  };
  svg.addEventListener("pointerdown", e => { svg.setPointerCapture(e.pointerId); aim(e); });
  svg.addEventListener("pointermove", e => { if (e.buttons) aim(e); });
  input.addEventListener("input", () => draw(+input.value));
  fig.hidden = false; draw(+input.value);
})();
