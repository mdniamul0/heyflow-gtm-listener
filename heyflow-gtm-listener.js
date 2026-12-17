/* Heyflow listener by MD Niamul - mdniamul.com */
/* Free basic version for multi-step Heyflow funnels. Same step logic as the
   advanced listener: Heyflow only moves forward after its own validation
   passes, so moving forward out of a screen = that step was submitted.
   Pushes <screen_name>_submit for every step (e.g. over-18 → over_18_submit)
   and one lead_submit per session. Back button, refresh and repeats push
   nothing. It never sends the answers people type. */
(function () {
  if (window.__mdnHeyflowListener) return; // tag fired twice: keep one copy
  window.__mdnHeyflowListener = true;
  window.dataLayer = window.dataLayer || [];

  var THANK_YOU_SCREENS = ['thank-you', 'thankyou', 'thanks', 'success', 'confirmation'];
  var K = { history: 'mdn_hf_basic_history', fired: 'mdn_hf_basic_fired', lead: 'mdn_hf_basic_lead' };

  function get(k, d) { try { var v = sessionStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } }
  function set(k, v) { try { sessionStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function snake(v) { return String(v || '').toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_+|_+$/g, ''); }
  function has(list, v) { for (var i = 0; i < list.length; i++) if (list[i] === v) return true; return false; }

  function push(event, step, name) {
    window.dataLayer.push({ event: event, funnel_step: step, funnel_step_name: name, page_path: location.pathname });
  }

  // Own history stack: a screen already on the path = the visitor went back
  function direction(from, to, d) {
    var hist = get(K.history, []);
    if (!from) { set(K.history, [to]); return 'entry'; }             // first view or restore after refresh
    var idx = hist.lastIndexOf(to);
    if (idx !== -1) { set(K.history, hist.slice(0, idx + 1)); return 'back'; }
    if (!hist.length && typeof d.screenIndex === 'number' && typeof d.previousScreenIndex === 'number' && d.screenIndex < d.previousScreenIndex) {
      set(K.history, [to]); return 'back';
    }
    if (hist[hist.length - 1] !== from) hist.push(from);
    hist.push(to); set(K.history, hist);
    return 'forward';
  }

  function stepSubmit(screen, index) {
    if (!screen || has(THANK_YOU_SCREENS, screen)) return;
    var fired = get(K.fired, {});
    if (fired[screen]) return;                                       // each step once per session
    fired[screen] = 1; set(K.fired, fired);
    push(snake(screen) + '_submit', typeof index === 'number' ? index + 1 : null, snake(screen));
  }

  function lead() {
    if (get(K.lead, false)) return;                                  // one lead per session
    set(K.lead, true);
    push('lead_submit', null, 'lead');
  }

  window.addEventListener('heyflow-screen-view', function (e) {
    var d = (e && e.detail) || {};
    var to = d.screenName, from = d.previousScreenName;
    if (!to) return;
    var dir = direction(from, to, d);
    if (dir === 'forward' && from) stepSubmit(from, d.previousScreenIndex);
    if (has(THANK_YOU_SCREENS, to) && dir !== 'back') lead();
  });

  window.addEventListener('heyflow-submit', function (e) {
    if (!e || !e.detail || typeof e.detail !== 'object') return;   // not a real Heyflow submit
    var d = e.detail;
    if (d.screenName) stepSubmit(d.screenName, d.screenIndex);      // keep step → lead order
    lead();
  });
})();
