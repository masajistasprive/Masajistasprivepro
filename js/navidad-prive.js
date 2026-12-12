/* Decoración estacional de la portada, según la fecha de Buenos Aires. */
(() => {
  const month = new Intl.DateTimeFormat('en-US', {
    timeZone: 'America/Argentina/Buenos_Aires', month: 'numeric'
  }).format(new Date());
  if (month !== '12') return;
  const header = document.querySelector('.header-prive');
  if (!header) return;
  const decoration = document.createElement('div');
  decoration.className = 'prive-festive-lights';
  decoration.setAttribute('aria-hidden', 'true');
  for (let i = 0; i < 18; i++) decoration.append(document.createElement('i'));
  header.prepend(decoration);
  const greeting = document.createElement('div');
  greeting.className = 'prive-festive-greeting';
  const star = document.createElement('span');
  star.textContent = '✦';
  star.setAttribute('aria-hidden', 'true');
  const message = document.createElement('span');
  const greetings = {
    es: 'Felices fiestas · Un momento para vos',
    en: 'Happy holidays · A moment for yourself',
    pt: 'Boas festas · Um momento para você',
    fr: 'Joyeuses fêtes · Un moment pour vous'
  };
  const update = () => {
    message.textContent = greetings[document.documentElement.lang] || greetings.es;
  };
  update();
  greeting.append(star, message, star.cloneNode(true));
  header.after(greeting);
  new MutationObserver(update).observe(document.documentElement, {
    attributes: true, attributeFilter: ['lang']
  });
})();
