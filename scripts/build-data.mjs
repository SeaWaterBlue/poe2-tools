import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import STPhrases from "opencc-js/dict/STPhrases";
import TSPhrases from "opencc-js/dict/TSPhrases";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const pairsPath = path.resolve(root, "../_gem_i18n/pairs.json");
const iconSrc = path.resolve(root, "../_gem_i18n/icons");
const iconDst = path.join(root, "public/icons");
const dataDir = path.join(root, "data");

if (!fs.existsSync(pairsPath)) {
  console.log("pairs.json 不存在，使用仓库中已有的 data 和 public/icons，跳过数据重建。");
  process.exit(0);
}

const pairs = JSON.parse(fs.readFileSync(pairsPath, "utf8"));
const kindLabel = {
  skill: "技能宝石",
  support: "辅助宝石",
  lineage: "血脉辅助",
};

const gems = [];
for (const kind of ["skill", "support", "lineage"]) {
  for (const row of pairs[kind]) {
    gems.push({
      slug: row.slug,
      kind,
      kindLabel: kindLabel[kind],
      cn: row.cn,
      tw: row.tw,
      us: row.us,
      icon: row.icon,
      iconUrl: row.icon_url,
    });
  }
}

function phraseKeys(raw) {
  const keys = [];
  const seen = new Set();
  for (const item of raw.split("|")) {
    const key = item.split(" ")[0];
    if (!key || seen.has(key)) continue;
    seen.add(key);
    keys.push(key);
  }
  keys.sort((a, b) => (a < b ? -1 : a > b ? 1 : 0));
  return keys;
}

function phraseValues(raw) {
  const values = [];
  const seen = new Set();
  for (const item of raw.split("|")) {
    const parts = item.split(" ");
    const value = parts[1] || parts[0];
    if (!value || seen.has(value)) continue;
    seen.add(value);
    values.push(value);
  }
  values.sort((a, b) => (a < b ? -1 : a > b ? 1 : 0));
  return values;
}

fs.mkdirSync(dataDir, { recursive: true });
fs.mkdirSync(iconDst, { recursive: true });

const gemOut = {
  queriedAt: pairs.queried_at,
  source: "poe2db",
  sources: pairs.sources,
  counts: {
    skill: pairs.skill.length,
    support: pairs.support.length,
    lineage: pairs.lineage.length,
  },
  gems,
};
fs.writeFileSync(path.join(dataDir, "gems.json"), JSON.stringify(gemOut));

const lexicon = {
  cnPhrases: phraseKeys(STPhrases),
  twPhrases: phraseValues(STPhrases).concat(phraseKeys(TSPhrases)),
};
lexicon.twPhrases = [...new Set(lexicon.twPhrases)].sort((a, b) =>
  a < b ? -1 : a > b ? 1 : 0,
);
fs.writeFileSync(path.join(dataDir, "lexicon.json"), JSON.stringify(lexicon));

let copied = 0;
for (const gem of gems) {
  const from = path.join(iconSrc, gem.icon);
  const to = path.join(iconDst, gem.icon);
  if (!fs.existsSync(from)) {
    throw new Error(`missing icon ${gem.icon}`);
  }
  fs.copyFileSync(from, to);
  copied += 1;
}

console.log(
  JSON.stringify({
    gems: gems.length,
    icons: copied,
    cnPhrases: lexicon.cnPhrases.length,
    twPhrases: lexicon.twPhrases.length,
    queriedAt: gemOut.queriedAt,
  }),
);
