// Bulk add / update products from a CSV file (edit it in Excel or Google Sheets).
//   npm run import:products                      -> reads server/data/products.csv
//   npm run import:products -- path/to/file.csv  -> reads another file
//   npm run import:products -- --dry             -> shows what WOULD change, writes nothing
//
// A product is matched by NAME + UNIT (not case sensitive). Found = updated, not found = added.
// For existing products, an EMPTY cell means "leave as it is".
import "dotenv/config";
import fs from "node:fs";
import path from "node:path";
import mongoose from "mongoose";
import Product from "../models/Product.js";
import { parseCSV } from "./csv.js";

const args = process.argv.slice(2);
const dry = args.includes("--dry");
const file = path.resolve(args.find(a => !a.startsWith("--")) || "server/data/products.csv");

const yes = new Set(["yes", "y", "true", "1", "haan", "हाँ", "हां"]);
const no = new Set(["no", "n", "false", "0", "nahi", "नहीं"]);
const toBool = v => { const s = v.trim().toLowerCase(); return yes.has(s) ? true : no.has(s) ? false : undefined; };

if (!fs.existsSync(file)) { console.error(`File not found: ${file}`); process.exit(1); }
const [header, ...body] = parseCSV(fs.readFileSync(file, "utf8"));
if (!header) { console.error("The CSV file is empty."); process.exit(1); }
const cols = header.map(h => h.trim().toLowerCase());
const idx = name => cols.indexOf(name);
if (idx("name") < 0 || idx("category") < 0) { console.error('The first row must have the columns "name" and "category".'); process.exit(1); }
const get = (r, name) => idx(name) < 0 ? "" : (r[idx(name)] ?? "").trim();

const ops = [], problems = [];
body.forEach((r, i) => {
  const line = i + 2; // line number in the sheet (row 1 is the header)
  const name = get(r, "name"), category = get(r, "category"), unit = get(r, "unit");
  if (!name || !category) { problems.push(`Row ${line}: name and category are required - skipped`); return; }
  const set = { name, category };
  if (unit) set.unit = unit;
  const priceRaw = get(r, "price").replace(/[₹,\s]/g, "");
  if (priceRaw) {
    const price = Number(priceRaw);
    if (Number.isNaN(price) || price < 0) { problems.push(`Row ${line} (${name}): price "${get(r, "price")}" is not a number - skipped`); return; }
    set.price = price;
  }
  for (const f of ["description", "imageUrl"]) { const v = get(r, f.toLowerCase()); if (v) set[f] = v; }
  for (const f of ["featured", "inStock", "active"]) {
    const raw = get(r, f.toLowerCase());
    if (raw) { const b = toBool(raw); if (b === undefined) { problems.push(`Row ${line} (${name}): "${raw}" in ${f} should be yes or no - skipped`); return; } set[f] = b; }
  }
  ops.push({ updateOne: { filter: { name, unit }, update: { $set: set }, upsert: true, collation: { locale: "en", strength: 2 } } });
});

console.log(`Read ${body.length} rows from ${file}`);
problems.forEach(p => console.log("  !", p));
if (!ops.length) { console.log("Nothing to import."); process.exit(problems.length ? 1 : 0); }

try {
  await mongoose.connect(process.env.MONGO_URI);
  if (dry) {
    let add = 0, upd = 0;
    for (const op of ops) { const f = op.updateOne.filter; (await Product.exists(f).collation(op.updateOne.collation)) ? upd++ : add++; }
    console.log(`DRY RUN: would add ${add} and update ${upd} products. Nothing was changed.`);
  } else {
    const res = await Product.bulkWrite(ops, { ordered: false });
    console.log(`Done: ${res.upsertedCount} added, ${res.modifiedCount} updated, ${ops.length - res.upsertedCount - res.modifiedCount} unchanged.`);
  }
} catch (e) { console.error(e.message); process.exitCode = 1; }
finally { await mongoose.disconnect(); }
