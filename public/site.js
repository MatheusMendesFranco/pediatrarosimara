/* No cookies, requests, identifiers or analytics provider. Progressive enhancement only. */
(() => {
  const menu = document.querySelector('.menu-toggle');
  const navigation = document.getElementById('navigation');
  const close = (restoreFocus = false) => {
    if (!menu || !navigation) return;
    menu.setAttribute('aria-expanded', 'false');
    navigation.classList.remove('is-open');
    if (restoreFocus) menu.focus();
  };
  if (menu && navigation) {
    document.documentElement.classList.add('js-menu');
    menu.addEventListener('click', () => {
      const expanded = menu.getAttribute('aria-expanded') !== 'true';
      menu.setAttribute('aria-expanded', String(expanded));
      navigation.classList.toggle('is-open', expanded);
      if (expanded) navigation.querySelector('a')?.focus();
    });
    navigation.addEventListener('click', e => { if (e.target.closest('a')) close(); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') close(true); });
    document.addEventListener('click', e => { if (!e.target.closest('.header-inner')) close(); });
    document.addEventListener('focusin', e => { if (!e.target.closest('.header-inner')) close(); });
    matchMedia('(min-width: 1050px)').addEventListener('change', () => close());
  }
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  if (!reduced.matches && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('revealed');
      observer.unobserve(entry.target);
    }), {threshold: .12});
    document.querySelectorAll('[data-reveal]').forEach(element => observer.observe(element));
  }
  const allowedEvents = new Set(['cta_whatsapp','click_phone','click_directions']);
  const allowedContexts = new Set(['header','hero','about','services','allergy','booking','location','final','mobile','contact','address']);
  const allowedPaths = new Set(['/','/privacidade','/termos','/contato']);
  document.addEventListener('click', event => {
    const link = event.target.closest('[data-analytics-event]');
    if (!link) return;
    const eventName = link.dataset.analyticsEvent;
    const pagePath = allowedPaths.has(location.pathname) ? location.pathname : '/';
    const context = allowedContexts.has(link.dataset.context) ? link.dataset.context : 'contact';
    if (!allowedEvents.has(eventName)) return;
    // Local event only. A consent-reviewed integration can subscribe to this allowlisted envelope.
    const emit = name => window.dispatchEvent(new CustomEvent('clinic:analytics', {detail:{event:name,page_path:pagePath,context}}));
    emit(eventName);
    if (eventName === 'cta_whatsapp') emit('appointment_start');
    // No appointment_submit: an outbound click is not confirmation of a submitted appointment.
  });
})();
