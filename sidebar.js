/* Shared side menu. Each page has <aside id="nav" data-active="page-id"></aside>. */
{
  const ICON = {
    grid: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
    chart: '<path d="M5 20V10M12 20V4M19 20v-7"/>',
    flame: '<path d="M12 22c4.4 0 7-2.9 7-6.8 0-3.6-2.4-6.1-4.2-8.4-.4 2-1.4 3.3-2.8 4.1.2-3.5-1.3-6.6-4-8.9-.3 4.1-3 6.3-3 10.5C5 18.8 7.6 22 12 22z"/><path d="M12 22c-1.7 0-3-1.3-3-3.1 0-1.9 1.5-2.9 3-4.9 1.5 2 3 3 3 4.9 0 1.8-1.3 3.1-3 3.1z"/>',
    billing: '<rect x="3" y="6" width="18" height="13" rx="2"/><path d="M3 10h18M7 15h4"/>',
    shield: '<path d="M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6z"/><path d="M9 12l2 2 4-4"/>',
    leads: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M7 10h4M7 14h6"/>',
    live: '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"/>',
    history: '<path d="M14 3h8M15 7h7M17 11h5"/><g transform="translate(1 5) scale(.78)"><path vector-effect="non-scaling-stroke" d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"/></g>',
    monitor: '<path d="M3 12h4l2-6 4 12 2-6h6"/>',
    agentDash: '<rect x="3" y="3" width="8" height="8" rx="1.5"/><rect x="13" y="3" width="8" height="5" rx="1.5"/><rect x="13" y="10" width="8" height="11" rx="1.5"/><rect x="3" y="13" width="8" height="8" rx="1.5"/>',
    agents: '<circle cx="9" cy="8" r="3.5"/><path d="M2 20c0-3.5 3-6 7-6s7 2.5 7 6"/><path d="M16 4.5a3.5 3.5 0 0 1 0 7M22 20c0-2.6-1.6-4.7-4-5.6"/>',
    teams: '<rect x="3" y="4" width="7" height="16" rx="1.5"/><rect x="14" y="8" width="7" height="12" rx="1.5"/>',
    managers: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>',
    target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
    report: '<path d="M6 2h9l5 5v15H6z"/><path d="M14 2v6h6M9 13h6M9 17h6"/>',
    panel: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M9 4v16"/>'
  };
  const MENU = [
    ['My day', [['dashboard', 'Dashboard', 'grid'], ['advanced-dashboard', 'Advanced dashboard', 'chart']]],
    ['Clients', [['lead-management', 'Lead management', 'leads'], ['hot-leads', 'Hot leads', 'flame']]],
    ['Calls', [['live-calls', 'Live calls', 'live'], ['call-history', 'Call history', 'history']]],
    ['Agents', [['agent-monitoring', 'Agent monitoring', 'monitor'], ['agent-dashboard', 'Agent dashboard', 'agentDash'], ['agents', 'Agents', 'agents'], ['teams', 'Teams', 'teams'], ['managers', 'Managers', 'managers'], ['agent-targets', 'Agent targets', 'target']]],
    ['Reports', [['cdr-report', 'CDR report', 'report']]],
    ['Billing', [['billing', 'Billing', 'billing']]],
    ['Settings', [['ip-allow-list', 'IP allow-list', 'shield']]]
  ];
  /* Pages that exist in this repo; others show as "soon". */
  const READY = ['dashboard', 'advanced-dashboard', 'lead-management', 'hot-leads', 'live-calls', 'call-history'];

  const svg = (k) => '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + ICON[k] + '</svg>';
  const css = `
  .app{display:flex;min-height:100vh}
  .app>.page{flex:1;min-width:0}
  #nav{position:sticky;top:0;height:100vh;width:248px;flex:none;align-self:flex-start;box-sizing:border-box;background:#FFFFFF;border-right:1px solid #E2E8F0;display:flex;flex-direction:column;font-family:Inter,system-ui,sans-serif;transition:width .15s}
  #nav .top{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:14px 12px 14px 16px;border-bottom:1px solid #EEF2F6}
  #nav .brand b{display:block;font-size:16px;color:#0F172A;letter-spacing:-.01em}
  #nav .brand small{font-size:11px;color:#64748B}
  #nav .toggle{width:36px;height:36px;border-radius:8px;border:none;background:transparent;color:#475569;display:flex;align-items:center;justify-content:center;cursor:pointer}
  #nav .toggle:hover,#nav a:hover{background:#F1F5F9}
  #nav nav{flex:1;overflow-y:auto;padding:8px 10px}
  #nav h3{margin:14px 8px 6px;font-size:12px;font-weight:600;color:#64748B}
  #nav a{display:flex;align-items:center;gap:10px;min-height:40px;padding:0 10px;border-radius:8px;color:#334155;font-size:14px;font-weight:500;text-decoration:none}
  #nav a.on{background:#E6F2F8;color:#0B4F6E;font-weight:600}
  #nav a.on svg{color:#0B6E99}
  #nav a .live{margin-left:auto;min-width:20px;height:20px;padding:0 6px;border-radius:999px;background:#DC2626;color:#FFFFFF;font-size:11px;font-weight:700;display:inline-flex;align-items:center;justify-content:center}
  #nav.mini a{position:relative}#nav.mini a .live{position:absolute;top:2px;right:6px;margin:0;min-width:16px;height:16px;font-size:10px}
  #nav a .lbl{white-space:nowrap}
  #nav a .addon{margin-left:6px;padding:1px 7px;border-radius:999px;background:#FFEDD5;color:#9A3412;font-size:10px;font-weight:700;white-space:nowrap}
  #nav a.off{opacity:.55}#nav a.off:hover{opacity:.8}#nav a.off svg{color:#94A3B8!important}
  #nav.mini .addon{display:none}
  #nav a .hot{margin-left:auto;padding:1px 8px;border-radius:999px;background:#FFEDD5;color:#9A3412;font-size:11px;font-weight:700}
  #nav a[href="hot-leads.html"] svg{color:#EA580C}#nav a[href="hot-leads.html"] .live{margin-left:auto}
  #nav.mini .hot{display:none}
  #nav a .soon{margin-left:auto;font-size:11px;color:#94A3B8;font-weight:500}
  #nav .user{display:flex;align-items:center;gap:10px;padding:12px 16px;border-top:1px solid #EEF2F6}
  #nav .av{width:34px;height:34px;border-radius:50%;background:#E6F2F8;color:#0B4F6E;display:flex;align-items:center;justify-content:center;font-size:12px;font-weight:700;flex:none}
  #nav .user b{display:block;font-size:14px;color:#0F172A}
  #nav .user small{font-size:12px;color:#64748B}
  #nav.mini{width:68px}
  #nav.mini .brand,#nav.mini h3,#nav.mini .lbl,#nav.mini .soon,#nav.mini .who,#nav.mini .out{display:none}
  #nav.mini .top{justify-content:center;padding:14px 0}
  #nav.mini a{justify-content:center;padding:0}
  #nav.mini h3+a,#nav.mini nav>a:first-child{margin-top:10px}
  @media(max-width:900px){.app{flex-direction:column}#nav{position:static;height:auto;width:100%}#nav nav{display:none}#nav.open nav{display:block}#nav .user{display:none}}
  `;
  /* What each role does NOT see in the menu. */
  const HIDE = { admin: [], manager: ['managers', 'cdr-report', 'billing', 'ip-allow-list'], lead: ['teams', 'managers', 'cdr-report', 'hot-leads', 'billing', 'ip-allow-list'], agent: [] };
  const BRAND = {};
  const LIVE_NOW = 6;
  /* Hot leads opens in the last 10 days of each month */
  const NOW = new Date(), LAST = new Date(NOW.getFullYear(), NOW.getMonth() + 1, 0).getDate();
  const HOT_FROM = LAST - 10;
  let HOT_DEMO = false; try { HOT_DEMO = localStorage.getItem('naraMonthEnd') === 'on'; } catch (e) {}
  const HOT_ON = HOT_DEMO || NOW.getDate() >= HOT_FROM, HOT_COUNT = 7;
  const MON = NOW.toLocaleString('en', { month: 'short' });
  let ROLE = 'admin'; try { ROLE = localStorage.getItem('naraRole') || 'admin'; } catch (e) {}
  const hidden = HIDE[ROLE] || [];
  /* Agents get a single short section. */
  const AGENT_MENU = [['My day', [['dashboard', 'Dashboard', 'grid'], ['live-calls', 'Live calls', 'live'], ['call-history', 'Call history', 'history']]]];
  const menu = ROLE === 'agent' ? AGENT_MENU : MENU;
  const el = document.getElementById('nav');
  if (el) {
    const active = el.dataset.active;
    const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
    el.setAttribute('aria-label', 'Main menu');
    el.innerHTML =
      '<div class="top"><div class="brand"><b>' + (BRAND[ROLE] || 'NaraFX') + '</b><small>Powered by Convext</small></div>' +
      '<button class="toggle" type="button" aria-label="Collapse menu" title="Collapse menu">' + svg('panel') + '</button></div>' +
      '<nav>' + menu.map(([sec, all]) => { const items = all.filter(([id]) => !hidden.includes(id)); return items.length ? '<h3>' + sec + '</h3>' + items.map(([id, label, ic]) => {
        const ready = READY.includes(id) && !(ROLE === 'agent' && id === 'dashboard');
        const off = id === 'hot-leads' && !HOT_ON;
        return '<a ' + (off ? 'href="hot-leads.html" class="off' + (id === active ? ' on' : '') + '" title="Available from ' + HOT_FROM + ' ' + MON + '"' + (id === active ? ' aria-current="page"' : '') : 'href="' + (ready ? id + '.html' : '#') + '"' + (id === active ? ' class="on" aria-current="page"' : '') + ' title="' + label + '"') + '>' + svg(ic) + '<span class="lbl">' + label + '</span>' + (id === 'hot-leads' ? '<span class="addon">Paid add-on</span>' + (HOT_ON ? '<span class="live" aria-label="' + HOT_COUNT + ' hot leads">' + HOT_COUNT + '</span>' : '') : '') + (id === 'live-calls' ? '<span class="live" aria-label="' + (ROLE === 'agent' ? 1 : LIVE_NOW) + ' live calls">' + (ROLE === 'agent' ? 1 : LIVE_NOW) + '</span>' : '') + (ready ? '' : '<span class="soon">Soon</span>') + '</a>';
      }).join('') : ''; }).join('') + '</nav>' +
      (() => {
        const R = { admin: ['Nara Admin', 'Administrator', 'NA'], manager: ['Nara Manager', 'Manager', 'NM'], lead: ['Nara Team Lead', 'Team lead', 'TL'], agent: ['Fatima Ta', 'Retention agent', 'FT'] };
        let r = 'admin'; try { r = localStorage.getItem('naraRole') || 'admin'; } catch (e) {}
        const u = R[r] || R.admin;
        return '<div class="user"><span class="av">' + u[2] + '</span><div class="who"><b>' + u[0] + '</b><small>' + u[1] + '</small></div>' +
          '<a href="login.html" class="out" title="Switch role" aria-label="Switch role" style="margin-left:auto;min-height:36px;width:36px;padding:0;justify-content:center"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/></svg></a></div>';
      })();
    const btn = el.querySelector('.toggle');
    const setMini = (on) => {
      const mobile = matchMedia('(max-width:900px)').matches;
      if (mobile) { el.classList.toggle('open', on); return; }
      el.classList.toggle('mini', on);
      btn.setAttribute('aria-label', on ? 'Expand menu' : 'Collapse menu');
      try { localStorage.setItem('navMini', on ? '1' : '0'); } catch (e) {}
    };
    let saved = false; try { saved = localStorage.getItem('navMini') === '1'; } catch (e) {}
    if (saved && !matchMedia('(max-width:900px)').matches) setMini(true);
    btn.addEventListener('click', () => {
      const mobile = matchMedia('(max-width:900px)').matches;
      setMini(mobile ? !el.classList.contains('open') : !el.classList.contains('mini'));
    });
  }
}
