(function () {
  var C = window.CHEF, $ = function (s) { return document.querySelector(s); };
  var dinero = function (n) { return '$' + n.toLocaleString('es-CO'); };
  var ruta = function (n) { return 'public/images/' + n + '.webp'; };
  var wa = function (t) { return 'https://wa.me/' + C.whatsapp + '?text=' + encodeURIComponent(t); };

  document.querySelectorAll('[data-ig]').forEach(function (a) { a.href = C.instagram; });
  document.querySelectorAll('[data-wa]').forEach(function (a) { a.href = wa(a.dataset.wa); });
  $('#tel').textContent = C.telefono;
  if (C.direccion) $('#dir').textContent = C.direccion;
  $('#hor').innerHTML = C.horario.join('<br>');
  document.querySelectorAll('[data-maps]').forEach(function (a) { a.href = C.google[a.dataset.maps]; });

  /* Chef */
  if (C.chef.entrada) $('#historia').textContent = C.chef.entrada;
  if (C.chef.historia.length) $('#bio').innerHTML = C.chef.historia.map(function (t) { return '<p>' + t + '</p>'; }).join('');
  if (C.chef.foto) $('#retrato').innerHTML = '<img src="' + C.chef.foto + '" alt="El chef de Le Chef Gourmet">';

  /* Video de portada; las fotos quedan como respaldo si no carga */
  if (C.video) {
    var media = $('#portada-media'), fotos = [].slice.call(media.children);
    var movil = matchMedia('(max-width: 860px)').matches, src = movil && C.videoMovil ? C.videoMovil : C.video;
    var v = document.createElement('video'), pausa = document.createElement('button');
    var quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;
    v.muted = true; v.defaultMuted = true; v.loop = true; v.playsInline = true; v.autoplay = !quieto;
    v.setAttribute('muted', ''); v.setAttribute('playsinline', '');
    v.setAttribute('aria-label', 'Video: la pasta fresca, de la harina a la mesa');
    v.poster = src.replace('.mp4', '.jpg');
    v.controls = quieto;
    v.onerror = function () { v.remove(); media.classList.remove('con-video'); fotos.forEach(function (f) { media.appendChild(f); }); };
    fotos.forEach(function (f) { f.remove(); });
    media.classList.add('con-video'); media.append(v); v.src = src;
  }

  /* Pasta fresca y eventos */
  $('#dia-pasta').textContent = C.diaPasta;
  $('#ev-precio').textContent = dinero(C.precioEmpanada) + ' cada una';
  var cant = function (id) { return Math.max(0, Math.floor(+$(id).value || 0)); };
  var total = function () {
    var n = cant('#ev-emp');
    $('#ev-total').textContent = n ? n + ' empanaditas: ' + dinero(n * C.precioEmpanada) : '';
  };
  $('#ev-emp').oninput = total;
  var hoyLocal = new Date(); $('#ev-fecha').min = new Date(hoyLocal - hoyLocal.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
  $('#form-ev').addEventListener('submit', function (e) {
    e.preventDefault();
    var em = cant('#ev-emp'), sa = cant('#ev-san'), f = $('#ev-fecha').value;
    var err = !em && !sa ? 'Indique cuántas empanaditas o sándwiches necesita.' : !f ? 'Elija la fecha del evento.' : f < $('#ev-fecha').min ? 'Elija una fecha a partir de hoy.' : '';
    $('#ev-error').textContent = err; $('#ev-error').hidden = !err; $('#ev-aviso').hidden = !!err;
    if (err) return;
    var url = wa('Hola, quisiera cotizar un pedido para un evento.\nFecha: ' + f.split('-').reverse().join('/') + (em ? '\nEmpanaditas: ' + em + ' (' + dinero(em * C.precioEmpanada) + ')' : '') + (sa ? '\nSándwiches de pollo: ' + sa : ''));
    $('#ev-enlace').href = url; window.open(url, '_blank', 'noopener');
  });

  /* Opiniones */
  var estrellas = function (n) { return '★★★★★'.slice(0, Math.round(n)); };
  $('#nota').textContent = C.google.nota.toFixed(1).replace('.', ',');
  $('#estrellas').textContent = estrellas(C.google.nota);
  $('#estrellas').setAttribute('aria-label', C.google.nota + ' de 5 estrellas');
  $('#nota-pie').textContent = 'Calificación de nuestros ' + C.google.total + ' comensales que han opinado en Google (' + C.google.fecha + ').';
  C.resenas.forEach(function (r) {
    var q = document.createElement('blockquote'), t = document.createElement('p'), a = document.createElement('footer');
    t.textContent = r.texto; a.textContent = r.autor + ' · ' + estrellas(r.estrellas); q.append(t, a);
    $('#resenas').appendChild(q); $('#resenas').hidden = false;
  });

  /* Cocotte interactiva */
  C.ingredientes.forEach(function (g, i) {
    var b = document.createElement('button'); b.type = 'button'; b.className = 'punto';
    b.style.left = g.x + '%'; b.style.top = g.y + '%'; b.setAttribute('aria-label', g.n);
    var ver = function () {
      $('#ing-nombre').textContent = g.n; $('#ing-texto').textContent = g.t;
      document.querySelectorAll('.punto').forEach(function (x) { x.setAttribute('aria-pressed', x === b); });
    };
    b.onclick = ver; b.onmouseenter = ver; b.onfocus = ver;
    $('#cocotte').appendChild(b); if (!i) ver();
  });

  /* Carta */
  var tabs = $('#pestanas'), cont = $('#platos'), vit = $('#vitrina');
  function mostrar(p, li) {
    vit.src = ruta(p.img); $('#vitrina-pie').textContent = p.n;
    cont.querySelectorAll('.plato').forEach(function (x) { x.classList.toggle('activo', x === li); });
  }
  function seccion(i) {
    var s = C.carta[i], primero = null;
    [].forEach.call(tabs.children, function (b, j) { b.setAttribute('aria-selected', j === i); b.tabIndex = j === i ? 0 : -1; });
    cont.innerHTML = '<h3 class="curso">' + s.nombre + '</h3><p class="curso-es">' + s.es + '</p>';
    cont.setAttribute('role', 'tabpanel');
    s.platos.filter(function (p) { return p.disponible !== false; }).forEach(function (p) {
      var li = document.createElement('article'); li.className = 'plato';
      var etiqueta = p.img ? 'button type="button"' : 'div';
      li.innerHTML = (p.img ? '<img class="foto-movil" loading="lazy" src="' + ruta(p.img) + '" alt="' + p.n + '">' : '') +
        '<' + etiqueta + ' class="linea"><span class="nombre">' + p.n + '</span><span class="puntos"></span><span class="precio">' + dinero(p.p) + '</span></' + (p.img ? 'button' : 'div') + '>' +
        (p.d ? '<p>' + p.d + '</p>' : '') + (p.x ? '<p class="extra">' + p.x + '</p>' : '');
      if (p.img) {
        var ver = function () { mostrar(p, li); };
        li.addEventListener('mouseenter', ver); li.addEventListener('click', ver);
        li.querySelector('button').addEventListener('focus', ver);
        if (!primero) primero = ver;
      }
      cont.appendChild(li);
    });
    if (primero) primero();
  }
  C.carta.forEach(function (s, i) {
    var b = document.createElement('button'); b.type = 'button'; b.setAttribute('role', 'tab'); b.textContent = s.nombre;
    b.onclick = function () { seccion(i); };
    b.onkeydown = function (e) {
      var d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
      if (d) { var k = (i + d + C.carta.length) % C.carta.length; seccion(k); tabs.children[k].focus(); }
    };
    tabs.appendChild(b);
  });
  seccion(0);

  /* Galería con filtros y visor */
  var pista = $('#pista'), visor = $('#visor'), lista = [], actual = 0;
  var precio = {};
  C.carta.forEach(function (c) { c.platos.forEach(function (p) { precio[p.n] = p.p; }); });
  var titulo = function (g) { return g[1] + (precio[g[1]] ? ' · ' + dinero(precio[g[1]]) : ''); };
  function ver(i) {
    actual = (i + lista.length) % lista.length; var g = lista[actual];
    $('#visor-img').src = ruta(g[0]); $('#visor-img').alt = g[1]; $('#visor-pie').textContent = titulo(g);
  }
  function pintar(f) {
    lista = C.galeria.filter(function (g) { return f === 'Todo' || g[2] === f; });
    pista.innerHTML = ''; pista.scrollLeft = 0;
    lista.forEach(function (g, i) {
      var b = document.createElement('button'); b.type = 'button';
      b.innerHTML = '<img loading="lazy" src="' + ruta(g[0]) + '" alt="' + g[1] + '"><span>' + titulo(g) + '</span>';
      b.onclick = function () { ver(i); visor.showModal(); };
      pista.appendChild(b);
    });
    [].forEach.call($('#filtros').children, function (x) { x.setAttribute('aria-pressed', x.textContent === f); });
  }
  ['Todo', 'Pastas', 'Clásicos', 'Postres', 'Bebidas'].forEach(function (f) {
    var b = document.createElement('button'); b.type = 'button'; b.textContent = f; b.onclick = function () { pintar(f); }; $('#filtros').appendChild(b);
  });
  pintar('Todo');
  $('#ant').onclick = function () { pista.scrollBy({ left: -pista.clientWidth * .7, behavior: 'smooth' }); };
  $('#sig').onclick = function () { pista.scrollBy({ left: pista.clientWidth * .7, behavior: 'smooth' }); };
  $('#v-ant').onclick = function () { ver(actual - 1); };
  $('#v-sig').onclick = function () { ver(actual + 1); };
  visor.addEventListener('keydown', function (e) { if (e.key === 'ArrowLeft') ver(actual - 1); if (e.key === 'ArrowRight') ver(actual + 1); });
  $('#cerrar').onclick = function () { visor.close(); };
  visor.onclick = function (e) { if (e.target === visor) visor.close(); };

  /* Reserva: se envía por WhatsApp; la casa confirma */
  var fecha = $('#f-fecha'), hoy = new Date();
  var iso = function (d) { return new Date(d - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10); };
  fecha.min = iso(hoy);
  $('#copiar').onclick = function () {
    var b = this;
    var fallo = function () { var r = document.createRange(); r.selectNode($('#tel')); getSelection().removeAllRanges(); getSelection().addRange(r); };
    try { navigator.clipboard.writeText(C.telefono).then(function () { b.textContent = 'Copiado'; }, fallo); } catch (e) { fallo(); }
  };
  $('#form').addEventListener('submit', function (e) {
    e.preventDefault();
    var n = $('#f-nombre').value.trim(), f = fecha.value, h = $('#f-hora').value, p = +$('#f-personas').value, nota = $('#f-nota').value.trim();
    var err = !n ? 'Escriba su nombre.' : !f ? 'Elija el día.' : f < iso(new Date()) ? 'Elija un día a partir de hoy.' : !h ? 'Elija la hora.' : !(p >= 1) ? 'Indique cuántas personas serán.' : '';
    if (!err) {
      var rango = C.atencion[new Date(f + 'T12:00').getDay()];
      if (!rango) err = 'Ese día la casa no abre. Elija de martes a domingo.';
      else if (h < rango[0] || h > rango[1]) err = 'Ese día atendemos de ' + rango[0] + ' a ' + rango[1] + '. Elija otra hora.';
    }
    $('#error').textContent = err; $('#error').hidden = !err; $('#aviso').hidden = !!err;
    if (err) return;
    var url = wa('Hola, Le Chef Gourmet. Quisiera reservar una mesa.\nNombre: ' + n + '\nDía: ' + f.split('-').reverse().join('/') + '\nHora: ' + h + '\nPersonas: ' + p + (nota ? '\nNota: ' + nota : ''));
    $('#enlace').href = url;
    window.open(url, '_blank', 'noopener');
  });
})();

(function () {
  var p = document.getElementById('pestana'), r = document.getElementById('reserva');
  if (!p || !r || !('IntersectionObserver' in window)) return;
  new IntersectionObserver(function (e) { p.classList.toggle('oculta', e[0].isIntersecting); }, { threshold: 0.15 }).observe(r);
})();
