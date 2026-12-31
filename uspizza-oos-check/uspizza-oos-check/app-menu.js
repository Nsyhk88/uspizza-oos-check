// Reads the US Pizza app's menu. Read-only: it never changes anything.
const API = process.env.USPIZZA_API || 'https://api.uspizza.my/api';
const text = v => String(v ?? '').replace(/\s+/g, ' ').trim();
const yes = v => v === true || v === 1 || /^(1|true)$/i.test(String(v ?? ''));
const wait = ms => new Promise(r => setTimeout(r, ms));

async function get(url) {
  let problem;
  for (let n = 1; n <= 3; n++) {
    try {
      const res = await fetch(API + url, { headers: { Accept: 'application/json' }, signal: AbortSignal.timeout(30000) });
      if (!res.ok) throw new Error('the app server answered ' + res.status);
      return await res.json();
    } catch (e) { problem = e; if (n < 3) await wait(800 * n); }
  }
  throw problem;
}

// Is this thing switched off in the app?
const isOff = o => ('is_available' in o && o.is_available !== null && !yes(o.is_available)) || yes(o.is_disabled) || yes(o.sold_out)
  || ['inactive', 'disabled', 'unavailable'].includes(text(o.status).toLowerCase());
const SKIP = /categor|outlet|image|media|photo|translation|nutrition|tag|created|updated/i;
const titleOf = o => text(o.title || o.name);

// Finds every choice and add-on inside a set, whatever the group is called.
function readChoices(root) {
  const out = new Map();
  const add = (group, name, off) => { const k = group + '|' + name; if (!out.has(k)) out.set(k, { group, name, off }); };
  const hasTitles = o => o && typeof o === 'object' && Object.entries(o).some(([k, v]) => v && typeof v === 'object' && !SKIP.test(k)
    && (Array.isArray(v) ? v : [v]).some(x => x && typeof x === 'object' && (titleOf(x) || hasTitles(x))));
  (function walk(node, group, off, depth) {
    if (!node || typeof node !== 'object' || depth > 9) return;
    if (Array.isArray(node)) return node.forEach(x => walk(x, group, off, depth + 1));
    const t = depth ? titleOf(node) : '', o = off || (depth > 0 && isOff(node)), deeper = hasTitles(node);
    if (t && (!deeper || group)) add(group || 'Choice', t, o);
    if (deeper) for (const [k, v] of Object.entries(node)) if (v && typeof v === 'object' && !SKIP.test(k)) walk(v, t || group, o, depth + 1);
  })(root, '', false, 0);
  return [...out.values()];
}

async function outlets() {
  const r = await get('/outlets2');
  const rows = [r, r?.result, r?.data, r?.outlets].find(Array.isArray) || [];
  return rows.filter(o => !o.deleted_at).map(o => ({ id: String(o.id || o.outlet_id || ''), name: titleOf(o) || text(o.outlet_name) }))
    .filter(o => o.id && o.name).sort((a, b) => a.name.localeCompare(b.name));
}

async function menu(id, progress) {
  const r = await get(`/menu/all/${encodeURIComponent(id)}/0`), body = r?.Items ? r : r?.data || r?.result || {};
  const tabs = {}, order = [];
  for (const c of body.Categories || []) { tabs[String(c.id)] = titleOf(c); order.push(titleOf(c)); }
  const items = (body.Items || []).map(i => ({ id: String(i.id), name: titleOf(i), about: text(i.description), off: isOff(i),
    tabs: (i.category_ids || []).map(c => tabs[String(c)]).filter(Boolean), choices: [], failed: false })).filter(i => i.name);
  const queue = [...items]; let done = 0;
  await Promise.all(Array.from({ length: 6 }, async () => {
    for (let it; (it = queue.shift());) {
      try {
        const d = await get(`/menu-items/${encodeURIComponent(it.id)}/${encodeURIComponent(id)}/0`);
        const row = Array.isArray(d?.data) ? d.data[0] : d?.data || d;
        it.choices = readChoices(row);
      } catch { it.failed = true; }
      progress(++done, items.length);
    }
  }));
  return { tabs: [...new Set(order)], items, at: new Date().toISOString() };
}


// The app's own reply for one menu, to fix the reader if the app changes.
async function sample(id) {
  const r = await get(`/menu/all/${encodeURIComponent(id)}/0`), body = r?.Items ? r : r?.data || r?.result || {};
  const it = (body.Items || []).find(i => /makan besar|buddy set/i.test(titleOf(i))) || (body.Items || [])[0];
  return { listed: it, inside: it && await get(`/menu-items/${encodeURIComponent(it.id)}/${encodeURIComponent(id)}/0`) };
}

// Answers /api/outlets, /api/menu?outlet=ID and /api/sample?outlet=ID
module.exports = async (req, res) => {
  const u = new URL(req.url, 'http://localhost'), id = u.searchParams.get('outlet') || '';
  const what = u.pathname.replace(/^\/api\//, '');
  if (what !== 'outlets' && !/^\d+$/.test(id)) { res.statusCode = 400; return res.end('Choose an outlet'); }
  res.setHeader('Content-Type', 'application/x-ndjson; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  const send = o => res.write(JSON.stringify(o) + '\n');
  try { send({ result: what === 'outlets' ? await outlets() : what === 'sample' ? await sample(id) : await menu(id, (done, all) => send({ done, all })) }); }
  catch (e) { send({ error: e.message }); }
  res.end();
};
