/* Navidad en la portada, según la fecha de Buenos Aires. */
(() => {
  const month = new Intl.DateTimeFormat('en-US', {
    timeZone: 'America/Argentina/Buenos_Aires', month: 'numeric'
  }).format(new Date());
  if (month !== '12') return;
  const header = document.querySelector('.header-prive');
  if (!header) return;
  const scene = document.createElement('section');
  scene.className = 'prive-christmas';
  scene.setAttribute('aria-labelledby', 'priveChristmasTitle');
  scene.innerHTML = `
    <div class="prive-christmas-glow" aria-hidden="true"></div>
    <div class="prive-christmas-copy">
      <span class="prive-christmas-kicker">DICIEMBRE EN PRIVÉ</span>
      <h2 id="priveChristmasTitle">Encendé la magia.</h2>
      <p class="prive-christmas-message">Estas fiestas, regalate un momento para vos.</p>
      <span class="prive-christmas-wish">Felices fiestas</span>
    </div>
    <div class="prive-christmas-art" aria-hidden="true">
      <div class="prive-christmas-orb orb-gold"></div>
      <div class="prive-christmas-orb orb-ruby"></div>
      <svg class="prive-christmas-tree" viewBox="0 0 220 260" fill="none">
        <defs>
          <linearGradient id="priveTreeGold" x1="30" y1="30" x2="190" y2="240" gradientUnits="userSpaceOnUse"><stop stop-color="#fff1b7"/><stop offset=".45" stop-color="#b88739"/><stop offset=".75" stop-color="#ffdf8e"/><stop offset="1" stop-color="#9d6a28"/></linearGradient>
        </defs>
        <path class="tree-halo" d="M110 43C73 86 149 79 127 102S51 129 79 145S173 149 152 174S33 206 63 217S158 232 181 221" stroke="url(#priveTreeGold)" stroke-width="3" stroke-linecap="round"/>
        <path d="M110 25L113 35L124 38L113 41L110 52L107 41L96 38L107 35Z" fill="#ffe5a0"/>
        <path d="M110 61L42 224H183L110 61Z" fill="url(#priveTreeGold)" fill-opacity=".035"/>
        <g fill="#ffe7aa" class="tree-sparks"><circle cx="105" cy="75" r="2.5"/><circle cx="132" cy="111" r="3"/><circle cx="77" cy="146" r="3"/><circle cx="148" cy="175" r="3"/><circle cx="64" cy="211" r="3"/><circle cx="157" cy="225" r="2.5"/></g>
        <ellipse cx="112" cy="243" rx="66" ry="5" fill="#dfbc70" fill-opacity=".12"/>
      </svg>
      <span class="christmas-spark spark-one">✦</span><span class="christmas-spark spark-two">✧</span><span class="christmas-spark spark-three">✦</span>
    </div>`;
  header.after(scene);
  const translations = {
    es: ['DICIEMBRE EN PRIVÉ', 'Encendé la magia.', 'Estas fiestas, regalate un momento para vos.', 'Felices fiestas'],
    en: ['DECEMBER AT PRIVÉ', 'Light up the magic.', 'This holiday season, take a moment for yourself.', 'Happy holidays'],
    pt: ['DEZEMBRO NO PRIVÉ', 'Acenda a magia.', 'Nestas festas, reserve um momento para você.', 'Boas festas'],
    fr: ['DÉCEMBRE CHEZ PRIVÉ', 'Allumez la magie.', 'Pour les fêtes, offrez-vous un moment à vous.', 'Joyeuses fêtes']
  };
  const nodes = ['.prive-christmas-kicker', 'h2', '.prive-christmas-message', '.prive-christmas-wish'].map(s => scene.querySelector(s));
  const update = () => {
    const copy = translations[document.documentElement.lang] || translations.es;
    nodes.forEach((node, i) => { node.textContent = copy[i]; });
  };
  update();
  new MutationObserver(update).observe(document.documentElement, {attributes:true, attributeFilter:['lang']});
})();
