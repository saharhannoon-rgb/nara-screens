/* Shared AFAQ Phone panel. naraPhone.open({ name, ext, mode: 'listen' | 'whisper' | 'talk', onEnd }) */
(function () {
  const css = document.createElement('style');
  css.textContent = `
  #phone{position:fixed;top:0;right:0;bottom:0;width:min(380px,100%);z-index:45;background:#F8FAFC;border-left:1px solid #E2E8F0;box-shadow:-12px 0 32px rgba(15,23,42,.12);display:flex;flex-direction:column;font-family:Inter,system-ui,sans-serif;color:#0F172A}
  #phone[hidden]{display:none}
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
  #phone .ph-note{font-size:13px;color:#475569;line-height:1.5;text-align:center}
  `;
  document.head.appendChild(css);
  const ROLE = { admin: 'Administrator', manager: 'Manager', lead: 'Team lead', agent: 'Agent' };
  let role = 'admin'; try { role = localStorage.getItem('naraRole') || 'admin'; } catch (e) {}
  const el = document.createElement('aside');
  el.id = 'phone'; el.hidden = true; el.setAttribute('aria-label', 'AFAQ Phone');
  el.innerHTML = `
  <div class="ph-h"><span class="ph-ic"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"/></svg></span>
  <div><b>AFAQ Phone</b><small>${ROLE[role] || 'Administrator'} · Ext 1999</small></div>
  <span class="ph-q" title="Connection quality"><i></i>Good</span>
  <button class="ph-x" type="button" aria-label="Close phone" data-ph="close"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M18 6L6 18M6 6l12 12"/></svg></button></div>
  <div class="ph-b">
    <div class="ph-c"><div class="ph-l">Status</div><div class="ph-st"><span><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"/></svg></span><div><small>Your status</small><b>Active</b></div></div></div>
    <div class="ph-c ph-call">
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
  const ready = () => document.body.appendChild(el);
  document.body ? ready() : document.addEventListener('DOMContentLoaded', ready);
  const $ = id => el.querySelector('#' + id);
  let timer = null, secs = 0, cur = null;
  const fmt = s => Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');
  /* Feature codes dialled before the agent's extension */
  const MODE = {
    listen: ['Listening', 'listen', "You're listening silently. The agent and customer can't hear you.", '56', 'Silent monitoring'],
    whisper: ['Whispering', 'whisper', "Only the agent can hear you. The customer can't.", '55', 'Voice whisper'],
    talk: ['Talking', '', 'Agent and customer can hear you.', '57', 'Join conference'],
    call: ['Talking', '', "You're on a call with the lead.", '', 'Direct call']
  };
  const stop = (fire) => { clearInterval(timer); timer = null; el.hidden = true; const c = cur; cur = null; if (fire && c && c.onEnd) c.onEnd(); };
  window.naraPhone = {
    open(c) {
      if (cur && cur.onEnd && cur !== c) cur.onEnd();
      cur = c; secs = 0;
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
        timer = setInterval(() => { secs++; $('phT').textContent = fmt(secs); }, 1000);
      }, 1500);
      el.hidden = false; el.querySelector('[data-ph=hang]').focus();
    },
    close() { stop(true); },
    current() { return cur; }
  };
  el.addEventListener('click', e => {
    const b = e.target.closest('[data-ph]'); if (!b) return;
    const a = b.dataset.ph;
    if (a === 'close' || a === 'hang') stop(true);
    if (a === 'mute' || a === 'hold' || a === 'pad') { const on = b.getAttribute('aria-pressed') !== 'true'; b.setAttribute('aria-pressed', on); if (a === 'pad') $('phPad').hidden = !on; }
  });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && !el.hidden) stop(true); });
})();
