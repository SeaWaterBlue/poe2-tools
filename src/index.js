import gemsData from "../data/gems.json" with { type: "json" };
import { renderPage } from "./page.js";

const gems = gemsData.gems;

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "content-type": "application/json; charset=utf-8",
      "cache-control": "no-store",
    },
  });
}

function normalize(text) {
  return String(text || "").trim();
}

function gemView(gem) {
  return {
    slug: gem.slug,
    kind: gem.kind,
    kindLabel: gem.kindLabel,
    cn: gem.cn,
    tw: gem.tw,
    us: gem.us,
    icon: "/icons/" + gem.icon,
  };
}

function namesOf(gem) {
  return [gem.cn, gem.tw, gem.us];
}

function scoreGem(gem, query) {
  const q = query.toLowerCase();
  let best = 0;
  for (const name of namesOf(gem)) {
    const value = String(name || "");
    const lower = value.toLowerCase();
    if (!value) continue;
    if (lower === q) best = Math.max(best, 300);
    else if (lower.startsWith(q)) best = Math.max(best, 200);
    else if (lower.includes(q)) best = Math.max(best, 100);
  }
  return best;
}

function searchGems(query, limit) {
  const q = normalize(query);
  if (!q) return [];
  return gems
    .map((gem) => ({ gem, score: scoreGem(gem, q) }))
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score || a.gem.cn.length - b.gem.cn.length || a.gem.cn.localeCompare(b.gem.cn, "zh"))
    .slice(0, limit)
    .map((item) => item.gem);
}

function suggest(raw) {
  return searchGems(raw, 12).map((gem) => ({
    text: gem.cn,
    cn: gem.cn,
    tw: gem.tw,
    us: gem.us,
    kindLabel: gem.kindLabel,
    icon: "/icons/" + gem.icon,
  }));
}

function convertText(text) {
  const query = normalize(text);
  const exact = gems.filter((gem) =>
    namesOf(gem).some((name) => String(name || "").toLowerCase() === query.toLowerCase()),
  );
  const matches = (exact.length ? exact : searchGems(query, 20)).map(gemView);
  return {
    input: query,
    found: matches.length > 0,
    exact: exact.length > 0,
    matches,
  };
}

async function readIcon(request, env) {
  if (env && env.ASSETS) {
    return env.ASSETS.fetch(request);
  }
  return new Response("icon not found", { status: 404 });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (request.method === "GET" && url.pathname === "/") {
      return new Response(renderPage(), {
        headers: { "content-type": "text/html; charset=utf-8" },
      });
    }

    if (request.method === "GET" && url.pathname === "/api/suggest") {
      return json({ items: suggest(url.searchParams.get("q") || "") });
    }


    if (request.method === "POST" && url.pathname === "/api/convert") {
      let body = {};
      try {
        body = await request.json();
      } catch {
        return json({ error: "invalid json" }, 400);
      }
      const text = normalize(body.text);
      if (!text) return json({ error: "empty" }, 400);
      return json(convertText(text));
    }

    if (request.method === "GET" && url.pathname.startsWith("/icons/")) {
      return readIcon(request, env);
    }

    return new Response("not found", { status: 404 });
  },
};

export { convertText, suggest };
