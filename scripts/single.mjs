// Genera dist/recover-demo.html: toda la demo en un solo archivo, para abrir sin servidor.
import { build } from "esbuild";
import { readdirSync, readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";
const walk = (d) => readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(join(d, e.name)) : [join(d, e.name)]));
const css = walk("out/_next").filter((f) => f.endsWith(".css")).map((f) => readFileSync(f, "utf8")).join("\n");
const r = await build({
  stdin: { contents: `import {createRoot} from "react-dom/client"; import App from "./src/components/App"; createRoot(document.getElementById("root")).render(<App/>);`, resolveDir: ".", loader: "tsx" },
  bundle: true, minify: true, write: false, format: "iife", jsx: "automatic", define: { "process.env.NODE_ENV": '"production"' },
  // jsPDF: dependencias opcionales que esta demo no usa
  external: ["html2canvas", "dompurify", "canvg"], logLevel: "error",
});
const js = r.outputFiles[0].text.replace(/<\/script/gi, "<\\/script");
mkdirSync("dist", { recursive: true });
writeFileSync("dist/recover-demo.html", `<!DOCTYPE html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>RECOVER · Demo comercial</title><style>${css}</style></head><body><div id="root"></div><script>${js}</script></body></html>`);
