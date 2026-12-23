// Música de fondo (assets/musica.mp3) y aviso de cookies
(() => {
  const leer = k => { try { return localStorage.getItem(k); } catch { return null; } };
  const guardar = (k, v) => { try { localStorage.setItem(k, v); } catch {} };

  const audio = new Audio('assets/musica.mp3');
  audio.loop = true;
  audio.volume = 0.25;
  const boton = document.createElement('button');
  boton.type = 'button';
  boton.className = 'musica';

  const aviso = document.createElement('dialog');
  aviso.className = 'cookies';
  aviso.setAttribute('aria-labelledby', 'aviso-texto');
  aviso.addEventListener('cancel', e => e.preventDefault());
  const texto = document.createElement('p');
  const nota = document.createElement('p');
  nota.className = 'nota';
  const enlace = document.createElement('a');
  texto.id = 'aviso-texto';
  enlace.href = 'terminos.html';
  enlace.target = '_blank';
  const idioma = document.createElement('button');
  idioma.type = 'button';
  idioma.className = 'entry-language';
  idioma.addEventListener('click', () => { if (typeof window.firmaSetLanguage === 'function') window.firmaSetLanguage(!en()); });
  const aceptar = document.createElement('button');
  aceptar.type = 'button';
  const marca = new Image();
  marca.src = 'assets/logo-header.png';
  marca.alt = 'DR Abogados';
  marca.className = 'marca';
  aviso.append(marca, idioma, texto, nota, aceptar, enlace);

  let silenciada = leer('musica') === 'no';
  const en = () => document.documentElement.lang.startsWith('en');
  function pintar() {
    boton.textContent = audio.paused ? (en() ? '▶ Music' : '▶ Música') : (en() ? '❚❚ Pause music' : '❚❚ Pausar música');
        texto.textContent = en()
      ? 'By entering, you confirm that you are 18 or over and accept the website terms of use.'
      : 'Al ingresar, confirma que es mayor de 18 años y acepta los términos de uso del sitio web.';
    nota.textContent = en()
      ? '🎵 This experience includes music. You can mute or pause it at any time.'
      : '🎵 Esta experiencia incluye música. Puede silenciarla o pausarla en cualquier momento.';
    enlace.textContent = en() ? 'Terms of use' : 'Términos de uso';
    enlace.href = 'terminos.html?lang=' + (en() ? 'en-GB' : 'es');
    idioma.textContent = en() ? 'ES / EN ✓' : 'ES ✓ / EN';
    idioma.setAttribute('aria-label', en() ? 'Switch to Spanish' : 'Cambiar idioma a inglés');
    aceptar.textContent = en() ? 'Accept and enter' : 'Aceptar e ingresar';
  }
  const sonar = () => { if (!silenciada && !aviso.open) audio.play().catch(() => {}); };

  boton.onclick = () => {
    silenciada = !audio.paused;
    if (silenciada) audio.pause(); else sonar();
    if (leer('terminos') === 'si') guardar('musica', silenciada ? 'no' : 'si');
  };
  aceptar.onclick = () => { guardar('terminos', 'si'); guardar('musica', silenciada ? 'no' : 'si'); aviso.close(); aviso.remove(); sonar(); };

  const gestos = ['click', 'keydown', 'touchend'];
  const primerGesto = e => { if (e.target !== boton) sonar(); };
  gestos.forEach(t => document.addEventListener(t, primerGesto, true));
  audio.addEventListener('playing', () => gestos.forEach(t => document.removeEventListener(t, primerGesto, true)), { once: true });

  audio.onplay = audio.onpause = pintar;
  audio.onerror = () => boton.remove();
  new MutationObserver(pintar).observe(document.documentElement, { attributeFilter: ['lang'] });

  document.body.prepend(boton); // primero en el orden del teclado
  pintar();
  document.body.append(aviso);
  aviso.tabIndex = -1;
  aviso.showModal(); // el aviso de ingreso aparece en cada visita
  aviso.focus();
  sonar();
})();

