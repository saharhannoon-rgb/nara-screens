/* Shared AFAQ Phone panel. naraPhone.open({ name, ext, mode: 'listen' | 'whisper' | 'talk', onEnd }) */
(function () {
  const css = document.createElement('style');
  css.textContent = `
  #phone{position:fixed;top:0;right:0;bottom:0;width:min(380px,100%);z-index:45;background:#F8FAFC;border-left:1px solid #E2E8F0;box-shadow:-12px 0 32px rgba(15,23,42,.12);display:flex;flex-direction:column;font-family:Inter,system-ui,sans-serif;color:#0F172A}
  #phone [hidden]{display:none!important}
  #phone{transition:transform .28s cubic-bezier(.2,.8,.2,1),box-shadow .28s,visibility 0s linear 0s}
  #phone[hidden]{display:flex!important;transform:translateX(100%);box-shadow:none;visibility:hidden;transition:transform .22s cubic-bezier(.4,0,1,1),box-shadow .22s,visibility 0s linear .22s}
  html[dir=rtl] #phone[hidden]{transform:translateX(-100%)}
  #phMini{transition:opacity .2s,transform .2s}
  #phMini[hidden]{display:flex!important;opacity:0;transform:translate(-50%,16px);pointer-events:none;visibility:hidden}
  @media(prefers-reduced-motion:reduce){#phone,#phone[hidden],#phTab,#phMini{transition:none!important}}
  html[dir=rtl] #phone{right:auto;left:0;border-left:0;border-right:1px solid #E2E8F0}
  #phone .ph-h{display:flex;align-items:center;gap:12px;padding:14px 16px;background:#FFFFFF;border-bottom:1px solid #E2E8F0}
  #phone .ph-ic{width:40px;height:40px;border-radius:10px;background:#0B6E99;color:#fff;display:flex;align-items:center;justify-content:center;flex:none}
  #phone .ph-h b{display:block;font-size:16px}#phone .ph-h small{font-size:12px;color:#64748B}
  #phone .ph-q{margin-inline-start:auto;display:inline-flex;align-items:center;gap:6px;height:30px;padding:0 10px;border-radius:999px;border:1px solid #E2E8F0;font-size:13px;font-weight:600}
  #phone .ph-q i{width:8px;height:8px;border-radius:50%;background:#16A34A}
  #phone .ph-x{width:36px;height:36px;border:none;background:none;border-radius:8px;color:#475569;display:flex;align-items:center;justify-content:center;cursor:pointer}
  #phone .ph-x:hover{background:#F1F5F9}
  #phone .ph-b{flex:1;overflow-y:auto;padding:14px;display:flex;flex-direction:column;gap:12px}
  #phone .ph-c{background:#FFFFFF;border:1px solid #E2E8F0;border-radius:16px;padding:14px}
  #phone .ph-l{font-size:12px;font-weight:600;color:#475569;margin-bottom:8px}
  #phone .ph-st{display:flex;align-items:center;gap:12px;padding:12px;border-radius:12px;background:#15803D;color:#fff}
  #phone .ph-st span{width:38px;height:38px;border-radius:10px;background:rgba(255,255,255,.18);display:flex;align-items:center;justify-content:center}
  #phone .ph-st small{display:block;font-size:12px;opacity:.85}#phone .ph-st b{font-size:18px}
  #phone .ph-call{text-align:center;display:flex;flex-direction:column;align-items:center;gap:6px}
  #phone .ph-chip{display:inline-flex;align-items:center;gap:6px;padding:3px 10px;border-radius:999px;background:#DCFCE7;color:#166534;font-size:12px;font-weight:700}
  #phone .ph-chip.dial{background:#FEF3C7;color:#92400E}#phone .ph-chip.listen{background:#E6F2F8;color:#0B4F6E}#phone .ph-chip.whisper{background:#EDE9FE;color:#5B21B6}
  #phone .ph-av{width:60px;height:60px;border-radius:50%;background:#E6F2F8;color:#0B4F6E;display:flex;align-items:center;justify-content:center;font-size:20px;font-weight:700;margin-top:6px}
  #phone .ph-num{font:700 24px/1.2 "JetBrains Mono",ui-monospace,monospace;letter-spacing:.04em}#phone .ph-num em{font-style:normal;color:#0B6E99}#phone .ph-code{font-size:12px;color:#475569;background:#F1F5F9;border-radius:999px;padding:2px 10px}#phone .ph-e{font-size:13px;color:#64748B}
  #phone .ph-t{font:600 36px/1.1 "JetBrains Mono",ui-monospace,monospace;margin:4px 0 8px}
  #phone .ph-k{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;width:100%}
  #phone .ph-k button{height:64px;border:1px solid #E2E8F0;border-radius:12px;background:#F8FAFC;color:#0F172A;font-size:13px;font-weight:600;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;cursor:pointer}
  #phone .ph-k button[aria-pressed=true]{background:#0B6E99;border-color:#0B6E99;color:#fff}
  #phone .ph-pad{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;width:100%}
  #phone .ph-pad[hidden]{display:none}
  #phone .ph-pad button{height:44px;border:1px solid #E2E8F0;border-radius:10px;background:#fff;font-size:18px;font-weight:600;cursor:pointer}
  #phone .ph-hang{width:100%;height:50px;border:none;border-radius:12px;background:#DC2626;color:#fff;font-size:16px;font-weight:700;display:flex;align-items:center;justify-content:center;gap:8px;cursor:pointer;margin-top:4px}
  #phone .ph-hang:hover{background:#B91C1C}
  #phone .ph-sts{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px;margin-top:8px}
  #phone .ph-sts button{height:34px;border-radius:9px;border:1px solid #E2E8F0;background:#fff;font-size:13px;font-weight:600;color:#334155;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;gap:6px}
  #phone .ph-sts button i{width:8px;height:8px;border-radius:50%}
  #phone .ph-sts button[aria-pressed=true]{border-color:#0F172A;color:#0F172A;box-shadow:0 0 0 1px #0F172A}
  #phone .ph-st.break{background:#B45309}#phone .ph-st.offline{background:#475569}
  #phone .ph-dial{display:flex;flex-direction:column;gap:10px}
  #phone .ph-dial input{height:48px;border-radius:12px;border:1px solid #CBD5E1;padding:0 12px;font:600 20px "JetBrains Mono",ui-monospace,monospace;text-align:center;letter-spacing:.06em;width:100%}
  #phone .ph-dpad{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px}
  #phone .ph-dpad button{height:48px;border:1px solid #E2E8F0;border-radius:12px;background:#F8FAFC;font-size:20px;font-weight:600;cursor:pointer}
  #phone .ph-dpad button:hover{background:#EEF2F6}
  #phone .ph-go{height:50px;border:none;border-radius:12px;background:#15803D;color:#fff;font-size:16px;font-weight:700;display:flex;align-items:center;justify-content:center;gap:8px;cursor:pointer}
  #phone .ph-err{font-size:13px;color:#B91C1C;min-height:18px;margin:0;text-align:center}
  #phone .ph-hint{font-size:12px;color:#64748B;text-align:center;margin:0}
  #phTab{position:fixed;right:0;top:50%;transform:translateY(-50%);z-index:44;width:48px;padding:10px 0 12px;border:1px solid #E2E8F0;border-right:0;border-radius:14px 0 0 14px;background:#fff;box-shadow:-4px 4px 16px rgba(15,23,42,.08);display:flex;flex-direction:column;align-items:center;gap:10px;cursor:pointer;font-family:Inter,system-ui,sans-serif}
  html[dir=rtl] #phTab{right:auto;left:0;border-right:1px solid #E2E8F0;border-left:0;border-radius:0 14px 14px 0}
  #phTab .i{width:36px;height:36px;border-radius:10px;background:#0B6E99;color:#fff;display:flex;align-items:center;justify-content:center}
  #phTab .t{writing-mode:vertical-rl;transform:rotate(180deg);font-size:13px;font-weight:700;color:#15803D;display:flex;align-items:center;gap:8px}
  #phTab .t i{width:8px;height:8px;border-radius:50%;background:currentColor}
  #phTab.break .t{color:#B45309}#phTab.offline .t{color:#475569}#phTab.oncall .t{color:#0B6E99}
  #phTab[hidden]{display:none}
  #phTab{transition:right .28s cubic-bezier(.2,.8,.2,1),left .28s cubic-bezier(.2,.8,.2,1)}#phTab.open{right:min(380px,100%);z-index:46}
  html[dir=rtl] #phTab.open{right:auto;left:min(380px,100%)}
  #phMini{position:fixed;left:50%;bottom:20px;transform:translateX(-50%);z-index:49;display:flex;align-items:center;gap:8px;padding:8px 8px 8px 14px;border-radius:999px;background:#0F172A;color:#fff;box-shadow:0 10px 30px rgba(15,23,42,.3);font-family:Inter,system-ui,sans-serif;max-width:calc(100vw - 24px)}
  #phMini .d{width:8px;height:8px;border-radius:50%;background:#4ADE80;flex:none;animation:phP 1.6s infinite}
  @keyframes phP{0%{box-shadow:0 0 0 0 rgba(74,222,128,.6)}100%{box-shadow:0 0 0 7px rgba(74,222,128,0)}}
  #phMini .n{font-size:13px;font-weight:600;max-width:150px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
  #phMini .m{font:600 14px "JetBrains Mono",ui-monospace,monospace;min-width:44px}
  #phMini button{height:36px;min-width:36px;padding:0 10px;border-radius:999px;border:1px solid rgba(255,255,255,.18);background:rgba(255,255,255,.08);color:#fff;font-size:13px;font-weight:600;display:inline-flex;align-items:center;justify-content:center;gap:6px;cursor:pointer}
  #phMini button:hover{background:rgba(255,255,255,.16)}
  #phMini button[aria-pressed=true]{background:#fff;color:#0F172A}
  #phMini .hu{background:#DC2626;border-color:#DC2626}#phMini .hu:hover{background:#B91C1C}
  @media(prefers-reduced-motion:reduce){#phMini .d{animation:none}}
  #phone .ph-note{font-size:13px;color:#475569;line-height:1.5;text-align:center}
  `;
  document.head.appendChild(css);
  const ROLE = { admin: 'Administrator', manager: 'Manager', lead: 'Team lead', agent: 'Agent' };
  let role = 'admin'; try { role = localStorage.getItem('naraRole') || 'admin'; } catch (e) {}
  const el = document.createElement('aside');
  el.id = 'phone'; el.hidden = true; el.setAttribute('aria-label', 'AFAQ Phone');
  el.innerHTML = `
  <div class="ph-h"><span class="ph-ic"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"/></svg></span>
  <div><b>NaraFX Phone</b><small>${role === 'agent' ? 'Fatima Ta · Ext 1026' : (ROLE[role] || 'Administrator') + ' · Ext 1999'}</small></div>
  <span class="ph-q" title="Connection quality"><i></i>Good</span>
  <button class="ph-x" type="button" aria-label="Hide phone" title="Hide phone. The call keeps going." data-ph="close"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M18 6L6 18M6 6l12 12"/></svg></button></div>
  <div class="ph-b">
    <div class="ph-c"><div class="ph-l">Status</div><div class="ph-st" id="phSt"><span><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"/></svg></span><div><small>Your status</small><b id="phStT">Available</b></div></div>
      <div class="ph-sts" role="group" aria-label="Set your status"><button type="button" data-st="available" aria-pressed="true"><i style="background:#16A34A"></i>Available</button><button type="button" data-st="away" aria-pressed="false"><i style="background:#D97706"></i>Away</button></div></div>
    <form class="ph-c ph-dial" id="phDial" novalidate>
      <label class="ph-l" for="phIn" style="margin:0">Dial a number or extension</label>
      <input id="phIn" inputmode="tel" autocomplete="off" placeholder="Number or Ext">
      <div class="ph-dpad">${[1,2,3,4,5,6,7,8,9,'*',0,'#'].map(k => '<button type="button" data-k="' + k + '">' + k + '</button>').join('')}</div>
      <p class="ph-err" id="phErr" role="alert"></p>
      <button class="ph-go" type="submit"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"/></svg>Call</button>
      <p class="ph-hint">55 + Ext whisper · 56 + Ext silent monitoring · 57 + Ext join</p>
    </form>
    <div class="ph-c ph-call" id="phCall">
      <span class="ph-chip" id="phChip"></span>
      <span class="ph-av" id="phAv"></span>
      <span class="ph-num" id="phNum"></span>
      <span class="ph-code" id="phCode"></span>
      <span class="ph-e" id="phE"></span>
      <span class="ph-t" id="phT" role="timer">0:00</span>
      <p class="ph-note" id="phNote"></p>
      <div class="ph-k">
        <button type="button" data-ph="mute" aria-pressed="false"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="9" y="2" width="6" height="12" rx="3"/><path d="M5 10a7 7 0 0 0 14 0M12 17v4"/></svg>Mute</button>
        <button type="button" data-ph="hold" aria-pressed="false"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="6" y="4" width="4" height="16" rx="1"/><rect x="14" y="4" width="4" height="16" rx="1"/></svg>Hold</button>
        <button type="button" data-ph="pad" aria-pressed="false"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M3 15h18M9 3v18M15 3v18"/></svg>Keypad</button>
      </div>
      <div class="ph-pad" id="phPad" hidden>${[1,2,3,4,5,6,7,8,9,'*',0,'#'].map(k => '<button type="button">' + k + '</button>').join('')}</div>
      <button class="ph-hang" type="button" data-ph="hang"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M10.7 13.3a16 16 0 0 0 3.4 2.6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2v3a2 2 0 0 1-2.2 2A19.8 19.8 0 0 1 3 4.2 2 2 0 0 1 5 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8.9 9.8"/><path d="M22 2L2 22"/></svg>Hang up</button>
    </div>
  </div>`;
  const mini = document.createElement('div');
  mini.id = 'phMini'; mini.hidden = true; mini.setAttribute('role', 'region'); mini.setAttribute('aria-label', 'Call controls');
  mini.innerHTML = '<span class="d" aria-hidden="true"></span><span class="n" id="mnN"></span><span class="m" id="mnT" role="timer">0:00</span>' +
    '<button type="button" data-mn="mute" aria-pressed="false" aria-label="Mute" title="Mute"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="9" y="2" width="6" height="12" rx="3"/><path d="M5 10a7 7 0 0 0 14 0M12 17v4"/></svg></button>' +
    '<button type="button" data-mn="hold" aria-pressed="false" aria-label="Hold" title="Hold"><svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="4" width="4" height="16" rx="1"/><rect x="14" y="4" width="4" height="16" rx="1"/></svg></button>' +
    '<button type="button" data-mn="open" aria-label="Open phone" title="Open phone"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/></svg></button>' +
    '<button type="button" class="hu" data-mn="hang"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M22 2L2 22"/><path d="M10.7 13.3a16 16 0 0 0 3.4 2.6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2v3a2 2 0 0 1-2.2 2A19.8 19.8 0 0 1 3 4.2 2 2 0 0 1 5 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8.9 9.8"/></svg>Hang up</button>';
  const ready = () => { document.body.appendChild(el); document.body.appendChild(mini); };
  document.body ? ready() : document.addEventListener('DOMContentLoaded', ready);
  const $ = id => el.querySelector('#' + id);
  let timer = null, secs = 0, cur = null;
  const fmt = s => Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');
  /* Feature codes dialled before the agent's extension */
  const MODE = {
    listen: ['Listening', 'listen', "You're listening silently. The agent and customer can't hear you.", '56', 'Silent monitoring'],
    whisper: ['Whispering', 'whisper', "Only the agent can hear you. The customer can't.", '55', 'Voice whisper'],
    talk: ['Talking', '', 'Agent and customer can hear you.', '57', 'Join conference'],
    call: ['Talking', '', "You're on the call.", '', 'Direct call']
  };
  const hide = () => { el.hidden = true; if (tab) tab.focus(); };
  const view = (inCall) => { if (inCall && !tab) makeTab(); if (!inCall && tab && !canDial) { tab.remove(); tab = null; }
    $('phCall').hidden = !inCall; $('phDial').hidden = inCall; if (tab) tab.classList.toggle('oncall', inCall); setTabText(); };
  const syncMini = () => { mini.hidden = !cur || !el.hidden; if (cur) mini.querySelector('#mnN').textContent = cur.name; mini.querySelector('#mnT').textContent = $('phT').textContent; ['mute', 'hold'].forEach(k => mini.querySelector('[data-mn=' + k + ']').setAttribute('aria-pressed', el.querySelector('[data-ph=' + k + ']').getAttribute('aria-pressed'))); };
  new MutationObserver(() => syncMini()).observe(el, { attributes: true, attributeFilter: ['hidden'] });
  const stop = (fire) => { clearInterval(timer); timer = null; el.hidden = true; const c = cur; cur = null; view(false); syncMini(); if (fire && c && c.onEnd) c.onEnd(); };
  window.naraPhone = {
    open(c) {
      if (cur && cur.onEnd && cur !== c) cur.onEnd();
      cur = c; secs = 0; view(true);
      const m = MODE[c.mode || 'listen'];
      const chip = $('phChip'); chip.className = 'ph-chip dial'; chip.textContent = 'Dialing…';
      $('phAv').textContent = m[3] ? m[3][0] : (c.ini || '');
      if (m[3]) { $('phNum').innerHTML = '<em>' + m[3] + '</em>' + String(c.ext).replace(/[^0-9]/g, ''); $('phCode').textContent = m[3] + ' ' + m[4] + ' + Ext ' + c.ext; }
      else { $('phNum').textContent = c.number || c.ext; $('phCode').textContent = m[4]; }
      $('phE').textContent = c.name + (c.team ? ' · ' + c.team : '');
      $('phNote').textContent = '';
      el.querySelectorAll('[aria-pressed]').forEach(b => b.setAttribute('aria-pressed', 'false')); $('phPad').hidden = true;
      $('phT').textContent = '0:00'; clearInterval(timer);
      const token = c; setTimeout(() => {
        if (cur !== token) return;
        chip.className = 'ph-chip ' + m[1]; chip.textContent = m[0]; $('phNote').textContent = m[2];
        timer = setInterval(() => { secs++; $('phT').textContent = fmt(secs); mini.querySelector('#mnT').textContent = fmt(secs); }, 1000);
      }, 1500);
      el.hidden = false; el.querySelector('[data-ph=hang]').focus();
    },
    close() { stop(true); },
    openIdle() { if (!cur) view(false); el.hidden = false; (cur ? el.querySelector('[data-ph=hang]') : $('phIn')).focus(); },
    current() { return cur; }
  };
  /* Status, side tab and dial pad. The dialer is for team leads and managers. */
  const ST = { available: ['Available', ''], away: ['Away', 'break'] };
  let status = 'available'; try { status = localStorage.getItem('naraStatus') || 'available'; } catch (e) {}
  if (!ST[status]) status = 'available';
  const canDial = role === 'lead' || role === 'manager' || role === 'agent';
  const canSupervise = role === 'lead' || role === 'manager';
  let tab = null;
  function setTabText() { if (!tab) return; tab.querySelector('.t span').textContent = cur ? 'On call' : ST[status][0]; tab.className = (cur ? 'oncall' : ST[status][1]) + (el.hidden ? '' : ' open'); tab.setAttribute('aria-label', 'Phone: ' + (cur ? 'On call' : ST[status][0])); }
  const setStatus = s2 => {
    status = s2; try { localStorage.setItem('naraStatus', s2); } catch (e) {}
    $('phSt').className = 'ph-st ' + ST[s2][1]; $('phStT').textContent = ST[s2][0];
    el.querySelectorAll('[data-st]').forEach(b => b.setAttribute('aria-pressed', b.dataset.st === s2));
    setTabText();
  };
  const mount = () => {
    setStatus(status);
    if (!canDial) { document.querySelectorAll('.btn').forEach(b => { if (b.textContent.trim() === 'Phone') b.hidden = true; }); view(false); return; }
    makeTab();
    document.querySelectorAll('.btn').forEach(b => { if (b.textContent.trim() === 'Phone') b.addEventListener('click', () => naraPhone.openIdle()); });
    if (!canSupervise) el.querySelector('.ph-hint').hidden = true;
    view(false);
  };
  function makeTab() {
    if (tab) return;
    tab = document.createElement('button'); tab.id = 'phTab'; tab.type = 'button';
    tab.innerHTML = '<span class="i"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"/></svg></span><span class="t"><i></i><span></span></span>';
    document.body.appendChild(tab);
    tab.addEventListener('click', () => el.hidden ? naraPhone.openIdle() : hide());
    const sync = () => { if (tab) { tab.classList.toggle('open', !el.hidden); tab.setAttribute('aria-expanded', !el.hidden); } };
    new MutationObserver(sync).observe(el, { attributes: true, attributeFilter: ['hidden'] }); sync();
    setTabText();
  }
  document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', mount) : mount();
  el.addEventListener('click', e => { const s2 = e.target.closest('[data-st]'); if (s2) setStatus(s2.dataset.st); const k = e.target.closest('[data-k]'); if (k) { $('phIn').value += k.dataset.k; $('phErr').textContent = ''; } });
  el.addEventListener('input', e => { if (e.target.id === 'phIn') $('phErr').textContent = ''; });
  el.addEventListener('submit', e => {
    e.preventDefault();
    const v = $('phIn').value.replace(/\s/g, '');
    if (!/^[0-9*#+]{3,}$/.test(v)) { $('phErr').textContent = 'Enter a number or extension first.'; $('phIn').focus(); return; }
    const code = v.slice(0, 2), ext = v.slice(2);
    const mode = canSupervise ? { '55': 'whisper', '56': 'listen', '57': 'talk' }[code] : undefined;
    $('phIn').value = '';
    if (mode && ext.length >= 3) naraPhone.open({ name: 'Ext ' + ext, ext, mode });
    else naraPhone.open({ ini: '#', name: v, number: v, ext: '', mode: 'call' });
  });
  el.addEventListener('click', e => {
    const b = e.target.closest('[data-ph]'); if (!b) return;
    const a = b.dataset.ph;
    if (a === 'hang') stop(true);
    if (a === 'close') hide();
    if (a === 'mute' || a === 'hold' || a === 'pad') { const on = b.getAttribute('aria-pressed') !== 'true'; b.setAttribute('aria-pressed', on); syncMini(); if (a === 'pad') $('phPad').hidden = !on; }
  });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && !el.hidden) hide(); });
  mini.addEventListener('click', e => {
    const b = e.target.closest('[data-mn]'); if (!b) return;
    const a = b.dataset.mn;
    if (a === 'hang') { stop(true); return; }
    if (a === 'open') { document.querySelectorAll('.drawer').forEach(d => d.hidden = true); const sc = document.getElementById('scrim'); if (sc) sc.hidden = true; naraPhone.openIdle(); return; }
    const pb = el.querySelector('[data-ph=' + a + ']'); pb.setAttribute('aria-pressed', pb.getAttribute('aria-pressed') !== 'true'); syncMini();
  });
})();
