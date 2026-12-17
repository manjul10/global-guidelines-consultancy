// One-off: copy all content from the old SQLite file (prisma/dev.db) into the Postgres DATABASE_URL.
// Usage: node scripts/copy-sqlite-to-postgres.mjs [path/to/dev.db]
import { DatabaseSync } from "node:sqlite";
import { PrismaClient } from "@prisma/client";

const sqlitePath = process.argv[2] || "prisma/dev.db";
const sqlite = new DatabaseSync(sqlitePath, { readOnly: true });
const prisma = new PrismaClient();

// Parents before children so foreign keys resolve
const TABLES = [
  ["User", "user"],
  ["Article", "article"],
  ["Service", "service"],
  ["CaseStudy", "caseStudy"],
  ["Resource", "resource"],
  ["Testimonial", "testimonial"],
  ["TeamMember", "teamMember"],
  ["Inquiry", "inquiry"],
  ["MediaAsset", "mediaAsset"],
  ["HeroSetting", "heroSetting"],
  ["IntakeTrack", "intakeTrack"],
  ["CelebrationMoment", "celebrationMoment"],
];

function fieldTypes(model) {
  const m = prisma._runtimeDataModel.models[model];
  return Object.fromEntries(m.fields.filter((f) => f.kind === "scalar").map((f) => [f.name, f.type]));
}

function convert(row, types) {
  const out = {};
  for (const [k, v] of Object.entries(row)) {
    if (!(k in types)) continue;
    if (v === null) out[k] = null;
    else if (types[k] === "DateTime") out[k] = new Date(typeof v === "string" && !/^\d+$/.test(v) ? v : Number(v));
    else if (types[k] === "Boolean") out[k] = v === 1 || v === true || v === "1" || v === "true";
    else if (types[k] === "Int") out[k] = Number(v);
    else out[k] = v;
  }
  return out;
}

const existing = await prisma.user.count();
if (existing > 0 && !process.argv.includes("--force")) {
  console.error("Target database already has users. Refusing to copy twice (pass --force to override).");
  process.exit(1);
}

for (const [table, model] of TABLES) {
  const rows = sqlite.prepare(`SELECT * FROM "${table}"`).all();
  if (!rows.length) {
    console.log(`${table}: 0 rows`);
    continue;
  }
  const types = fieldTypes(table);
  const data = rows.map((r) => convert(r, types));
  const res = await prisma[model].createMany({ data, skipDuplicates: true });
  console.log(`${table}: ${res.count}/${rows.length} rows copied`);
}

await prisma.$disconnect();
