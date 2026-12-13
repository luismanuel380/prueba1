/* ==========================================================================
   Lógica interactiva - Portal Parroquia Sto. Tomás Apóstol y S. Felipe Neri
   Compatible con apertura directa en local (file://) sin dependencias externas
   ========================================================================== */

(function () {
  let estado = {
    seccionActiva: "inicio",
    categoriaFiltro: "todos",
    textoBusqueda: "",
    paginaActual: 1,
    porPagina: 6,
    mesCalendario: { anio: 2026, mes: 11 } // 11 = Diciembre (0-indexado)
  };

  function el(id) {
    return document.getElementById(id);
  }

  /* ---------------- Navegación entre secciones ---------------- */
  function mostrarSeccion(nombreSeccion, subFiltro) {
    estado.seccionActiva = nombreSeccion;
    document.querySelectorAll(".vista-seccion").forEach((sec) => {
      sec.style.display = sec.dataset.seccion === nombreSeccion ? "block" : "none";
    });
    document.querySelectorAll(".menu-item").forEach((item) => {
      item.classList.toggle("activo", item.dataset.nav === nombreSeccion);
    });

    const menuLista = el("menu-principal-lista");
    if (menuLista) menuLista.classList.remove("abierto");

    if (nombreSeccion === "inicio" && subFiltro) {
      filtrarCategoria(subFiltro);
    }

    const contenedorMain = el("zona-contenido-principal");
    if (contenedorMain) {
      contenedorMain.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  /* ---------------- Renderizado de Avisos ---------------- */
  function obtenerAvisosFiltrados() {
    const q = estado.textoBusqueda.trim().toLowerCase();
    return DATOS_PARROQUIA.avisos.filter((aviso) => {
      const coincideCat =
        estado.categoriaFiltro === "todos" || aviso.categoria === estado.categoriaFiltro;
      const coincideTexto =
        !q ||
        aviso.titulo.toLowerCase().includes(q) ||
        aviso.resumen.toLowerCase().includes(q) ||
        aviso.detalle.toLowerCase().includes(q) ||
        aviso.etiqueta.toLowerCase().includes(q);
      return coincideCat && coincideTexto;
    });
  }

  function renderizarAvisos() {
    const lista = el("lista-avisos-contenedor");
    const infoPag = el("info-paginacion");
    const botonesPag = el("botones-paginacion");
    if (!lista) return;

    const filtrados = obtenerAvisosFiltrados();
    const totalPaginas = Math.max(1, Math.ceil(filtrados.length / estado.porPagina));
    if (estado.paginaActual > totalPaginas) estado.paginaActual = 1;

    const inicio = (estado.paginaActual - 1) * estado.porPagina;
    const visibles = filtrados.slice(inicio, inicio + estado.porPagina);

    if (visibles.length === 0) {
      lista.innerHTML = `
        <div class="caja-destacada">
          <h4>Sin avisos coincidentes</h4>
          <p>No se han encontrado convocatorias con el filtro o término «${escapeHtml(estado.textoBusqueda)}». Puedes pulsar en <strong>Todos</strong> para ver el tablón completo.</p>
        </div>`;
    } else {
      lista.innerHTML = visibles
        .map(
          (a) => `
        <article class="tarjeta-aviso ${a.destacado ? "destacado" : ""}">
          <div class="aviso-meta">
            <span class="aviso-etiqueta">${escapeHtml(a.etiqueta)}</span>
            <span>📅 ${escapeHtml(a.fecha)}</span>
          </div>
          <h3>${escapeHtml(a.titulo)}</h3>
          <p>${escapeHtml(a.resumen)}</p>
          <button type="button" class="btn-leer-mas" onclick="PortalParroquia.abrirAviso(${a.id})">
            Leer comunicado completo →
          </button>
        </article>`
        )
        .join("");
    }

    if (infoPag) {
      infoPag.textContent = `Mostrando ${visibles.length} de ${filtrados.length} avisos parroquiales (Página ${estado.paginaActual} de ${totalPaginas})`;
    }

    if (botonesPag) {
      let htmlBtns = "";
      for (let p = 1; p <= totalPaginas; p++) {
        htmlBtns += `<button type="button" class="btn-pag ${p === estado.paginaActual ? "activo" : ""}" onclick="PortalParroquia.irPagina(${p})">${p}</button>`;
      }
      botonesPag.innerHTML = htmlBtns;
    }
  }

  function filtrarCategoria(cat) {
    estado.categoriaFiltro = cat;
    estado.paginaActual = 1;
    document.querySelectorAll(".chip-filtro").forEach((btn) => {
      btn.classList.toggle("activo", btn.dataset.cat === cat);
    });
    renderizarAvisos();
  }

  function irPagina(num) {
    estado.paginaActual = num;
    renderizarAvisos();
  }

  function buscarEnSitio(texto) {
    estado.textoBusqueda = texto;
    estado.paginaActual = 1;
    mostrarSeccion("inicio");
    renderizarAvisos();
  }

  /* ---------------- Renderizado de Pastoral y Ciclos ---------------- */
  function renderizarPastoral() {
    const grid = el("grid-pastoral-contenedor");
    if (!grid) return;
    grid.innerHTML = DATOS_PARROQUIA.pastoral
      .map(
        (p) => `
      <div class="card-bloque" id="pastoral-${p.id}">
        <div style="font-size:11.5px;font-weight:700;color:#b88732;text-transform:uppercase;margin-bottom:4px;">${escapeHtml(p.bloque)}</div>
        <h3>${escapeHtml(p.titulo)}</h3>
        <p style="margin:0;font-size:13.5px;color:#333;">${escapeHtml(p.descripcion)}</p>
      </div>`
      )
      .join("");
  }

  function renderizarCiclos() {
    const tbody = el("tabla-ciclos-body");
    if (!tbody) return;
    tbody.innerHTML = DATOS_PARROQUIA.ciclosLiturgicos
      .map(
        (c) => `
      <tr>
        <td><strong>${escapeHtml(c.ciclo)}</strong></td>
        <td>${escapeHtml(c.tiempos)}</td>
      </tr>`
      )
      .join("");
  }

  /* ---------------- Calendario Mensual Interactivo ---------------- */
  function renderizarCalendario() {
    const cont = el("calendario-widget-contenedor");
    if (!cont) return;

    const nombresMeses = [
      "Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio",
      "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"
    ];

    const anio = estado.mesCalendario.anio;
    const mes = estado.mesCalendario.mes;
    const primerDia = new Date(anio, mes, 1).getDay(); // 0=Dom..6=Sab
    const offsetLunes = primerDia === 0 ? 6 : primerDia - 1;
    const diasEnMes = new Date(anio, mes + 1, 0).getDate();

    let filas = "<tr>";
    for (let i = 0; i < offsetLunes; i++) {
      filas += "<td></td>";
    }

    let col = offsetLunes;
    for (let dia = 1; dia <= diasEnMes; dia++) {
      const clave = `${anio}-${String(mes + 1).padStart(2, "0")}-${String(dia).padStart(2, "0")}`;
      const evento = DATOS_PARROQUIA.eventosCalendario[clave];
      if (evento) {
        filas += `<td class="tiene-evento" title="${escapeHtml(evento)}" onclick="PortalParroquia.mostrarEventoDia('${clave}')">${dia}</td>`;
      } else {
        filas += `<td>${dia}</td>`;
      }
      col++;
      if (col === 7 && dia < diasEnMes) {
        filas += "</tr><tr>";
        col = 0;
      }
    }
    while (col > 0 && col < 7) {
      filas += "<td></td>";
      col++;
    }
    filas += "</tr>";

    cont.innerHTML = `
      <div class="cal-cabecera">
        <button type="button" onclick="PortalParroquia.cambiarMes(-1)" aria-label="Mes anterior">«</button>
        <span>${nombresMeses[mes]} ${anio}</span>
        <button type="button" onclick="PortalParroquia.cambiarMes(1)" aria-label="Mes siguiente">»</button>
      </div>
      <table class="tabla-calendario">
        <thead>
          <tr><th>L</th><th>M</th><th>X</th><th>J</th><th>V</th><th>S</th><th>D</th></tr>
        </thead>
        <tbody>${filas}</tbody>
      </table>
      <div class="cal-nota" id="cal-detalle-dia">
        Pulsa en los días resaltados (7, 13, 14, 20 dic) para ver la convocatoria parroquial.
      </div>`;
  }

  function cambiarMes(delta) {
    let m = estado.mesCalendario.mes + delta;
    let a = estado.mesCalendario.anio;
    if (m < 0) {
      m = 11;
      a--;
    } else if (m > 11) {
      m = 0;
      a++;
    }
    estado.mesCalendario = { anio: a, mes: m };
    renderizarCalendario();
  }

  function mostrarEventoDia(clave) {
    const nota = el("cal-detalle-dia");
    const texto = DATOS_PARROQUIA.eventosCalendario[clave];
    if (nota && texto) {
      nota.innerHTML = `<strong style="color:#6e1d24;">${escapeHtml(texto)}</strong>`;
    }
  }

  /* ---------------- Archivos mensuales, Traductor y Suscripción ---------------- */
  function inicializarWidgets() {
    const selArchivo = el("selector-archivo-mensual");
    if (selArchivo) {
      DATOS_PARROQUIA.archivosMensuales.forEach((mes) => {
        const opt = document.createElement("option");
        opt.value = mes;
        opt.textContent = mes;
        selArchivo.appendChild(opt);
      });
      selArchivo.addEventListener("change", function () {
        if (!this.value) return;
        const msg = el("estado-archivo");
        if (msg) {
          msg.textContent = `Mostrando archivo histórico seleccionado: ${this.value}.`;
        }
        mostrarSeccion("inicio");
      });
    }

    const selIdioma = el("selector-idioma");
    if (selIdioma) {
      selIdioma.addEventListener("change", function () {
        const t = DATOS_PARROQUIA.traducciones[this.value] || DATOS_PARROQUIA.traducciones.es;
        const sub = el("texto-subtitulo-parroquia");
        const titAvisos = el("titulo-avisos-portada");
        const inpBuscar = el("input-busqueda-lateral");
        if (sub) sub.textContent = t.subtitulo;
        if (titAvisos) titAvisos.textContent = t.avisosTitulo;
        if (inpBuscar) inpBuscar.placeholder = t.buscarPlaceholder;
      });
    }

    const formSusc = el("form-suscripcion");
    if (formSusc) {
      formSusc.addEventListener("submit", function (e) {
        e.preventDefault();
        const correo = el("input-correo-suscripcion").value.trim();
        const out = el("estado-suscripcion");
        if (correo && out) {
          out.textContent = `Suscripción registrada para ${correo}. Recibirás las novedades de la parroquia.`;
          this.reset();
        }
      });
    }

    const formTramites = el("form-tramites-parroquia");
    if (formTramites) {
      formTramites.addEventListener("submit", function (e) {
        e.preventDefault();
        const nombre = el("tramite-nombre").value.trim();
        const tipo = el("tramite-tipo").value;
        const detalle = el("tramite-detalle").value.trim();
        const res = el("resultado-tramite");
        if (res) {
          res.style.display = "block";
          res.innerHTML = `
            <h4>Solicitud preparada para Despacho Parroquial</h4>
            <p><strong>Solicitante:</strong> ${escapeHtml(nombre)}<br>
            <strong>Trámite:</strong> ${escapeHtml(tipo)}<br>
            <strong>Observaciones:</strong> ${escapeHtml(detalle || "Sin observaciones adicionales")}</p>
            <p style="margin-bottom:0;">Puedes remitir estos datos directamente a <strong>despacho@tomasapostol.es</strong> o llamar al <strong>+34 963 918 755</strong> en horario de oficina parroquial (L–V de 11:00 a 12:30 h; L y M de 19:00 a 20:30 h).</p>`;
        }
      });
    }
  }

  /* ---------------- Modal detalle ---------------- */
  function abrirAviso(id) {
    const aviso = DATOS_PARROQUIA.avisos.find((x) => x.id === id);
    if (!aviso) return;
    const modal = el("modal-parroquia");
    const cuerpo = el("modal-cuerpo");
    if (modal && cuerpo) {
      cuerpo.innerHTML = `
        <span class="aviso-etiqueta">${escapeHtml(aviso.etiqueta)}</span>
        <p style="font-size:12.5px;color:#5a554e;margin:6px 0;">📅 ${escapeHtml(aviso.fecha)} · Parroquia de Sto. Tomás Apóstol y S. Felipe Neri (Valencia)</p>
        <h2 style="font-family:Georgia,serif;color:#4a1116;margin:6px 0 12px;">${escapeHtml(aviso.titulo)}</h2>
        <p style="font-size:15px;line-height:1.65;">${escapeHtml(aviso.detalle)}</p>
        <hr style="border:none;border-top:1px solid #dfd6c7;margin:16px 0;">
        <p style="font-size:13px;color:#5a554e;margin:0;">Más información en despacho parroquial (Plaza de San Vicente Ferrer, s/n · Tel. +34 963 918 755 · despacho@tomasapostol.es).</p>`;
      modal.classList.add("abierto");
    }
  }

  function cerrarModal() {
    const modal = el("modal-parroquia");
    if (modal) modal.classList.remove("abierto");
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  document.addEventListener("DOMContentLoaded", function () {
    renderizarAvisos();
    renderizarPastoral();
    renderizarCiclos();
    renderizarCalendario();
    inicializarWidgets();

    const btnMovil = el("btn-toggle-menu-movil");
    if (btnMovil) {
      btnMovil.addEventListener("click", function () {
        el("menu-principal-lista").classList.toggle("abierto");
      });
    }

    const formBusq = el("form-busqueda-lateral");
    if (formBusq) {
      formBusq.addEventListener("submit", function (e) {
        e.preventDefault();
        buscarEnSitio(el("input-busqueda-lateral").value);
      });
    }
  });

  window.PortalParroquia = {
    mostrarSeccion,
    filtrarCategoria,
    irPagina,
    buscarEnSitio,
    abrirAviso,
    cerrarModal,
    cambiarMes,
    mostrarEventoDia
  };
})();
