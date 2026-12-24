import { START, deadline } from "./dates.js";

const form = document.querySelector("#when"), result = document.querySelector("#result");
const show = (value) => new Date(`${value}T00:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
const line = (tag, text, className) => { const e = document.createElement(tag); e.textContent = text; if (className) e.className = className; return e; };

function update() {
  const tier = form.tier.value;
  form.expiry.closest("label").hidden = tier !== "upper";
  const r = deadline(tier, form.expiry.value);
  result.hidden = !r;
  if (!r) return;
  const lines = r.status === "renew"
    ? [line("strong", "Renew as you do now", "date"), line("p", `Your registration ends on ${show(r.expiry)}, before the new rules start. Renew it through the current service. Your permit date will then depend on the new expiry date.`)]
    : r.status === "now"
      ? [line("strong", show(r.from), "date"), line("p", "If your activity needs a permit or a registered exemption, you need it from the day the rules start. Without a current registration there is no later date to rely on.")]
      : [line("strong", show(r.from), "date"), line("p", "From this day you need a permit or a registered exemption."), line("p", r.applyBefore > START ? `Apply before ${show(r.applyBefore)}. If you do, your current registration can stay in force while the Environment Agency decides.` : `Applying more than three months ahead would keep your registration in force while the Environment Agency decides. For you that means before ${show(r.applyBefore)}, earlier than the rules start, so watch for the date applications open.`)];
  result.replaceChildren(...lines);
}
form.hidden = false;
form.addEventListener("input", update);
form.addEventListener("submit", (e) => e.preventDefault());
update();
