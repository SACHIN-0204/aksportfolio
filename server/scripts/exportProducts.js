// Save all products to a CSV so you can change prices in Excel and import them back.
//   npm run export:products   -> writes server/data/products-export.csv
import "dotenv/config";
import fs from "node:fs";
import path from "node:path";
import mongoose from "mongoose";
import Product from "../models/Product.js";
import { toCSV } from "./csv.js";

const out = path.resolve("server/data/products-export.csv");
const yn = v => v ? "yes" : "no";
try {
  await mongoose.connect(process.env.MONGO_URI);
  const products = await Product.find({}).sort({ category: 1, name: 1 }).lean();
  const rows = [["name", "category", "price", "unit", "description", "imageUrl", "featured", "inStock", "active"],
    ...products.map(p => [p.name, p.category, p.price ?? "", p.unit || "", p.description || "", p.imageUrl || "", yn(p.featured), yn(p.inStock !== false), yn(p.active !== false)])];
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, toCSV(rows));
  console.log(`Saved ${products.length} products to ${out}`);
} catch (e) { console.error(e.message); process.exitCode = 1; }
finally { await mongoose.disconnect(); }
