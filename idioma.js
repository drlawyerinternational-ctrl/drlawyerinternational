/* Spanish / British English. Normalising whitespace also handles text split by HTML indentation. */
(() => {
  "use strict";
  const translations = {
  "Inicio": "Home",
  "Equipo": "Team",
  "Servicios": "Services",
  "Reseñas": "Reviews",
  "Contacto": "Contact",
  "ESTRATEGIA JURÍDICA / RESTITUCIÓN DE CAPITAL": "LEGAL STRATEGY / CAPITAL RECOVERY",
  "Claridad jurídica para proteger su patrimonio.": "Legal clarity to protect your assets.",
  "Cada situación merece una evaluación cuidadosa. Conozca las opciones jurídicas ante posibles fraudes financieros, inversiones digitales y operaciones con criptomonedas.": "Every situation deserves careful assessment. Explore legal options concerning suspected financial fraud, digital investments and cryptocurrency transactions.",
  "Solicitar una consulta": "Book a consultation",
  "02 / LAS PERSONAS": "02 / OUR PEOPLE",
  "El talento detrás de cada caso.": "The talent behind every case.",
  "Conozca los perfiles del equipo. Identidades y registros profesionales pendientes de verificación.": "Explore team profiles. Identities and professional registrations await verification.",
  "03 / ÁREAS DE PRÁCTICA": "03 / PRACTICE AREAS",
  "Protección jurídica de su patrimonio.": "Legal protection for your assets.",
  "Explore las áreas de orientación propuestas. La viabilidad de cada reclamación depende de sus circunstancias; no se garantiza la recuperación de fondos.": "Explore the proposed areas of legal guidance. The viability of each claim depends on its circumstances; recovery of funds is not guaranteed.",
  "Abogado en Derecho Internacional, Recuperación de Capital y Litigios": "International Law, Capital Recovery and Litigation",
  "Evaluación de las vías legales disponibles para reclamar fondos.": "Assessment of available legal avenues for claiming funds.",
  "Fraudes con criptomonedas": "Cryptocurrency fraud",
  "Análisis jurídico de operaciones con activos digitales.": "Legal assessment of transactions involving digital assets.",
  "Estafas en trading": "Trading scams",
  "Revisión de reclamaciones relacionadas con plataformas de inversión.": "Review of claims relating to investment platforms.",
  "Fraudes digitales": "Digital fraud",
  "Orientación ante posibles engaños financieros en línea.": "Guidance concerning suspected online financial fraud.",
  "Suplantación de identidad": "Identity theft",
  "Evaluación del uso indebido de datos personales.": "Assessment of misuse of personal information.",
  "Evaluación documental": "Document assessment",
  "Revisión de documentación y circunstancias del caso.": "Review of documents and case circumstances.",
  "Solicitar información": "Request information",
  "04 / EXPERIENCIAS": "04 / EXPERIENCES",
  "Testimonios de clientes": "Client testimonials",
  "Reseñas de muestra (ficticias).": "Sample reviews (fictional).",
  "05 / CONTACTO": "05 / CONTACT",
  "Estamos para escucharle.": "We are here to listen.",
  "Solicite información sobre una consulta jurídica.": "Enquire about a legal consultation.",
  "Contactar por WhatsApp": "Contact us on WhatsApp",
  "Hablemos": "Let’s talk",
  "Anterior": "Previous",
  "Siguiente": "Next",
  "Pausar carrusel": "Pause carousel",
  "Reproducir carrusel": "Play carousel",
  "Carrusel de colaboradores": "Team carousel",
  "Cerrar": "Close",
  "Términos, privacidad y cookies": "Terms, privacy and cookies",
  "Última actualización: 23 de diciembre de 2026": "Last updated: 23 December 2026",
  "1. Aceptación": "1. Acceptance",
  "Al pulsar «Aceptar e ingresar» usted confirma que es mayor de 18 años y acepta estos términos. Si no está de acuerdo, cierre el sitio.": "By selecting ‘Accept and enter’, you confirm that you are over 18 and accept these terms. If you do not agree, please close the website.",
  "2. Información general": "2. General information",
  "El contenido es informativo y no constituye asesoría jurídica. La relación abogado-cliente solo existe cuando se firma un acuerdo escrito.": "The content is for information purposes and does not constitute legal advice. A solicitor-client relationship only exists once a written agreement has been signed.",
  "3. Sin garantía de resultados": "3. No guarantee of results",
  "Cada caso es distinto. No se garantiza la recuperación de dinero ni un resultado determinado. Los honorarios y condiciones deben constar por escrito antes de cualquier pago.": "Every case is different. Recovery of money or any particular outcome is not guaranteed. Fees and terms must be set out in writing before any payment.",
  "4. Sus datos personales": "4. Your personal data",
  "Si nos escribe por WhatsApp, recibiremos su número, nombre de perfil y la información que envíe, para responder su consulta. No envíe contraseñas, claves privadas, frases de recuperación ni datos completos de tarjetas.": "If you contact us via WhatsApp, we will receive your number, profile name and the information you send in order to respond to your enquiry. Do not send passwords, private keys, recovery phrases or full card details.",
  "5. Sus derechos": "5. Your rights",
  "Puede solicitar conocer, actualizar, rectificar o eliminar sus datos, y revocar su autorización, conforme a la normativa aplicable (en Colombia, la Ley 1581 de 2012).": "You may request access to, updating, rectification or deletion of your data and withdraw your consent, in accordance with applicable law (in Colombia, Law 1581 of 2012).",
  "6. Cookies y almacenamiento": "6. Cookies and storage",
  "El sitio usa el almacenamiento del navegador para recordar su aceptación y su preferencia de música; el aviso de ingreso se muestra en cada visita. Puede borrarlo desde la configuración del navegador. El mapa utiliza imágenes cartográficas de OpenStreetMap al llegar a la sección de ubicación; Google Maps se abre al pulsar su enlace.": "The website uses browser storage to remember your acceptance and music preference; the entry notice is displayed on each visit. You can clear this storage through your browser settings. The map uses OpenStreetMap map images when you reach the location section; Google Maps opens when you select its link.",
  "7. Servicios de terceros": "7. Third-party services",
  "WhatsApp y otros servicios externos tienen sus propios términos y políticas.": "WhatsApp and other external services have their own terms and policies.",
  "8. Responsable y contacto": "8. Data controller and contact details",
  "[Razón social], [número de identificación], [dirección], [correo]. WhatsApp: +1 312 667 2928.": "[Legal entity name], [identification number], [address], [email]. WhatsApp: +1 312 667 2928.",
  "Volver al sitio": "Back to the website"
};
  const brand = "DR Abogados";
  const normalize = value => value.replace(/\s+/g, ' ').trim();
  const localMap = Object.create(null);
  Object.keys(translations).forEach(k => localMap[normalize(k)] = translations[k]);
  const rawText = [], rawAttrs = [];
  const managed = '#track,#case-track,#quote-dots,#profile-content,#language,#menu,#pause,#quote-pause,#ubicacion,.cookies,.musica';
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) {
    const node = walker.currentNode;
    if (!node.parentElement || node.parentElement.closest(managed)) continue;
    const raw = node.nodeValue, key = normalize(raw);
    if (Object.prototype.hasOwnProperty.call(localMap,key)) {
      rawText.push({node, es:raw, en:raw.match(/^\s*/)[0] + localMap[key] + raw.match(/\s*$/)[0]});
    }
  }
  for (const el of document.querySelectorAll('[aria-label],[title],[placeholder],[alt]')) {
    if (el.closest(managed)) continue;
    for (const attr of ['aria-label','title','placeholder','alt']) {
      const raw = el.getAttribute(attr);
      if (raw !== null && Object.prototype.hasOwnProperty.call(localMap, normalize(raw))) {
        rawAttrs.push({el,attr,es:raw,en:localMap[normalize(raw)]});
      }
    }
  }
  const termsPage = document.body.id === 'terms-page';
  const langButton = document.querySelector('#language');
  const menu = document.querySelector('#menu');
  const currentEnglish = () => document.documentElement.lang.startsWith('en');
  function updateMenuLabel() {
    if (!menu) return;
    const open = menu.getAttribute('aria-expanded') === 'true';
    menu.setAttribute('aria-label', currentEnglish() ? (open?'Close menu':'Open menu') : (open?'Cerrar menú':'Abrir menú'));
  }
  function applyLanguage(en) {
    const language = en ? 'en-GB' : 'es';
    document.documentElement.lang = language;
    for (const t of rawText) t.node.nodeValue = en ? t.en : t.es;
    for (const a of rawAttrs) a.el.setAttribute(a.attr,en?a.en:a.es);
    document.title = termsPage ? brand + (en?' | Terms and privacy':' | Términos y privacidad') : brand + (en?' | Legal guidance and assets':' | Orientación jurídica y patrimonio');
    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.content = en?'Meet our legal team and enquire about our services.':'Conozca nuestro equipo jurídico y solicite información sobre nuestros servicios.';
    if (langButton) {
      langButton.textContent = en?'ES / EN ✓':'ES ✓ / EN';
      langButton.setAttribute('aria-label',en?'Switch to Spanish':'Cambiar idioma a inglés');
    }
    updateMenuLabel();
    if (!termsPage) {
      // Content generated by app.js must be recreated in the requested language.
      document.querySelectorAll('.person').forEach(card => {
        card.querySelector('.bar-label').textContent = en?'Bar number':'N.º de registro profesional';
        card.querySelector('.cargo').textContent = en?'International Law, Capital Recovery and Litigation':'Abogado en Derecho Internacional, Recuperación de Capital y Litigios';
        card.querySelector('.profile-link').textContent = en?'View profile':'Ver perfil';
      });
      if (typeof pauseLabel === 'function') pauseLabel();
      if (typeof renderCases === 'function') renderCases(en);
      const profile = document.querySelector('#profile');
      if (profile && profile.open && window.activeProfile != null && typeof renderProfile === 'function') renderProfile(window.activeProfile);
    }
    if (termsPage) {
      const back = document.querySelector('#terms-back');
      if (back) back.href = 'index.html?lang=' + language;
    }
    try { localStorage.setItem('firma-language', language); } catch {}
    // A linked terms page or explicit URL language must remain correct on refresh.
    try {
      const url = new URL(window.location.href);
      if (url.searchParams.has('lang')) {
        url.searchParams.set('lang', language);
        history.replaceState(null, '', url.href);
      }
    } catch {}
  }
  window.firmaSetLanguage = value => applyLanguage(typeof value === 'boolean' ? value : String(value).startsWith('en'));
  if (langButton) langButton.addEventListener('click', () => applyLanguage(!currentEnglish()));
  if (menu) menu.addEventListener('click',updateMenuLabel);
  document.querySelectorAll('nav a').forEach(a=>a.addEventListener('click',updateMenuLabel));
  let initial = 'es';
  try { initial = localStorage.getItem('firma-language') || 'es'; } catch {}
  try { const explicit = new URL(window.location.href).searchParams.get('lang'); if (explicit === 'es' || explicit === 'en-GB' || explicit === 'en') initial=explicit; } catch {}
  applyLanguage(initial.startsWith('en'));
  // Keep already-open terms pages and the main page in sync.
  window.addEventListener('storage', event => {
    if (event.key === 'firma-language' && event.newValue && event.newValue.startsWith('en') !== currentEnglish()) applyLanguage(event.newValue.startsWith('en'));
  });
})();
