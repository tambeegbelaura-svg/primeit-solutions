// Small enhancements. The static (GitHub Pages) build relies on this for the blog filter and contact form.
(function () {
  // ---- Blog category filter ----
  var filters = document.querySelectorAll('[data-filter]');
  filters.forEach(function (btn) {
    btn.addEventListener('click', function (e) {
      e.preventDefault();
      var cat = btn.getAttribute('data-filter');
      filters.forEach(function (b) {
        var on = b === btn;
        b.classList.toggle('btn-primary', on);
        b.classList.toggle('btn-outline-secondary', !on);
      });
      document.querySelectorAll('[data-category]').forEach(function (card) {
        card.hidden = !(cat === 'All' || card.getAttribute('data-category') === cat);
      });
    });
  });

  // ---- Static contact form: opens WhatsApp or the email app with the message ready ----
  var form = document.getElementById('contactForm');
  if (!form) return;

  var f = form.elements;
  var params = new URLSearchParams(location.search);
  var want = params.get('interest');
  if (want) {
    Array.prototype.forEach.call(f.interest.options, function (o) { if (o.text === want) f.interest.value = want; });
  }
  if (params.get('subject')) f.subject.value = params.get('subject').slice(0, 120);

  var note = document.getElementById('formNote');
  var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  function valid() {
    var ok = true;
    function check(el, good) { el.classList.toggle('is-invalid', !good); if (!good) ok = false; }
    check(f.name, f.name.value.trim().length >= 2);
    check(f.email, EMAIL_RE.test(f.email.value.trim()));
    check(f.message, f.message.value.trim().length >= 10);
    return ok;
  }

  function compose() {
    var lines = ['Hello PrimeIt Solutions,', '', 'Name: ' + f.name.value.trim(), 'Email: ' + f.email.value.trim(), 'Interested in: ' + f.interest.value];
    if (f.subject.value.trim()) lines.push('Subject: ' + f.subject.value.trim());
    lines.push('', f.message.value.trim());
    return lines.join('\n');
  }

  document.getElementById('sendWhatsapp').addEventListener('click', function () {
    if (!valid()) return;
    window.open('https://wa.me/' + form.dataset.whatsapp + '?text=' + encodeURIComponent(compose()), '_blank', 'noopener');
    note.textContent = 'Opening WhatsApp with your message. Press send there to finish.';
  });

  document.getElementById('sendEmail').addEventListener('click', function () {
    if (!valid()) return;
    var subject = f.subject.value.trim() || 'Enquiry from ' + f.name.value.trim();
    location.href = 'mailto:' + form.dataset.email + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(compose());
    note.textContent = 'Opening your email app. If nothing opens, write to ' + form.dataset.email + ' directly.';
  });
})();
