import { el, clear } from "../../core/dom.js";
import { sectionCard } from "../../core/layout.js";
import { router } from "../../core/router.js";
import { loadMeta, clearDataset } from "../../core/storage.js";
import { USER_UPLOAD_ENABLED } from "../../core/excel.js";

function menuBtn(title, desc, route){
  const children = [
    el("div", { class:"menuBtn__title" }, title),
  ];
  if(desc){
    children.push(el("div", { class:"menuBtn__desc" }, desc));
  }
  const b = el("div", { class:"menuBtn", role:"button", tabindex:"0" }, children);
  const go = () => router.go(route);
  b.addEventListener("click", go);
  b.addEventListener("keydown", (e)=>{ if(e.key==="Enter"||e.key===" ") go(); });
  return b;
}

export function mountHome(root){
  clear(root);

  const meta = loadMeta();
  const resultsCount = meta?.rowCount ?? meta?.rowCounts?.results ?? 0;
  const datasetName = meta?.fileName ? String(meta.fileName) : "";

  const statusText = resultsCount
    ? `Dataset gekoppeld: ${datasetName ? datasetName + " • " : ""}${resultsCount.toLocaleString("nl-NL")} results-rijen`
    : "Dataset wordt geladen…";

  const status = el("div", { style:"color:var(--muted); font-size:12px" }, statusText);

  // In this build, the dataset is fixed in the repo (no upload). We keep a reset button
  // for troubleshooting; on refresh the bundled dataset will load again.
  const btnClear = el("button", { class:"btn", type:"button" }, "Reset dataset");
  btnClear.addEventListener("click", async ()=>{
    await clearDataset();
    router.go("home");
  });

  const controls = el("div", { class:"card", style:"margin-bottom:14px" }, [
    el("div", { class:"card__title" }, "Dataset"),
    el("div", { class:"card__sub" }, USER_UPLOAD_ENABLED
      ? "Upload/ontkoppel (modules vullen we later)."
      : "Deze versie gebruikt een vaste dataset (alleen vervangbaar door de bouwer)."),
    el("div", { class:"hr" }),
    el("div", { class:"row" }, [
      el("div", { class:"spacer" }),
      btnClear,
    ]),
    el("div", { style:"height:8px" }),
    status
  ]);

  const grid = el("div", { class:"menuGrid" }, [
    menuBtn("Sebastiaans Draaitabel", resultsCount ? "" : "Nog leeg", "dashboard"),
    menuBtn("World Tour Klassementen", resultsCount ? "" : "Nog leeg", "filters"),
    menuBtn("Head-to-Head", resultsCount ? "" : "Nog leeg", "headtohead"),
    menuBtn("Kampioenen", resultsCount ? "" : "Nog leeg", "champions"),
    menuBtn("Biografie", resultsCount ? "" : "Nog leeg", "biography"),
    menuBtn("A Final presentation", resultsCount ? "" : "Nog leeg", "finalpresentation"),
  ]);

  root.appendChild(controls);
  root.appendChild(sectionCard({
    title:"Modules",
    subtitle:"Klik om naar een module te gaan (inhoud volgt later).",
    children:[grid]
  }));
}
