const CLAVE_EQUIPO = 'ogniva-equipo-v1';
const CLAVE_YO = 'ogniva-yo-v1';
const AVATAR_DEFECTO = 'imagenes/avatar.svg';

const RANGOS = [
  { id: 'creador', nombre: 'Создатель игры', color: '#ffd166', nivel: 1 },
  { id: 'zam', nombre: 'Заместитель создателя игры', color: '#ffb347', nivel: 1 },
  { id: 'tester', nombre: 'Тестировщики', color: '#9ad1ff', nivel: 1 },
  { id: 'ga', nombre: 'ГА', color: '#b39ddb', nivel: 1 },
  { id: 'ozga', nombre: 'ОЗГА', color: '#ce93d8', nivel: 1 },
  { id: 'zga', nombre: 'ЗГА', color: '#e1bee7', nivel: 1 },
  { id: 'kur_org', nombre: 'Кураторы организации', color: '#80cbc4', nivel: 1 },
  { id: 'kur_adm', nombre: 'Кураторы администраций', color: '#80deea', nivel: 1 },
  { id: 'kur_opg', nombre: 'Куратор ОПГ', color: '#ffab91', nivel: 1 },
  { id: 'sen_admin', nombre: 'Старший администратор', color: '#ef9a9a', nivel: 1 },
  { id: 'admin', nombre: 'Администратор', color: '#f48fb1', nivel: 1 },
  { id: 'sen_mod', nombre: 'Старший модератор', color: '#90caf9', nivel: 1 },
  { id: 'mod', nombre: 'Модератор', color: '#a5d6a7', nivel: 1 },
  { id: 'obs_cb', nombre: 'Следящий: ЦБ', color: '#ffe082', nivel: 2, grupo: 'Следящие по организации' },
  { id: 'obs_umvd', nombre: 'Следящий: УМВД', color: '#ffe082', nivel: 2, grupo: 'Следящие по организации' },
  { id: 'obs_gibdd', nombre: 'Следящий: ГИБДД', color: '#ffe082', nivel: 2, grupo: 'Следящие по организации' },
  { id: 'obs_fsb', nombre: 'Следящий: ФСБ', color: '#ffe082', nivel: 2, grupo: 'Следящие по организации' },
  { id: 'obs_mo', nombre: 'Следящий: МО', color: '#ffe082', nivel: 2, grupo: 'Следящие по организации' },
  { id: 'obs_fsin', nombre: 'Следящий: ФСИН', color: '#ffe082', nivel: 2, grupo: 'Следящие по организации' },
  { id: 'obs_opg_arz', nombre: 'Следящий: АРЗ ОПГ', color: '#ffcc80', nivel: 2, grupo: 'Следящие по ОПГ' },
  { id: 'obs_opg_yuzh', nombre: 'Следящий: ЮЖ ОПГ', color: '#ffcc80', nivel: 2, grupo: 'Следящие по ОПГ' },
  { id: 'obs_opg_bat', nombre: 'Следящий: БАТ ОПГ', color: '#ffcc80', nivel: 2, grupo: 'Следящие по ОПГ' },
  { id: 'jun_mod', nombre: 'Младший модератор', color: '#c5e1a5', nivel: 2 },
  { id: 'helper', nombre: 'Хелпер', color: '#cfd8dc', nivel: 3 },
  { id: 'leader_cb', nombre: 'Лидер: ЦБ', color: '#ffd54f', nivel: 3, grupo: 'Лидеры' },
  { id: 'leader_umvd', nombre: 'Лидер: УМВД', color: '#ffd54f', nivel: 3, grupo: 'Лидеры' },
  { id: 'leader_fsb', nombre: 'Лидер: ФСБ', color: '#ffd54f', nivel: 3, grupo: 'Лидеры' },
  { id: 'leader_gibdd', nombre: 'Лидер: ГИБДД', color: '#ffd54f', nivel: 3, grupo: 'Лидеры' },
  { id: 'leader_mo', nombre: 'Лидер: МО', color: '#ffd54f', nivel: 3, grupo: 'Лидеры' },
  { id: 'leader_fsin', nombre: 'Лидер: ФСИН', color: '#ffd54f', nivel: 3, grupo: 'Лидеры' },
  { id: 'leader_opg_arz', nombre: 'Лидер АРЗ ОПГ', color: '#ff8a65', nivel: 3, grupo: 'Лидеры ОПГ' },
  { id: 'leader_opg_yuzh', nombre: 'Лидер ЮЖ ОПГ', color: '#ff8a65', nivel: 3, grupo: 'Лидеры ОПГ' },
  { id: 'leader_opg_bat', nombre: 'Лидер БАТ ОПГ', color: '#ff8a65', nivel: 3, grupo: 'Лидеры ОПГ' }
];

const EQUIPO_INICIAL = [
  { id: 'semilla-1', nombre: '', rol: 'Место первого участника пока свободно — зарегистрируйся', rango: 'creador', color: '#ffd166', avatar: '', semilla: true },
  { id: 'semilla-2', nombre: 'Yroslav_Goidarav', rol: 'Менеджер проекта. Создал этот сайт и Discord-канал.', rango: 'creador', color: '#ffd166', avatar: '', semilla: true }
];

const AVATARES_PREDEFINIDOS = [
  { nombre: 'Огонь', a: '#ff7a1a', b: '#ffd985' },
  { nombre: 'Лёд', a: '#6fe3ff', b: '#b6f3ff' },
  { nombre: 'Золото', a: '#ffd985', b: '#ff9f1c' },
  { nombre: 'Лес', a: '#3ddc97', b: '#b9f6ca' },
  { nombre: 'Закат', a: '#ff5d8f', b: '#ffb26b' },
  { nombre: 'Ночь', a: '#5b6cff', b: '#b39ddb' },
  { nombre: 'Сталь', a: '#78909c', b: '#cfd8dc' },
  { nombre: 'Волк', a: '#37474f', b: '#ff8a65' }
];

function svgAvatar(opcion) {
  const svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop stop-color="' + opcion.a + '"/><stop offset="1" stop-color="' + opcion.b + '"/></linearGradient></defs><circle cx="40" cy="40" r="40" fill="url(#g)"/><circle cx="40" cy="31" r="13" fill="#0a1124" opacity=".45"/><path d="M12 74c3-15 14-23 28-23s25 8 28 23z" fill="#0a1124" opacity=".45"/></svg>';
  return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
}

function montarAvatares(contenedor, alElegir) {
  if (!contenedor) return;
  contenedor.textContent = '';
  AVATARES_PREDEFINIDOS.forEach(opcion => {
    const boton = document.createElement('button');
    boton.type = 'button';
    boton.className = 'avatar-opcion';
    boton.setAttribute('aria-label', 'Аватар: ' + opcion.nombre);
    const imagen = document.createElement('img');
    imagen.src = svgAvatar(opcion);
    imagen.alt = '';
    boton.append(imagen);
    boton.addEventListener('click', () => {
      contenedor.querySelectorAll('.avatar-opcion').forEach(b => b.classList.remove('activo'));
      boton.classList.add('activo');
      alElegir(svgAvatar(opcion));
    });
    contenedor.append(boton);
  });
}

document.addEventListener('DOMContentLoaded', () => {
  const boton = document.querySelector('.menu-boton');
  const menu = document.querySelector('.menu');
  if (boton && menu) boton.addEventListener('click', () => {
    const abierto = menu.classList.toggle('abierto');
    boton.setAttribute('aria-expanded', String(abierto));
  });

  const puntosBoton = document.getElementById('puntos-boton');
  const puntosMenu = document.getElementById('puntos-menu');
  if (puntosBoton && puntosMenu) {
    puntosBoton.addEventListener('click', evento => {
      evento.stopPropagation();
      const abierto = puntosMenu.classList.toggle('abierto');
      puntosBoton.setAttribute('aria-expanded', String(abierto));
    });
    document.addEventListener('click', evento => {
      if (!puntosMenu.contains(evento.target) && evento.target !== puntosBoton) {
        puntosMenu.classList.remove('abierto');
        puntosBoton.setAttribute('aria-expanded', 'false');
      }
    });
  }

  document.querySelectorAll('[data-anio]').forEach(e => { e.textContent = new Date().getFullYear(); });
  document.querySelectorAll('[data-hoy]').forEach(e => {
    const d = new Date();
    e.dateTime = d.toISOString().slice(0, 10);
    e.textContent = d.toLocaleDateString();
  });

  const nieve = document.getElementById('nieve');
  if (nieve) {
    const copos = document.createDocumentFragment();
    for (let i = 0; i < 34; i++) {
      const copo = document.createElement('span');
      copo.style.left = (Math.random() * 100).toFixed(1) + '%';
      copo.style.setProperty('--tam', (2 + Math.random() * 4).toFixed(1) + 'px');
      copo.style.setProperty('--op', (0.35 + Math.random() * 0.5).toFixed(2));
      copo.style.setProperty('--dur', (9 + Math.random() * 12).toFixed(1) + 's');
      copo.style.setProperty('--ret', (-Math.random() * 18).toFixed(1) + 's');
      copo.style.setProperty('--der', ((Math.random() - 0.5) * 120).toFixed(0) + 'px');
      copos.append(copo);
    }
    nieve.append(copos);
  }

  const cuenta = document.querySelector('[data-cuenta]');
  function actualizarCuenta() {
    if (!cuenta) return;
    const ahora = new Date();
    const proximo = new Date(ahora.getFullYear() + 1, 0, 1);
    const restante = Math.max(0, proximo - ahora);
    const dias = Math.floor(restante / 86400000);
    const horas = Math.floor(restante / 3600000) % 24;
    const minutos = Math.floor(restante / 60000) % 60;
    cuenta.textContent = 'До Нового года: ' + dias + ' дн. ' + String(horas).padStart(2, '0') + ' ч. ' + String(minutos).padStart(2, '0') + ' мин.';
  }
  actualizarCuenta();
  setInterval(actualizarCuenta, 60000);

  function rangoPorId(id) { return RANGOS.find(r => r.id === id) || null; }
  function colorDe(miembro) { return miembro.color || (rangoPorId(miembro.rango) || {}).color || '#ffd166'; }
  function leer(clave, alternativa) {
    try {
      const guardado = localStorage.getItem(clave);
      if (!guardado) return alternativa.slice();
      const datos = JSON.parse(guardado);
      return Array.isArray(datos) && datos.length ? datos : alternativa.slice();
    } catch (e) { return alternativa.slice(); }
  }
  function guardar(clave, datos) {
    try { localStorage.setItem(clave, JSON.stringify(datos)); return true; }
    catch (e) { return false; }
  }
  const cargarEquipo = () => leer(CLAVE_EQUIPO, EQUIPO_INICIAL);
  function getIdYo() { try { return localStorage.getItem(CLAVE_YO) || ''; } catch (e) { return ''; } }
  function ponerIdYo(id) { try { localStorage.setItem(CLAVE_YO, id); } catch (e) {} }
  function miembroYo() { const id = getIdYo(); return id ? cargarEquipo().find(m => m.id === id) || null : null; }
  function esCreador() { return getIdYo() === 'semilla-2'; }

  function actualizarPuntos() {
    const yo = miembroYo();
    const registro = document.getElementById('punto-registro');
    const perfil = document.getElementById('punto-perfil');
    const admin = document.getElementById('punto-admin');
    if (registro) registro.hidden = !!yo;
    if (perfil) perfil.hidden = !yo;
    if (admin) admin.hidden = !esCreador();
  }

  function hacerLista(rangos, numerar) {
    const lista = document.createElement('ul');
    lista.className = 'jerarquia-lista';
    rangos.forEach((rango, indice) => {
      const li = document.createElement('li');
      li.className = 'fila-rango';
      li.style.setProperty('--rango-color', rango.color);
      const numero = document.createElement('span');
      numero.className = 'numero-rango';
      numero.textContent = numerar ? (indice + 1) + '.' : '';
      const nombre = document.createElement('span');
      nombre.textContent = rango.nombre;
      const punto = document.createElement('span');
      punto.className = 'punto-rango';
      li.append(numero, nombre, punto);
      lista.append(li);
    });
    return lista;
  }

  function pintarJerarquia() {
    const contenedor = document.getElementById('jerarquia');
    if (!contenedor) return;
    contenedor.textContent = '';
    [{ titulo: 'Основная иерархия', nivel: 1, numerar: true },
     { titulo: 'Дополнительно', nivel: 2, numerar: false },
     { titulo: 'Ещё ниже', nivel: 3, numerar: false }].forEach(seccion => {
      const bloque = document.createElement('div');
      bloque.className = 'jerarquia-grupo';
      const titulo = document.createElement('h4');
      titulo.textContent = seccion.titulo;
      bloque.append(titulo);
      const rangos = RANGOS.filter(r => r.nivel === seccion.nivel);
      const sinGrupo = rangos.filter(r => !r.grupo);
      if (sinGrupo.length) bloque.append(hacerLista(sinGrupo, seccion.numerar));
      const grupos = [...new Set(rangos.filter(r => r.grupo).map(r => r.grupo))];
      grupos.forEach(nombreGrupo => {
        const subtitulo = document.createElement('h4');
        subtitulo.className = 'subgrupo';
        subtitulo.textContent = nombreGrupo;
        bloque.append(subtitulo, hacerLista(rangos.filter(r => r.grupo === nombreGrupo), false));
      });
      contenedor.append(bloque);
    });
  }

  function pintarEquipo() {
    const equipo = document.getElementById('equipo');
    if (!equipo) return;
    const lista = cargarEquipo();
    equipo.textContent = '';
    lista.forEach((miembro, indice) => {
      const li = document.createElement('li');
      li.className = 'miembro' + (miembro.semilla && !miembro.nombre ? ' vacio' : '');

      const img = document.createElement('img');
      img.className = 'avatar';
      img.src = miembro.avatar || AVATAR_DEFECTO;
      img.alt = miembro.nombre ? 'Аватарка: ' + miembro.nombre : 'Аватарка не загружена';
      img.width = 60;
      img.height = 60;

      const datos = document.createElement('div');
      datos.className = 'miembro-datos';
      const titulo = document.createElement('strong');
      const numero = document.createElement('span');
      numero.className = 'numero';
      numero.textContent = (indice + 1) + '. ';
      const nombre = document.createElement('span');
      nombre.className = 'nombre-usuario';
      nombre.style.color = colorDe(miembro);
      nombre.textContent = miembro.nombre || 'Первый участник команды';
      titulo.append(numero, nombre);
      datos.append(titulo);
      if (miembro.nombre) {
        const rango = rangoPorId(miembro.rango);
        if (rango) {
          const insignia = document.createElement('span');
          insignia.className = 'rango';
          insignia.style.setProperty('--rango-color', colorDe(miembro));
          insignia.textContent = rango.nombre;
          datos.append(insignia);
        }
      }
      const rol = document.createElement('p');
      rol.textContent = miembro.rol || '—';
      datos.append(rol);
      li.append(img, datos);

      if (!miembro.semilla && miembro.id !== getIdYo()) {
        const quitar = document.createElement('button');
        quitar.className = 'quitar';
        quitar.type = 'button';
        quitar.textContent = 'Удалить';
        quitar.setAttribute('aria-label', 'Удалить ' + miembro.nombre);
        quitar.addEventListener('click', () => {
          if (!confirm('Удалить ' + miembro.nombre + ' из списка?')) return;
          guardar(CLAVE_EQUIPO, cargarEquipo().filter(m => m.id !== miembro.id));
          pintarEquipo();
          llenarSelects();
        });
        li.append(quitar);
      }
      equipo.append(li);
    });
  }

  function prepararAvatar(archivo, listo) {
    if (!archivo) { listo(''); return; }
    if (!archivo.type.startsWith('image/')) { listo('', 'Можно загрузить только изображение.'); return; }
    const lector = new FileReader();
    lector.onerror = () => listo('', 'Не удалось прочитать файл.');
    lector.onload = () => {
      const imagen = new Image();
      imagen.onerror = () => listo('', 'Не удалось открыть изображение.');
      imagen.onload = () => {
        const lado = Math.min(imagen.width, imagen.height);
        const lienzo = document.createElement('canvas');
        lienzo.width = 160;
        lienzo.height = 160;
        const contexto = lienzo.getContext('2d');
        contexto.drawImage(imagen, (imagen.width - lado) / 2, (imagen.height - lado) / 2, lado, lado, 0, 0, 160, 160);
        listo(lienzo.toDataURL('image/jpeg', 0.8));
      };
      imagen.src = lector.result;
    };
    lector.readAsDataURL(archivo);
  }

  function actualizarRegistro() {
    const yo = miembroYo();
    const invitado = document.getElementById('registro-invitado');
    const ya = document.getElementById('registro-ya');
    const nombre = document.getElementById('nombre-ya');
    if (invitado) invitado.hidden = !!yo;
    if (ya) ya.hidden = !yo;
    if (nombre && yo) nombre.textContent = yo.nombre;
  }

  const forma = document.getElementById('registro');
  const estado = document.getElementById('estado-registro');
  const vista = document.getElementById('vista-avatar');
  if (forma && estado && vista) {
    const entradaAvatar = forma.elements.avatar;
    const botonEnviar = forma.querySelector('button[type="submit"]');
    const opciones = document.getElementById('avatar-opciones-registro');
    let presetRegistro = '';
    montarAvatares(opciones, datos => { presetRegistro = datos; vista.src = datos; });
    entradaAvatar.addEventListener('change', () => {
      presetRegistro = '';
      if (opciones) opciones.querySelectorAll('.avatar-opcion').forEach(b => b.classList.remove('activo'));
      prepararAvatar(entradaAvatar.files[0], (datos, error) => {
        if (error) { estado.textContent = error; entradaAvatar.value = ''; return; }
        vista.src = datos || AVATAR_DEFECTO;
      });
    });
    forma.addEventListener('submit', evento => {
      evento.preventDefault();
      const nombre = forma.elements.nombre.value.trim();
      const rol = forma.elements.rol.value.trim();
      if (!nombre) return;
      botonEnviar.disabled = true;
      const tomarAvatar = listo => presetRegistro ? listo(presetRegistro) : prepararAvatar(entradaAvatar.files[0], listo);
      tomarAvatar((avatar, error) => {
        botonEnviar.disabled = false;
        if (error) { estado.textContent = error; return; }
        const id = 'u-' + Date.now();
        const lista = cargarEquipo();
        lista.push({ id, nombre, rol, avatar, rango: 'helper', color: RANGOS.find(r => r.id === 'helper').color, semilla: false });
        if (!guardar(CLAVE_EQUIPO, lista)) {
          estado.textContent = 'Не хватает места в браузере — выбери аватарку поменьше.';
          return;
        }
        ponerIdYo(id);
        location.reload();
      });
    });
  }

  const adminMiembro = document.getElementById('admin-miembro');
  const adminNombre = document.getElementById('admin-nombre');
  const adminRango = document.getElementById('admin-rango');
  const adminColor = document.getElementById('admin-color');
  const adminRol = document.getElementById('admin-rol');
  const adminAvatar = document.getElementById('admin-avatar');
  const estadoAdmin = document.getElementById('estado-admin');

  function rellenarAdmin() {
    if (!adminMiembro) return;
    const miembro = cargarEquipo().find(m => m.id === adminMiembro.value);
    if (!miembro) return;
    if (adminNombre) adminNombre.value = miembro.nombre || '';
    if (adminRango) adminRango.value = miembro.rango || RANGOS[0].id;
    if (adminColor) adminColor.value = colorDe(miembro);
    if (adminRol) adminRol.value = miembro.rol || '';
  }

  function llenarSelects() {
    if (adminRango) {
      adminRango.textContent = '';
      RANGOS.forEach(rango => {
        const opcion = document.createElement('option');
        opcion.value = rango.id;
        opcion.textContent = rango.nombre;
        adminRango.append(opcion);
      });
    }
    if (adminMiembro) {
      adminMiembro.textContent = '';
      cargarEquipo().forEach((miembro, indice) => {
        const opcion = document.createElement('option');
        opcion.value = miembro.id;
        opcion.textContent = (indice + 1) + '. ' + (miembro.nombre || 'Место без имени');
        adminMiembro.append(opcion);
      });
      rellenarAdmin();
    }
  }

  function actualizarPerfil() {
    const yo = miembroYo();
    const contenido = document.getElementById('perfil-contenido');
    const invitado = document.getElementById('perfil-invitado');
    const admin = document.getElementById('admin');
    const entrar = document.getElementById('creador-entrar');
    if (contenido) contenido.hidden = !yo;
    if (invitado) invitado.hidden = !!yo;
    if (admin) admin.hidden = !esCreador();
    if (entrar) entrar.hidden = esCreador();
    if (yo) {
      const nombre = document.getElementById('perfil-nombre');
      const rango = document.getElementById('perfil-rango');
      const avatar = document.getElementById('perfil-avatar');
      const nombreInput = document.getElementById('perfil-nombre-input');
      const color = document.getElementById('perfil-color');
      if (nombre) nombre.textContent = yo.nombre;
      if (rango) {
        const r = rangoPorId(yo.rango);
        rango.textContent = r ? r.nombre : '';
        rango.style.color = colorDe(yo);
      }
      if (avatar) avatar.src = yo.avatar || AVATAR_DEFECTO;
      if (nombreInput) nombreInput.value = yo.nombre;
      if (color) color.value = colorDe(yo);
      rellenarAdmin();
    }
  }

  const entrarCreador = document.getElementById('creador-entrar');
  if (entrarCreador) entrarCreador.addEventListener('click', () => {
    ponerIdYo('semilla-2');
    location.reload();
  });

  const perfilForm = document.getElementById('perfil-form');
  const estadoPerfil = document.getElementById('estado-perfil');
  const perfilAvatarInput = document.getElementById('perfil-avatar-input');
  const perfilAvatar = document.getElementById('perfil-avatar');
  const opcionesPerfil = document.getElementById('avatar-opciones-perfil');
  let presetPerfil = '';
  montarAvatares(opcionesPerfil, datos => { presetPerfil = datos; if (perfilAvatar) perfilAvatar.src = datos; });
  if (perfilAvatarInput && perfilAvatar) perfilAvatarInput.addEventListener('change', () => {
    presetPerfil = '';
    if (opcionesPerfil) opcionesPerfil.querySelectorAll('.avatar-opcion').forEach(b => b.classList.remove('activo'));
    prepararAvatar(perfilAvatarInput.files[0], (datos, error) => {
      if (error) { if (estadoPerfil) estadoPerfil.textContent = error; perfilAvatarInput.value = ''; return; }
      if (datos) perfilAvatar.src = datos;
    });
  });
  if (perfilForm && estadoPerfil) perfilForm.addEventListener('submit', evento => {
    evento.preventDefault();
    const yo = miembroYo();
    if (!yo) return;
    const tomarAvatar = listo => presetPerfil ? listo(presetPerfil) : prepararAvatar(perfilAvatarInput.files[0], listo);
    tomarAvatar((avatar, error) => {
      if (error) { estadoPerfil.textContent = error; return; }
      const lista = cargarEquipo();
      const miembro = lista.find(m => m.id === yo.id);
      if (!miembro) return;
      miembro.nombre = document.getElementById('perfil-nombre-input').value.trim() || miembro.nombre;
      miembro.color = document.getElementById('perfil-color').value;
      if (avatar) miembro.avatar = avatar;
      if (!guardar(CLAVE_EQUIPO, lista)) { estadoPerfil.textContent = 'Не удалось сохранить.'; return; }
      perfilAvatarInput.value = '';
      actualizarPerfil();
      pintarEquipo();
      llenarSelects();
      estadoPerfil.textContent = 'Профиль сохранён.';
    });
  });

  if (adminRango) adminRango.addEventListener('change', () => {
    const rango = rangoPorId(adminRango.value);
    if (rango) adminColor.value = rango.color;
  });
  if (adminMiembro) adminMiembro.addEventListener('change', rellenarAdmin);
  const opcionesAdmin = document.getElementById('avatar-opciones-admin');
  let presetAdmin = '';
  montarAvatares(opcionesAdmin, datos => { presetAdmin = datos; });
  if (adminAvatar) adminAvatar.addEventListener('change', () => {
    presetAdmin = '';
    if (opcionesAdmin) opcionesAdmin.querySelectorAll('.avatar-opcion').forEach(b => b.classList.remove('activo'));
    if (estadoAdmin) estadoAdmin.textContent = '';
  });
  const adminForm = document.getElementById('admin-form');
  if (adminForm && estadoAdmin) adminForm.addEventListener('submit', evento => {
    evento.preventDefault();
    const miembro = cargarEquipo().find(m => m.id === adminMiembro.value);
    if (!miembro) return;
    const tomarAvatar = listo => presetAdmin ? listo(presetAdmin) : prepararAvatar(adminAvatar.files[0], listo);
    tomarAvatar((avatar, error) => {
      if (error) { estadoAdmin.textContent = error; return; }
      const lista = cargarEquipo();
      const destino = lista.find(m => m.id === miembro.id);
      destino.nombre = adminNombre.value.trim();
      destino.rol = adminRol.value.trim();
      destino.rango = adminRango.value;
      destino.color = adminColor.value;
      if (avatar) destino.avatar = avatar;
      if (!guardar(CLAVE_EQUIPO, lista)) { estadoAdmin.textContent = 'Не удалось сохранить.'; return; }
      estadoAdmin.textContent = 'Назначено: ' + (rangoPorId(destino.rango) || {}).nombre + ' — ' + (destino.nombre || 'участник');
      adminAvatar.value = '';
      actualizarPerfil();
      pintarEquipo();
      llenarSelects();
    });
  });

  pintarJerarquia();
  pintarEquipo();
  llenarSelects();
  actualizarPuntos();
  actualizarRegistro();
  actualizarPerfil();
});
