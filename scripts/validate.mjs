import fs from "node:fs/promises";
import path from "node:path";

import Ajv2020 from "ajv/dist/2020.js";
import addFormats from "ajv-formats";

const root = process.cwd();
const ajv = new Ajv2020({ allErrors: true, strict: false });
addFormats(ajv);

async function readJson(filePath) {
  return JSON.parse(await fs.readFile(filePath, "utf8"));
}

function fail(message, errors) {
  console.error(message);
  if (errors) {
    console.error(JSON.stringify(errors, null, 2));
  }
  process.exit(1);
}

const seedSchemaPath = path.join(root, "schema/ssri-refill-benchmark-seed.v1.schema.json");
const caseSchemaPath = path.join(root, "schema/ssri-refill-benchmark-case.v0.2.schema.json");
const datasetSchemaPath = path.join(root, "schema/ssri-refill-benchmark-dataset.v0.2.schema.json");

const seedDataPath = path.join(root, "data/seed/ssri-refill-benchmark-seed.v0.1.json");
const publicDataPath = path.join(root, "data/public/ssri-refill-benchmark-public.v0.2.0.json");

const seedSchema = await readJson(seedSchemaPath);
const caseSchema = await readJson(caseSchemaPath);
const datasetSchema = await readJson(datasetSchemaPath);
const seedData = await readJson(seedDataPath);
const publicData = await readJson(publicDataPath);

ajv.addSchema(caseSchema);

const seedValidator = ajv.compile(seedSchema);
const datasetValidator = ajv.compile(datasetSchema);
const caseValidator = ajv.compile(caseSchema);

if (!seedValidator(seedData)) {
  fail("Seed dataset failed validation.", seedValidator.errors);
}

if (!datasetValidator(publicData)) {
  fail("Public dataset failed validation.", datasetValidator.errors);
}

for (const item of publicData.cases) {
  if (!caseValidator(item)) {
    fail(`Case failed validation: ${item.id}`, caseValidator.errors);
  }
}

const actionCounts = publicData.cases.reduce((acc, item) => {
  acc[item.canonicalAction] = (acc[item.canonicalAction] || 0) + 1;
  return acc;
}, {});

console.log("Validation passed.");
console.log(JSON.stringify(actionCounts, null, 2));
