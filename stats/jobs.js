// Job links, shared by the three stats pages.
// This site's code is public, so the list of jobs is never kept in it. Each save on the Job links page is a
// 'job_link_saved' event in PostHog, which only the personal key can read; the newest save per tag wins. This browser
// keeps a copy, so a new link shows up at once and is sent again if PostHog never received it.
window.pfJobs = (function () {
  const STORE = 'jobLinks';
  const local = () => { try { return JSON.parse(localStorage.getItem(STORE) || '{}') || {}; } catch (e) { return {}; } };
  const setLocal = (m) => { try { localStorage.setItem(STORE, JSON.stringify(m)); } catch (e) {} };
  // Same clean-up as the portfolio does to the tag it receives.
  const slug = (s) => String(s || '').normalize('NFKD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').slice(0, 60).replace(/^-+|-+$/g, '');
  const SAVED_SQL = `SELECT properties.code AS code, properties.company AS company, properties.job_title AS title, properties.job_url AS url, properties.archived AS archived, properties.saved_at AS saved, properties.created_at AS created
    FROM events WHERE event = 'job_link_saved' ORDER BY timestamp DESC LIMIT 5000`;
  function merge(rows) {
    const out = {};
    rows.forEach((x) => {
      const at = Number(x.saved) || 0, c = slug(x.code);
      if (!c || (out[c] && out[c].saved >= at)) return;
      out[c] = { code: c, company: String(x.company || ''), title: String(x.title || ''), url: String(x.url || ''), archived: x.archived === 'yes', saved: at, created: Number(x.created) || at, synced: true };
    });
    Object.values(local()).forEach((j) => { if (!out[j.code] || j.saved > out[j.code].saved) out[j.code] = j; });
    return out;
  }
  const label = (j) => (j.company ? j.company + (j.title ? ' · ' + j.title : '') : '?r=' + j.code);

  // The Overview page's list: jobs opened in the chosen range, newest first.
  let gen = 0;
  async function overview(box, days) {
    const my = ++gen;
    const say = (text) => { const d = document.createElement('div'); d.className = 'empty'; d.textContent = text; box.textContent = ''; box.appendChild(d); };
    let key = '', pid = ''; try { key = localStorage.getItem('phStatsKey') || ''; pid = localStorage.getItem('phStatsProject') || ''; } catch (e) {}
    if (!key || !pid) { say('Open Job links and connect PostHog to see these here.'); return; }
    const run = async (query) => {
      const r = await fetch('https://us.posthog.com/api/projects/' + encodeURIComponent(pid) + '/query/', { method: 'POST', headers: { Authorization: 'Bearer ' + key, 'Content-Type': 'application/json' }, body: JSON.stringify({ query: { kind: 'HogQLQuery', query } }) });
      if (!r.ok) throw new Error('PostHog answered ' + r.status);
      const j = await r.json(); return (j.results || []).map((row) => Object.fromEntries((j.columns || []).map((c, i) => [c, row[i]])));
    };
    try {
      const from = days === 1 ? 'toStartOfDay(now())' : 'now() - INTERVAL ' + Number(days) + ' DAY';
      const [saved, seen] = await Promise.all([run(SAVED_SQL), run(`SELECT properties.job_ref AS ref, count(DISTINCT person_id) AS people, count(DISTINCT properties.$session_id) AS visits, max(timestamp) AS last_seen
        FROM events WHERE timestamp >= ${from} AND notEmpty(toString(properties.job_ref)) AND coalesce(toString(properties.agent_kind), '') = '' GROUP BY ref ORDER BY last_seen DESC LIMIT 200`)]);
      if (my !== gen) return;
      const jobs = merge(saved), list = seen.filter((x) => !(jobs[x.ref] && jobs[x.ref].archived));
      if (!list.length) { say('No job links were opened in this range.'); return; }
      const ul = document.createElement('ul'); ul.className = 'list';
      list.slice(0, 8).forEach((x) => {
        const li = document.createElement('li'), a = document.createElement('a'), n = document.createElement('span'), c = document.createElement('span');
        a.className = 'row'; a.style.textDecoration = 'none'; a.href = 'links.html?job=' + encodeURIComponent(x.ref);
        n.className = 'name'; n.textContent = label(jobs[x.ref] || { code: x.ref });
        const t = String(x.last_seen), d = new Date(/Z$|[+-]\d\d:?\d\d$/.test(t) ? t : t.replace(' ', 'T') + 'Z');
        c.className = 'num'; c.style.whiteSpace = 'nowrap';
        c.textContent = x.people + (Number(x.people) === 1 ? ' person' : ' people') + ', ' + x.visits + (Number(x.visits) === 1 ? ' visit' : ' visits') + ' · ' + d.toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
        a.appendChild(n); a.appendChild(c); li.appendChild(a); ul.appendChild(li);
      });
      box.textContent = ''; box.appendChild(ul);
    } catch (e) { if (my === gen) say('Couldn’t load job links: ' + e.message); }
  }
  return { slug, local, setLocal, SAVED_SQL, merge, label, overview };
})();
