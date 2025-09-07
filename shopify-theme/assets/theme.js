(function() {
  function $(selector, root) { return (root || document).querySelector(selector); }
  function on(el, evt, cb, opts) { el && el.addEventListener(evt, cb, opts || false); }

  function togglePasswordModal(open) {
    var modal = $('#password-modal');
    if (!modal) return;
    if (open) {
      modal.removeAttribute('hidden');
      modal.classList.add('show');
      var input = $('#Password', modal);
      if (input) setTimeout(function() { input.focus(); }, 50);
    } else {
      modal.setAttribute('hidden', 'hidden');
      modal.classList.remove('show');
    }
  }

  function tryPlayAudio() {
    var audio = $('#background-audio');
    if (!audio) return;
    var play = function() {
      audio.play().catch(function() {/* ignore */});
      document.removeEventListener('click', play);
      document.removeEventListener('touchstart', play);
      document.removeEventListener('keydown', play);
    };
    // Auto-attempt; if blocked, wait for first interaction
    audio.play().catch(function() {
      document.addEventListener('click', play, { once: true });
      document.addEventListener('touchstart', play, { once: true });
      document.addEventListener('keydown', play, { once: true });
    });
  }

  function init() {
    on($('#open-password'), 'click', function() { togglePasswordModal(true); });
    on($('#close-password'), 'click', function() { togglePasswordModal(false); });
    on($('#password-modal .password-backdrop'), 'click', function() { togglePasswordModal(false); });
    on(document, 'keydown', function(e) { if (e.key === 'Escape') togglePasswordModal(false); });
    tryPlayAudio();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();

