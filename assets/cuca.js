// CUCA. — comportamento compartilhado das páginas
(function () {
  // Navegação muda de fundo ao rolar
  var nav = document.querySelector('.nav');
  if (nav) {
    var onScroll = function () { nav.classList.toggle('scrolled', window.scrollY > 40); };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  // Menu mobile
  var menu = document.getElementById('mobileMenu');
  document.querySelectorAll('[data-menu-open]').forEach(function (b) {
    b.addEventListener('click', function () { menu.classList.add('open'); document.body.style.overflow = 'hidden'; });
  });
  document.querySelectorAll('[data-menu-close], #mobileMenu a').forEach(function (b) {
    b.addEventListener('click', function () { menu.classList.remove('open'); document.body.style.overflow = ''; });
  });

  // Revelação ao rolar
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); } });
    }, { threshold: 0.12 });
    document.querySelectorAll('.reveal').forEach(function (el) { io.observe(el); });
  } else {
    document.querySelectorAll('.reveal').forEach(function (el) { el.classList.add('visible'); });
  }

  // Formulário (Formspree) + continuação no WhatsApp
  document.querySelectorAll('form[data-lead]').forEach(function (form) {
    form.addEventListener('submit', async function (e) {
      e.preventDefault();
      var btn = form.querySelector('button[type=submit]');
      var original = btn.innerHTML;
      btn.textContent = 'Enviando...';
      btn.disabled = true;
      try {
        var r = await fetch(form.action, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } });
        if (!r.ok) throw new Error('falha');
        btn.textContent = 'Recebido. Falamos com você em até 1 dia útil.';
        form.reset();
        var wpp = form.getAttribute('data-wpp');
        if (wpp) setTimeout(function () { window.open(wpp, '_blank'); }, 1200);
      } catch (err) {
        btn.innerHTML = original;
        btn.disabled = false;
        alert('Não conseguimos enviar agora. Tente de novo ou chame a gente no WhatsApp.');
      }
    });
  });
})();
