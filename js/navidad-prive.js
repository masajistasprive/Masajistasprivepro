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
    <div class="prive-santa-flight" aria-hidden="true">
      <svg viewBox="0 0 540 140" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <g id="priveFlyingDeer">
            <path d="M-22 7L-40 28L-54 21M-7 13L-15 37L-29 38M16 10L33 26L48 18M24 3L45 7L52-4" stroke="#c39765" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
            <ellipse cx="0" cy="0" rx="28" ry="15" fill="#ad794b"/>
            <path d="M13-4L23-28L36-27L31 7Z" fill="#bd8b58"/>
            <ellipse cx="36" cy="-29" rx="17" ry="10" fill="#bd8b58"/>
            <path d="M26-34L18-51M22-42L12-45M20-46L24-55M34-36L34-55M34-46L44-52" stroke="#dfbd85" stroke-width="3" stroke-linecap="round"/>
            <path d="M20-30L12-34L15-23" fill="#c39765"/>
            <circle cx="40" cy="-32" r="2" fill="#1c1613"/><circle cx="51" cy="-27" r="3.5" fill="#eb5660"/>
            <path d="M13-9L7 13" stroke="#af263e" stroke-width="5"/><circle cx="11" cy="4" r="3" fill="#ffdd88"/>
            <path d="M-26-3L-36-13" stroke="#c39765" stroke-width="5" stroke-linecap="round"/>
          </g>
        </defs>
        <path d="M104 98Q262 122 477 65" stroke="#dfbd85" stroke-width="1.5"/>
        <g class="prive-santa-sleigh">
          <ellipse cx="59" cy="76" rx="29" ry="26" fill="#8c5e38"/><path d="M44 55L55 43L66 55" fill="#8c5e38"/>
          <path d="M70 88Q59 55 88 54Q110 57 108 89Z" fill="#c93148"/>
          <path d="M93 65L120 75" stroke="#c93148" stroke-width="12" stroke-linecap="round"/><circle cx="122" cy="76" r="5" fill="#f3c6a2"/>
          <circle cx="88" cy="43" r="13" fill="#f3c6a2"/>
          <path d="M75 43Q76 74 101 48L98 40Q90 53 75 43Z" fill="#fff6e7"/>
          <path d="M74 32Q83 4 105 26L112 35Q92 24 76 35Z" fill="#d73950"/><path d="M76 33L99 33" stroke="#fff6e7" stroke-width="6" stroke-linecap="round"/><circle cx="113" cy="35" r="5" fill="#fff6e7"/>
          <circle cx="95" cy="40" r="1.7" fill="#30201b"/>
          <path d="M24 85H110L121 70H134Q137 108 101 109H44Z" fill="#a9203b" stroke="#edc775" stroke-width="3"/>
          <path d="M35 119H119Q143 119 145 104M49 109L52 119M105 109L102 119" stroke="#edc775" stroke-width="4" stroke-linecap="round"/>
        </g>
        <use class="prive-deer deer-one" href="#priveFlyingDeer" x="217" y="86"/>
        <use class="prive-deer deer-two" href="#priveFlyingDeer" x="335" y="72"/>
        <use class="prive-deer deer-three" href="#priveFlyingDeer" x="452" y="58"/>
        <g fill="#ffe4a2"><path d="M12 87L14 92L19 94L14 96L12 101L10 96L5 94L10 92Z"/><circle cx="7" cy="113" r="2"/><circle cx="28" cy="131" r="2"/></g>
      </svg>
    </div>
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
        <rect x="101" y="209" width="18" height="29" rx="3" fill="#8b5b35"/>
        <path d="M110 48L69 111H86L49 163H70L30 222H190L150 163H171L134 111H151Z" fill="#174c39" stroke="#427858" stroke-width="1.5"/>
        <path d="M110 48L69 111H86L49 163H70L30 222H110Z" fill="#24674b" fill-opacity=".6"/>
        <path d="M110 25L114 36L126 37L117 45L120 57L110 50L100 57L103 45L94 37L106 36Z" fill="#ffe5a0"/>
        <path d="M89 100Q112 115 137 105M69 148Q111 171 154 151M52 198Q110 224 169 199" stroke="url(#priveTreeGold)" stroke-width="3" stroke-linecap="round"/>
        <g fill="#d94353" stroke="#f69286" stroke-width="1"><circle cx="95" cy="120" r="5"/><circle cx="130" cy="147" r="5"/><circle cx="81" cy="178" r="6"/><circle cx="142" cy="200" r="6"/></g>
        <g fill="#ffe7aa" class="tree-sparks"><circle cx="110" cy="76" r="3"/><circle cx="127" cy="107" r="3"/><circle cx="78" cy="146" r="3"/><circle cx="148" cy="174" r="3"/><circle cx="64" cy="211" r="3"/><circle cx="111" cy="190" r="3"/></g>
        <rect x="48" y="223" width="30" height="24" rx="3" fill="#9d293e"/><path d="M63 223V247M48 230H78" stroke="#f1cd83" stroke-width="3"/>
        <rect x="144" y="226" width="25" height="21" rx="3" fill="#d2ae65"/><path d="M156 226V247M144 233H169" stroke="#fff0bb" stroke-width="3"/>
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
