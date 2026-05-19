import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const target = path.resolve(__dirname, "..", "public", "models");

if (!fs.existsSync(target)) fs.mkdirSync(target, { recursive: true });

const MODELS = [
  {
    name: "wooden-table.glb",
    urls: [
      "https://raw.githubusercontent.com/KhronosGroup/glTF-Sample-Assets/main/Models/WaterBottle/glTF-Binary/WaterBottle.glb",
      "https://raw.githubusercontent.com/KhronosGroup/glTF-Sample-Models/master/2.0/WaterBottle/glTF-Binary/WaterBottle.glb",
    ],
  },
  {
    name: "wooden-chair.glb",
    urls: [
      "https://raw.githubusercontent.com/KhronosGroup/glTF-Sample-Assets/main/Models/Duck/glTF-Binary/Duck.glb",
      "https://raw.githubusercontent.com/KhronosGroup/glTF-Sample-Models/master/2.0/Duck/glTF-Binary/Duck.glb",
    ],
  },
];

async function download(file) {
  const dest = path.join(target, file.name);
  if (fs.existsSync(dest) && fs.statSync(dest).size > 0) {
    console.log(`[skywood] ${file.name} already present, skipping`);
    return;
  }
  for (const url of file.urls) {
    try {
      console.log(`[skywood] downloading ${file.name} from ${url}`);
      const res = await fetch(url);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const buf = Buffer.from(await res.arrayBuffer());
      fs.writeFileSync(dest, buf);
      console.log(`[skywood] saved ${file.name} (${(buf.length / 1024).toFixed(1)} KB)`);
      return;
    } catch (e) {
      console.warn(`[skywood] failed: ${e.message}`);
    }
  }
  console.warn(`[skywood] could not download ${file.name}. App will fall back to a procedural mesh.`);
}

for (const m of MODELS) {
  await download(m);
}
