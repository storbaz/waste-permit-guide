const items = [...document.querySelectorAll(".quiz > li")], score = document.querySelector(".score");
let right = 0, done = 0;
for (const item of items) {
  const buttons = [...item.querySelectorAll(".answers button")], why = item.querySelector(".why");
  why.hidden = true;
  for (const b of buttons) {
    b.disabled = false;
    b.addEventListener("click", () => {
      const ok = "right" in b.dataset;
      done++; if (ok) right++; else b.classList.add("wrong");
      for (const x of buttons) { x.disabled = true; if ("right" in x.dataset) x.classList.add("right"); }
      why.prepend(ok ? "Correct. " : "Not quite. ");
      why.hidden = false;
      score.textContent = `${right} right out of ${done} answered · ${items.length} questions`;
    });
  }
}
