// Mascote do GithubAnalyzer. Uso: setHumor("feliz" | "pensando" | "triste")
const MASCOTE_SVG = `<svg class="mascot-svg" viewBox="0 0 240 190" aria-hidden="true" focusable="false">
  <g class="m-body">
    <path d="M42 68V45a7 7 0 0 1 14 0v13c-5 2-10 5-14 10Zm142-10V45a7 7 0 0 1 14 0v23c-4-4-9-8-14-10Z"/>
    <path d="M42 72c-12 7-19 20-19 35 0 17 8 31 21 38l8-68-10-5Zm156 0 10-5c12 7 19 20 19 35 0 17-8 31-21 38l-8-68Z"/>
    <path d="M120 10c-51 0-91 32-91 77 0 27 14 47 34 61l-8 24 31-13c11 4 22 6 34 6 51 0 91-33 91-78S171 10 120 10Z"/>
  </g>
  <rect class="m-face" x="52" y="45" width="136" height="76" rx="31"/>
  <path class="m-line m-brows"/><path class="m-line m-eyes"/><path class="m-line m-mouth"/>
  <path class="m-tear" d="M162 96q-6 9 0 13q6-4 0-13z"/>
  <g class="m-think"><circle cx="204" cy="30" r="3.5"/><circle cx="217" cy="19" r="4.5"/><circle cx="231" cy="7" r="5.5"/></g>
</svg>`;

const HUMORES = {
    feliz: { olhos: "M82 84c6-9 18-9 24 0M134 84c6-9 18-9 24 0", boca: "M106 98q14 14 28 0", sobrancelhas: "" },
    pensando: { olhos: "M96 80h.01M148 76h.01", boca: "M110 101q10-4 20-1", sobrancelhas: "M82 68q10-7 20-3M138 62q10-6 20 2" },
    triste: { olhos: "M94 88h.01M146 88h.01", boca: "M108 106q12-12 24 0", sobrancelhas: "M80 78l22-8M138 70l22 8" }
};

function setHumor(humor) {
    const cfg = HUMORES[humor];
    if (!cfg) {
        console.warn(`Humor desconhecido: "${humor}". Use feliz, pensando ou triste.`);
        return;
    }
    document.querySelectorAll("[data-mascot]").forEach((el) => {
        if (!el.firstElementChild) el.innerHTML = MASCOTE_SVG;
        if (el.dataset.humor === humor) return;
        el.dataset.humor = humor;
        el.setAttribute("role", "img");
        el.setAttribute("aria-label", `Mascote ${humor}`);
        el.querySelector(".m-eyes").setAttribute("d", cfg.olhos);
        el.querySelector(".m-mouth").setAttribute("d", cfg.boca);
        el.querySelector(".m-brows").setAttribute("d", cfg.sobrancelhas);
    });
}

document.addEventListener("DOMContentLoaded", () => {
    const humorInicial = document.body.classList.contains("landing") ? "pensando" : "feliz";
    setHumor(humorInicial);
});