// ===== MÓDULO DE REGISTRO =====
const RegistroModule = {
  init() {
    const form = document.getElementById('form-registro');
    if (form) form.addEventListener('submit', e => this.manejarSubmit(e));
  },
  manejarSubmit(e) {
    e.preventDefault();
    const p = {
      region: document.getElementById('region').value,
      municipio: document.getElementById('municipio').value,
      rolMesa: document.getElementById('rol-mesa').value,
      nombres: document.getElementById('nombres').value.trim(),
      tipoDoc: document.getElementById('tipo-doc').value,
      numeroDoc: document.getElementById('numero-doc').value.trim(),
      cargo: document.getElementById('cargo').value.trim(),
      institucion: document.getElementById('institucion').value.trim(),
      dependencia: document.getElementById('dependencia').value.trim(),
      telefono: document.getElementById('telefono').value.trim(),
      correo: document.getElementById('correo').value.trim(),
      observaciones: document.getElementById('observaciones').value.trim()
    };
    StorageModule.agregarParticipante(p);
    this.mostrarMensaje('✅ Participante registrado exitosamente. Ya puede seleccionarlo en las demás secciones.', 'success');
    e.target.reset();
    const mun = document.getElementById('municipio');
    mun.disabled = true;
    mun.innerHTML = '<option value="">Primero seleccione región...</option>';
    actualizarTodosLosSelectoresParticipantes();
    if (typeof ConsultaModule !== 'undefined') ConsultaModule.actualizarParticipantes();
    if (typeof ConsultaModule !== 'undefined') ConsultaModule.actualizarPromocion();
    if (typeof ConsultaModule !== 'undefined') ConsultaModule.actualizarSintesis();
    if (typeof ConsultaModule !== 'undefined') ConsultaModule.actualizarLondres();
    if (typeof EstadisticasModule !== 'undefined') EstadisticasModule.actualizar();
  },
  mostrarMensaje(t, tipo) {
    const s = document.getElementById('status-registro');
    if (!s) return;
    s.textContent = t;
    s.className = `status-message ${tipo}`;
    s.style.display = 'block';
    setTimeout(() => s.style.display = 'none', 4000);
  }
};

// ===== MÓDULO DE REGIONES =====
const RegionesModule = {
  init() {
    const selects = ['region', 'filtro-region', 'selector-region', 'hanlon-selector-region', 'dss-selector-region', 'ruta-selector-region', 'promocion-selector-region', 'sintesis-selector-region', 'londres-selector-region', 'filtro-londres-region'];
    selects.forEach(id => {
      const sel = document.getElementById(id);
      if (sel) Object.keys(DATOS_REGIONES).forEach(r => { sel.innerHTML += `<option value="${r}">${r}</option>`; });
    });
    const reg = document.getElementById('region');
    if (reg) reg.addEventListener('change', e => this.cargarMunicipios(e.target.value, 'municipio'));
    const modulos = ['selector', 'hanlon-selector', 'dss-selector', 'ruta-selector', 'promocion-selector', 'sintesis-selector', 'londres-selector'];
    modulos.forEach(prefijo => {
      const selR = document.getElementById(`${prefijo}-region`);
      const selM = document.getElementById(`${prefijo}-municipio`);
      const selP = document.getElementById(`${prefijo}-participante`);
      if (selR) selR.addEventListener('change', () => {
        this.cargarMunicipios(selR.value, `${prefijo}-municipio`, true);
        if (selP) cargarParticipantesEnSelector(selR.value, selM ? selM.value : 'todos', selP);
      });
      if (selM) selM.addEventListener('change', () => {
        if (selP) cargarParticipantesEnSelector(selR ? selR.value : 'todas', selM.value, selP);
      });
    });
    const fr = document.getElementById('filtro-region');
    if (fr) fr.addEventListener('change', e => this.cargarMunicipios(e.target.value, 'filtro-municipio', true));
    const flr = document.getElementById('filtro-londres-region');
    if (flr) flr.addEventListener('change', e => this.cargarMunicipios(e.target.value, 'filtro-londres-municipio', true));
  },
  cargarMunicipios(region, selectId, esFiltro = false) {
    const sel = document.getElementById(selectId);
    if (!sel) return;
    sel.innerHTML = '';
    if (!region || region === 'todas') {
      sel.innerHTML = esFiltro ? '<option value="todos">Todos los municipios</option>' : '<option value="">Primero seleccione región...</option>';
      if (!esFiltro) sel.disabled = true;
      return;
    }
    sel.disabled = false;
    sel.innerHTML = esFiltro ? '<option value="todos">Todos</option>' : '<option value="">Seleccionar municipio...</option>';
    DATOS_REGIONES[region].forEach(m => { sel.innerHTML += `<option value="${m}">${m}</option>`; });
  }
};

// ===== CONTROL DE TABS =====
document.querySelectorAll('.tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
    document.querySelectorAll('.module').forEach(m => m.classList.remove('active'));
    tab.classList.add('active');
    const mod = document.getElementById(`modulo-${tab.dataset.tab}`);
    if (mod) mod.classList.add('active');
  });
});

// ===== CONTROL DE SUB-TABS =====
document.querySelectorAll('.sub-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    const parent = tab.closest('.module');
    if (!parent) return;
    parent.querySelectorAll('.sub-tab').forEach(t => t.classList.remove('active'));
    parent.querySelectorAll('.sub-module').forEach(m => m.classList.remove('active'));
    tab.classList.add('active');
    const sub = document.getElementById(`sub-modulo-${tab.dataset.subtab}`);
    if (sub) sub.classList.add('active');
  });
});

// ===== INICIALIZACIÓN =====
document.addEventListener('DOMContentLoaded', () => {
  RegionesModule.init();
  RegistroModule.init();
  actualizarTodosLosSelectoresParticipantes();
  if (typeof MorbilidadModule !== 'undefined') {
    MorbilidadModule.init();
  }
});