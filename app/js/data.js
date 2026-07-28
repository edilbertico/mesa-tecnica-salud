// ===== DATOS MASTROS =====
const DATOS_REGIONES = {
  "Bajo Magdalena": ["Caparrapí", "Chaguaní", "Guaduas", "Puerto Salgar"],
  "Centro": ["Anapoima", "Anolaima", "Cachipay", "El Colegio", "La Mesa", "Quipile", "San Antonio del Tequendama", "Tena"],
  "Centro Oriente Almeidas": ["Chocontá", "Machetá", "Manta", "Suesca", "Tibirita", "Villapinzón"],
  "Centro Oriente Guavio": ["Gachalá", "Gachetá", "Gama", "Guasca", "Guatavita", "Junín", "La Calera", "Sopó", "Tocancipá", "Ubalá A"],
  "Medina": ["Medina", "Paratebueno", "Ubalá B"],
  "Noroccidente": ["La Peña", "La Vega", "Nimaima", "Nocaima", "Quebradanegra", "San Francisco", "Sasaima", "Útica", "Vergara", "Villeta"],
  "Nororiente": ["Carmen de Carupa", "Cucunubá", "Fúquene", "Guachetá", "Lenguazaque", "Simijaca", "Susa", "Sutatausa", "Tausa", "Villa de San Diego de Ubaté"],
  "Norte": ["El Peñón", "La Palma", "Pacho", "Paime", "Supatá", "Topaipí", "Villagómez", "Yacopí"],
  "Sabana Centro": ["Cajicá", "Chía", "Cogua", "Cota", "Gachancipá", "Nemocón", "San Cayetano", "Sesquilé", "Tabio", "Tenjo", "Zipaquirá"],
  "Sabana Centro Occidente": ["Albán", "Beltrán", "Bituima", "Bojacá", "El Rosal", "Facatativá", "Funza", "Guayabal de Síquima", "Madrid", "Mosquera", "Pulí", "San Juan de Rioseco", "Subachoque", "Vianí", "Zipacón"],
  "Soacha": ["Soacha", "Sibaté"],
  "Sur": ["Arbeláez", "Cabrera", "Fusagasugá", "Pandi", "Pasca", "San Bernardo", "Silvania", "Tibacuy", "Venecia"],
  "Suroccidente": ["Agua de Dios", "Girardot", "Guataquí", "Jerusalén", "Nariño", "Nilo", "Ricaurte", "Tocaima"],
  "Suroriente": ["Cáqueza", "Chipaque", "Choachí", "Fómeque", "Fosca", "Guayabetal", "Gutiérrez", "Quetame", "Ubaque", "Une"]
};

const DATOS_RUTA = {
  "Planificación familiar y anticoncepción": ["Valorar intención reproductiva", "Informar opciones y signos de alarma", "Garantizar acceso efectivo al método", "Registrar consentimiento y seguimiento"],
  "Atención preconcepcional": ["Valorar antecedentes y comorbilidades", "Solicitar/parar exámenes según riesgo", "Orientar suplementación y hábitos saludables", "Definir remisión si aplica"],
  "Captación temprana de la gestante": ["Confirmar embarazo", "Ingresar antes de semana 12", "Registrar gestante en programa", "Verificar aseguramiento y contacto"],
  "Control prenatal": ["Realizar controles según edad gestacional", "Valorar madre y feto", "Actualizar riesgo y plan de manejo", "Educar y registrar hallazgos"],
  "Clasificación y seguimiento del riesgo obstétrico": ["Aplicar clasificación de riesgo", "Documentar riesgo y plan", "Activar ruta de referencia", "Hacer seguimiento a citas y resultados"],
  "Educación en signos de alarma": ["Explicar signos de alarma maternos y neonatales", "Entregar orientación escrita o verbal", "Verificar comprensión familiar", "Definir punto de atención"],
  "Salud mental y tamizaje de violencias": ["Aplicar tamizaje psicosocial", "Indagar violencia basada en género", "Registrar hallazgos con confidencialidad", "Remitir a apoyo psicosocial/protección"],
  "Vacunación y suplementación": ["Verificar esquema de vacunación", "Aplicitar vacunas indicadas", "Entregar micronutrientes según lineamiento", "Registrar adherencia y eventos"],
  "Ayudas diagnósticas, ecografías y laboratorios": ["Solicitar exámenes según trimestre", "Gestionar ecografías indicadas", "Revisar resultados oportunamente", "Actuar ante alteraciones"],
  "Remisión y referencia oportuna": ["Identificar criterio de remisión", "Gestionar traslado/cita", "Documentar referencia", "Confirmar atención y retorno de información"],
  "Atención de urgencias obstétricas": ["Valoración integral primera infancia", "Crecimiento y desarrollo", "Vacunación", "Salud bucal"],
  "Atención del parto": ["Valoración integral infancia", "Salud visual y auditiva", "Salud bucal", "Nutrición"],
  "Atención del recién nacido": ["Valoración integral adolescencia", "Salud sexual y reproductiva", "Salud mental", "Prevención de violencias"],
  "Lactancia materna": ["Valoración integral juventud", "Planificación familiar", "Salud mental", "Prevención de consumo SPA"],
  "Seguimiento posparto y control del puerperio": ["Valoración integral adultez", "Riesgo cardiovascular y metabólico", "Tamizaje de cáncer", "Salud bucal"],
  "Consejería en anticoncepción posparto": ["Valoración integral vejez", "Funcionalidad y dependencia", "Riesgo de caídas", "Salud mental y cognición"],
  "Continuidad del cuidado": ["Anamnesis y examen físico", "Clasificación de riesgo", "Plan integral de cuidado"]
};

const DATOS_PROMOCION = {
  "Primera infancia": {
    "Valoración integral primera infancia": ["Evaluar riesgos físicos, emocionales y sociales", "Brindar consejería en SSR", "Tamizar salud mental y consumo SPA", "Canalizar ante violencia o riesgo"],
    "Crecimiento y desarrollo": ["Valorar crecimiento, desarrollo y entorno familiar", "Verificar esquema PAI", "Tamizar alteraciones nutricionales y del desarrollo", "Educar a cuidadores"],
    "Vacunación": ["Valorar crecimiento, desarrollo y entorno familiar", "Verificar esquema PAI", "Tamizar alteraciones nutricionales y del desarrollo", "Educar a cuidadores"],
    "Salud bucal": ["Evaluar desarrollo y aprendizaje", "Tamizar alteraciones visuales/auditivas", "Aplicar acciones preventivas en salud bucal", "Educar en hábitos saludables"]
  },
  "Infancia": {
    "Valoración integral infancia": ["Evaluar desarrollo y aprendizaje", "Tamizar alteraciones visuales/auditivas", "Aplicar acciones preventivas en salud bucal", "Educar en hábitos saludables"],
    "Salud visual y auditiva": ["Evaluar desarrollo y aprendizaje", "Tamizar alteraciones visuales/auditivas", "Aplicar acciones preventivas en salud bucal", "Educar en hábitos saludables"],
    "Salud bucal": ["Evaluar desarrollo y aprendizaje", "Tamizar alteraciones visuales/auditivas", "Aplicar acciones preventivas en salud bucal", "Educar en hábitos saludables"],
    "Nutrición": ["Evaluar riesgos físicos, emocionales y sociales", "Brindar consejería en SSR", "Tamizar salud mental y consumo SPA", "Canalizar ante violencia o riesgo"]
  },
  "Adolescencia": {
    "Valoración integral adolescencia": ["Evaluar riesgos físicos, emocionales y sociales", "Brindar consejería en SSR", "Tamizar salud mental y consumo SPA", "Canalizar ante violencia o riesgo"],
    "Salud sexual y reproductiva": ["Evaluar riesgos físicos, emocionales y sociales", "Brindar consejería en SSR", "Tamizar salud mental y consumo SPA", "Canalizar ante violencia o riesgo"],
    "Salud mental": ["Evaluar riesgos físicos, emocionales y sociales", "Brindar consejería en SSR", "Tamizar salud mental y consumo SPA", "Canalizar ante violencia o riesgo"],
    "Prevención de violencias": ["Evaluar riesgos físicos, emocionales y sociales", "Brindar consejería en SSR", "Tamizar salud mental y consumo SPA", "Canalizar ante violencia o riesgo"]
  },
  "Juventud": {
    "Valoración integral juventud": ["Identificar riesgos y factores protectores", "Ofertar anticoncepción y consejería", "Tamizar depresión, ansiedad y consumo", "Promover actividad física y alimentación saludable"],
    "Planificación familiar": ["Identificar riesgos y factores protectores", "Ofertar anticoncepción y consejería", "Tamizar depresión, ansiedad y consumo", "Promover actividad física y alimentación saludable"],
    "Salud mental": ["Identificar riesgos y factores protectores", "Ofertar anticoncepción y consejería", "Tamizar depresión, ansiedad y consumo", "Promover actividad física y alimentación saludable"],
    "Prevención de consumo SPA": ["Identificar riesgos y factores protectores", "Ofertar anticoncepción y consejería", "Tamizar depresión, ansiedad y consumo", "Promover actividad física y alimentación saludable"]
  },
  "Adultez": {
    "Valoración integral adultez": ["Medir presión, IMC y riesgo metabólico", "Solicitar/valorar pruebas según riesgo", "Realizar tamizajes de cáncer según edad y sexo", "Educar en autocuidado"],
    "Riesgo cardiovascular y metabólico": ["Medir presión, IMC y riesgo metabólico", "Solicitar/valorar pruebas según riesgo", "Realizar tamizajes de cáncer según edad y sexo", "Educar en autocuidado"],
    "Tamizaje de cáncer": ["Medir presión, IMC y riesgo metabólico", "Solicitar/valorar pruebas según riesgo", "Realizar tamizajes de cáncer según edad y sexo", "Educar en autocuidado"],
    "Salud bucal": ["Medir presión, IMC y riesgo metabólico", "Solicitar/valorar pruebas según riesgo", "Realizar tamizajes de cáncer según edad y sexo", "Educar en autocuidado"]
  },
  "Vejez": {
    "Valoración integral vejez": ["Valorar capacidad funcional y fragilidad", "Tamizar riesgo de caídas", "Evaluar cognición y estado emocional", "Articular redes de apoyo y cuidado"],
    "Funcionalidad y dependencia": ["Valorar capacidad funcional y fragilidad", "Tamizar riesgo de caídas", "Evaluar cognición y estado emocional", "Articular redes de apoyo y cuidado"],
    "Riesgo de caídas": ["Valorar capacidad funcional y fragilidad", "Tamizar riesgo de caídas", "Evaluar cognición y estado emocional", "Articular redes de apoyo y cuidado"],
    "Salud mental y cognición": ["Valorar capacidad funcional y fragilidad", "Tamizar riesgo de caídas", "Evaluar cognición y estado emocional", "Articular redes de apoyo y cuidado"]
  },
  "Valoración integral en salud": {
    "Anamnesis y examen físico": ["Recolectar antecedentes y condiciones de vida", "Clasificar riesgo individual y familiar", "Definir plan de cuidado y seguimiento", "Registrar resultados"],
    "Clasificación de riesgo": ["Recolectar antecedentes y condiciones de vida", "Clasificar riesgo individual y familiar", "Definir plan de cuidado y seguimiento", "Registrar resultados"],
    "Plan integral de cuidado": ["Recolectar antecedentes y condiciones de vida", "Clasificar riesgo individual y familiar", "Definir plan de cuidado y seguimiento", "Registrar resultados"]
  },
  "Detección temprana": {
    "Tamizajes por curso de vida": ["Recolectar antecedentes y condiciones de vida", "Clasificar riesgo individual y familiar", "Definir plan de cuidado y seguimiento", "Registrar resultados"],
    "Detección de alteraciones": ["Recolectar antecedentes y condiciones de vida", "Clasificar riesgo individual y familiar", "Definir plan de cuidado y seguimiento", "Registrar resultados"],
    "Canalización diagnóstica": ["Recolectar antecedentes y condiciones de vida", "Clasificar riesgo individual y familiar", "Definir plan de cuidado y seguimiento", "Registrar resultados"]
  },
  "Protección específica": {
    "Vacunación": ["Aplicar tamizajes según edad/sexo/riesgo", "Registrar resultado y oportunidad", "Canalizar hallazgos positivos", "Confirmar acceso a diagnóstico"],
    "Salud bucal preventiva": ["Aplicar tamizajes según edad/sexo/riesgo", "Registrar resultado y oportunidad", "Canalizar hallazgos positivos", "Confirmar acceso a diagnóstico"],
    "Quimioprofilaxis o suplementación": ["Aplicar tamizajes según edad/sexo/riesgo", "Registrar resultado y oportunidad", "Canalizar hallazgos positivos", "Confirmar acceso a diagnóstico"]
  },
  "Educación para la salud": {
    "Educación individual": ["Educar en hábitos saludables", "Fortalecer autocuidado y adherencia", "Orientar signos de alarma", "Promover derechos y participación"],
    "Educación familiar": ["Educar en hábitos saludables", "Fortalecer autocuidado y adherencia", "Orientar signos de alarma", "Promover derechos y participación"],
    "Educación grupal o comunitaria": ["Educar en hábitos saludables", "Fortalecer autocuidado y adherencia", "Orientar signos de alarma", "Promover derechos y participación"]
  },
  "Gestión del riesgo individual": {
    "Identificación de riesgo individual": ["Identificar riesgo priorizado", "Definir intervención o remisión", "Monitorear adherencia y resultados", "Escalar si persiste brecha"],
    "Intervención de riesgo": ["Identificar riesgo priorizado", "Definir intervención o remisión", "Monitorear adherencia y resultados", "Escalar si persiste brecha"],
    "Seguimiento del riesgo": ["Identificar riesgo priorizado", "Definir intervención o remisión", "Monitorear adherencia y resultados", "Escalar si persiste brecha"]
  },
  "Canalización y seguimiento": {
    "Canalización a servicios": ["Orientar ruta de atención requerida", "Gestionar cita o remisión", "Verificar atención efectiva", "Cerrar brechas de continuidad"],
    "Referencia y contrarreferencia": ["Orientar ruta de atención requerida", "Gestionar cita o remisión", "Verificar atención efectiva", "Cerrar brechas de continuidad"],
    "Seguimiento de continuidad": ["Orientar ruta de atención requerida", "Gestionar cita o remisión", "Verificar atención efectiva", "Cerrar brechas de continuidad"]
  }
};

const MOMENTOS_PROCESO = ["Ingreso / admisión", "Triage / clasificación", "Valoración inicial", "Diagnóstico", "Formulación / prescripción", "Dispensación / preparación", "Procedimiento / intervención", "Seguimiento clínico", "Referencia / contrarreferencia", "Egreso / alta", "Continuidad del cuidado"];
const BARRERAS_EXISTENTES = ["Guía o protocolo clínico", "Lista de chequeo", "Doble verificación", "Identificación del paciente", "Alerta del sistema de información", "Supervisión clínica", "Capacitación previa", "Comunicación estructurada", "Consentimiento informado", "Mantenimiento / calibración", "Disponibilidad de insumos", "Otra barrera"];
const FUENTES_INFO_HECHOS = ["Historia clínica", "RIPS", "Reporte de evento adverso", "Entrevista al paciente/familia", "Entrevista al personal", "Observación directa", "Auditoría clínica", "Comité de seguridad del paciente", "Reporte estadístico", "Base de datos institucional", "Otra fuente oficial"];
const CATEGORIAS_FACTORES = ["Factores relacionados con el paciente", "Factores relacionados con la tarea o actividad", "Factores relacionados con el individuo", "Factores relacionados con el equipo de trabajo", "Factores relacionados con el ambiente laboral", "Factores relacionados con la organización", "Factores relacionados con el contexto institucional", "Factores externos del sistema"];
const TIPOS_INTERVENCION = ["Proceso", "Capacitación", "Recurso", "Comunicación", "Tecnología", "Seguimiento", "Otra"];
const PRIORIDADES_INTERVENCION = ["Alta", "Media", "Baja"];

// ===== MÓDULO DE ALMACENAMIENTO =====
const StorageModule = {
  KEY_PARTICIPANTES: 'mesa_tecnica_participantes',
  KEY_MORBILIDAD: 'mesa_tecnica_morbilidad',
  KEY_HANLON: 'mesa_tecnica_hanlon',
  KEY_DSS: 'mesa_tecnica_dss',
  KEY_RUTA: 'mesa_tecnica_ruta',
  KEY_PROMOCION: 'mesa_tecnica_promocion',
  KEY_SINTESIS: 'mesa_tecnica_sintesis',
  KEY_LONDRES: 'mesa_tecnica_londres',
  obtenerParticipantes() { const d = localStorage.getItem(this.KEY_PARTICIPANTES); return d ? JSON.parse(d) : []; },
  guardarParticipantes(d) { localStorage.setItem(this.KEY_PARTICIPANTES, JSON.stringify(d)); },
  agregarParticipante(p) { const d = this.obtenerParticipantes(); p.id = Date.now(); p.fechaRegistro = new Date().toISOString(); d.push(p); this.guardarParticipantes(d); return p; },
  eliminarParticipante(id) {
    this.guardarParticipantes(this.obtenerParticipantes().filter(i => i.id !== id));
    this.guardarMorbilidades(this.obtenerMorbilidades().filter(m => m.participanteId !== id));
    this.guardarHanlon(this.obtenerHanlon().filter(h => h.participanteId !== id));
    this.guardarDSS(this.obtenerDSS().filter(d => d.participanteId !== id));
    this.guardarRuta(this.obtenerRuta().filter(r => r.participanteId !== id));
    this.guardarPromocion(this.obtenerPromocion().filter(p => p.participanteId !== id));
    this.guardarSintesis(this.obtenerSintesis().filter(s => s.participanteId !== id));
    this.guardarLondres(this.obtenerLondres().filter(l => l.participanteId !== id));
  },
  obtenerParticipante(id) { return this.obtenerParticipantes().find(i => i.id === id); },
  obtenerMorbilidades() { const d = localStorage.getItem(this.KEY_MORBILIDAD); return d ? JSON.parse(d) : []; },
  guardarMorbilidades(d) { localStorage.setItem(this.KEY_MORBILIDAD, JSON.stringify(d)); },
  agregarMorbilidad(m) { const d = this.obtenerMorbilidades(); m.id = Date.now(); m.fechaRegistro = new Date().toISOString(); d.push(m); this.guardarMorbilidades(d); return m; },
  eliminarMorbilidad(id) { this.guardarMorbilidades(this.obtenerMorbilidades().filter(i => i.id !== id)); this.guardarHanlon(this.obtenerHanlon().filter(h => h.morbilidadId !== id)); },
  obtenerMorbilidad(id) { return this.obtenerMorbilidades().find(i => i.id === id); },
  obtenerMorbilidadesPorParticipante(pid) { return this.obtenerMorbilidades().filter(m => m.participanteId === pid); },
  obtenerHanlon() { const d = localStorage.getItem(this.KEY_HANLON); return d ? JSON.parse(d) : []; },
  guardarHanlon(d) { localStorage.setItem(this.KEY_HANLON, JSON.stringify(d)); },
  agregarHanlon(h) { const d = this.obtenerHanlon(); h.id = Date.now(); h.fechaRegistro = new Date().toISOString(); d.push(h); this.guardarHanlon(d); return h; },
  eliminarHanlon(id) {
    this.guardarHanlon(this.obtenerHanlon().filter(i => i.id !== id));
    this.guardarDSS(this.obtenerDSS().filter(d => d.hanlonId !== id));
    this.guardarRuta(this.obtenerRuta().filter(r => r.hanlonId !== id));
    this.guardarPromocion(this.obtenerPromocion().filter(p => p.hanlonId !== id));
    this.guardarSintesis(this.obtenerSintesis().filter(s => s.hanlonId !== id));
    this.guardarLondres(this.obtenerLondres().filter(l => l.hanlonId !== id));
  },
  obtenerHanlonPorParticipante(pid) { return this.obtenerHanlon().filter(h => h.participanteId === pid); },
  obtenerDSS() { const d = localStorage.getItem(this.KEY_DSS); return d ? JSON.parse(d) : []; },
  guardarDSS(d) { localStorage.setItem(this.KEY_DSS, JSON.stringify(d)); },
  agregarDSS(dss) { const d = this.obtenerDSS(); dss.id = Date.now(); dss.fechaRegistro = new Date().toISOString(); d.push(dss); this.guardarDSS(d); return dss; },
  eliminarDSS(id) { this.guardarDSS(this.obtenerDSS().filter(i => i.id !== id)); },
  obtenerDSSPorHanlon(hid) { return this.obtenerDSS().filter(d => d.hanlonId === hid); },
  obtenerDSSPorParticipante(pid) { return this.obtenerDSS().filter(d => d.participanteId === pid); },
  obtenerRuta() { const d = localStorage.getItem(this.KEY_RUTA); return d ? JSON.parse(d) : []; },
  guardarRuta(d) { localStorage.setItem(this.KEY_RUTA, JSON.stringify(d)); },
  agregarRuta(r) { const d = this.obtenerRuta(); r.id = Date.now(); r.fechaRegistro = new Date().toISOString(); d.push(r); this.guardarRuta(d); return r; },
  eliminarRuta(id) { this.guardarRuta(this.obtenerRuta().filter(i => i.id !== id)); },
  obtenerRutaPorHanlon(hid) { return this.obtenerRuta().filter(r => r.hanlonId === hid); },
  obtenerRutaPorParticipante(pid) { return this.obtenerRuta().filter(r => r.participanteId === pid); },
  obtenerPromocion() { const d = localStorage.getItem(this.KEY_PROMOCION); return d ? JSON.parse(d) : []; },
  guardarPromocion(d) { localStorage.setItem(this.KEY_PROMOCION, JSON.stringify(d)); },
  agregarPromocion(p) { const d = this.obtenerPromocion(); p.id = Date.now(); p.fechaRegistro = new Date().toISOString(); d.push(p); this.guardarPromocion(d); return p; },
  eliminarPromocion(id) { this.guardarPromocion(this.obtenerPromocion().filter(i => i.id !== id)); },
  obtenerPromocionPorHanlon(hid) { return this.obtenerPromocion().filter(p => p.hanlonId === hid); },
  obtenerPromocionPorParticipante(pid) { return this.obtenerPromocion().filter(p => p.participanteId === pid); },
  obtenerSintesis() { const d = localStorage.getItem(this.KEY_SINTESIS); return d ? JSON.parse(d) : []; },
  guardarSintesis(d) { localStorage.setItem(this.KEY_SINTESIS, JSON.stringify(d)); },
  agregarSintesis(s) { const d = this.obtenerSintesis(); s.id = Date.now(); s.fechaRegistro = new Date().toISOString(); d.push(s); this.guardarSintesis(d); return s; },
  eliminarSintesis(id) { this.guardarSintesis(this.obtenerSintesis().filter(i => i.id !== id)); },
  obtenerSintesisPorHanlon(hid) { return this.obtenerSintesis().filter(s => s.hanlonId === hid); },
  obtenerSintesisPorParticipante(pid) { return this.obtenerSintesis().filter(s => s.participanteId === pid); },
  obtenerLondres() { const d = localStorage.getItem(this.KEY_LONDRES); return d ? JSON.parse(d) : []; },
  guardarLondres(d) { localStorage.setItem(this.KEY_LONDRES, JSON.stringify(d)); },
  agregarLondres(l) { const d = this.obtenerLondres(); l.id = Date.now(); l.fechaRegistro = new Date().toISOString(); d.push(l); this.guardarLondres(d); return l; },
  eliminarLondres(id) { this.guardarLondres(this.obtenerLondres().filter(i => i.id !== id)); },
  obtenerLondresPorHanlon(hid) { return this.obtenerLondres().filter(l => l.hanlonId === hid); },
  obtenerLondresPorParticipante(pid) { return this.obtenerLondres().filter(l => l.participanteId === pid); },
  recalcularOrdenPrioridad() {
    const hanlon = this.obtenerHanlon();
    const ordenados = [...hanlon].sort((a, b) => b.puntajeFinal - a.puntajeFinal);
    ordenados.forEach((item, idx) => { const reg = hanlon.find(h => h.id === item.id); if (reg) reg.ordenPrioridad = idx + 1; });
    this.guardarHanlon(hanlon);
  },
  obtenerEstadisticasParticipantes() {
    const d = this.obtenerParticipantes();
    const s = { total: d.length, regiones: new Set(), municipios: new Set(), instituciones: new Set(), porRegion: {}, porRol: {} };
    d.forEach(i => { s.regiones.add(i.region); s.municipios.add(i.municipio); s.instituciones.add(i.institucion); s.porRegion[i.region] = (s.porRegion[i.region] || 0) + 1; s.porRol[i.rolMesa] = (s.porRol[i.rolMesa] || 0) + 1; });
    return s;
  },
  obtenerEstadisticasMorbilidad() {
    const d = this.obtenerMorbilidades();
    const s = { total: d.length, servicios: new Set(), causas: new Set(), totalCasos: 0, porServicio: {}, porCausa: {} };
    d.forEach(i => { s.servicios.add(i.servicioHospitalario); s.causas.add(i.causaMorbilidad); s.totalCasos += parseInt(i.frecuenciaCasos) || 0; s.porServicio[i.servicioHospitalario] = (s.porServicio[i.servicioHospitalario] || 0) + 1; s.porCausa[i.causaMorbilidad] = (s.porCausa[i.causaMorbilidad] || 0) + 1; });
    return s;
  },
  obtenerEstadisticasHanlon() {
    const d = this.obtenerHanlon();
    const s = { total: d.length, trazadores: 0, puntajePromedio: 0, puntajeMaximo: 0 };
    if (d.length === 0) return s;
    let suma = 0;
    d.forEach(i => { suma += i.puntajeFinal; if (i.trazador === 'Sí') s.trazadores++; });
    s.puntajePromedio = (suma / d.length).toFixed(1);
    s.puntajeMaximo = Math.max(...d.map(x => x.puntajeFinal));
    return s;
  },
  obtenerEstadisticasDSS() {
    const d = this.obtenerDSS();
    const s = { total: d.length, estructurales: 0, intermedios: 0, proximales: 0 };
    d.forEach(i => { if (i.clasificacion === 'Estructural') s.estructurales++; if (i.clasificacion === 'Intermedio') s.intermedios++; if (i.clasificacion === 'Proximal') s.proximales++; });
    return s;
  },
  obtenerEstadisticasRuta() {
    const d = this.obtenerRuta();
    const s = { total: d.length, cumple: 0, parcial: 0, noCumple: 0 };
    d.forEach(i => { if (i.cumplimiento === 'Cumple') s.cumple++; if (i.cumplimiento === 'Cumple parcialmente') s.parcial++; if (i.cumplimiento === 'No cumple') s.noCumple++; });
    return s;
  },
  obtenerEstadisticasPromocion() {
    const d = this.obtenerPromocion();
    const s = { total: d.length, cumple: 0, parcial: 0, noCumple: 0, porMomento: {}, porCriticidad: {}, porBarrera: {} };
    d.forEach(i => { if (i.cumplimiento === 'Cumple') s.cumple++; if (i.cumplimiento === 'Cumple parcial') s.parcial++; if (i.cumplimiento === 'No Cumple') s.noCumple++; s.porMomento[i.momento] = (s.porMomento[i.momento] || 0) + 1; s.porCriticidad[i.criticidad] = (s.porCriticidad[i.criticidad] || 0) + 1; s.porBarrera[i.barrera] = (s.porBarrera[i.barrera] || 0) + 1; });
    return s;
  },
  obtenerEstadisticasSintesis() {
    const d = this.obtenerSintesis();
    const s = { total: d.length, alto: 0, medio: 0, bajo: 0, porMomento: {}, porDeterminante: {} };
    d.forEach(i => { if (i.criticidad === 'Alto') s.alto++; if (i.criticidad === 'Medio') s.medio++; if (i.criticidad === 'Bajo') s.bajo++; s.porMomento[i.momento] = (s.porMomento[i.momento] || 0) + 1; s.porDeterminante[i.determinante] = (s.porDeterminante[i.determinante] || 0) + 1; });
    return s;
  },
  obtenerEstadisticasLondres() {
    const d = this.obtenerLondres();
    const s = { total: d.length, totalHechos: 0, totalFactores: 0, totalCausasRaiz: 0, porCategoria: {} };
    d.forEach(l => {
      s.totalHechos += (l.hechos || []).length;
      s.totalFactores += (l.factores || []).length;
      s.totalCausasRaiz += (l.cincoPorques || []).length;
      (l.factores || []).forEach(f => { s.porCategoria[f.categoria] = (s.porCategoria[f.categoria] || 0) + 1; });
    });
    return s;
  }
};

// ===== UTILIDADES GLOBALES =====
function actualizarTodosLosSelectoresParticipantes() {
  const modulos = ['selector', 'hanlon-selector', 'dss-selector', 'ruta-selector', 'promocion-selector', 'sintesis-selector', 'londres-selector'];
  modulos.forEach(prefijo => {
    const selRegion = document.getElementById(`${prefijo}-region`);
    const selMunicipio = document.getElementById(`${prefijo}-municipio`);
    const selParticipante = document.getElementById(`${prefijo}-participante`);
    if (selRegion && selMunicipio && selParticipante) {
      const region = selRegion.value;
      const municipio = selMunicipio.value;
      const valorActual = selParticipante.value;
      cargarParticipantesEnSelector(region, municipio, selParticipante);
      if (valorActual && selParticipante.querySelector(`option[value="${valorActual}"]`)) {
        selParticipante.value = valorActual;
        selParticipante.dispatchEvent(new Event('change'));
      }
    }
  });
}

function cargarParticipantesEnSelector(region, municipio, selectElement) {
  const valorAnterior = selectElement.value;
  selectElement.innerHTML = '<option value="">Seleccione participante...</option>';
  let participantes = StorageModule.obtenerParticipantes();
  if (region && region !== 'todas') {
    participantes = participantes.filter(p => p.region === region);
  }
  if (municipio && municipio !== 'todos') {
    participantes = participantes.filter(p => p.municipio === municipio);
  }
  if (participantes.length === 0) {
    selectElement.innerHTML = '<option value="">No hay participantes disponibles</option>';
    selectElement.disabled = true;
    return;
  }
  selectElement.disabled = false;
  participantes.forEach(p => {
    selectElement.innerHTML += `<option value="${p.id}">${p.nombres} - ${p.cargo} (${p.region} - ${p.municipio})</option>`;
  });
  if (valorAnterior && selectElement.querySelector(`option[value="${valorAnterior}"]`)) {
    selectElement.value = valorAnterior;
  }
}

function esc(t) {
  const d = document.createElement('div');
  d.textContent = t || '';
  return d.innerHTML;
}

// Exportar para uso en módulos
window.DATOS_REGIONES = DATOS_REGIONES;
window.DATOS_RUTA = DATOS_RUTA;
window.DATOS_PROMOCION = DATOS_PROMOCION;
window.MOMENTOS_PROCESO = MOMENTOS_PROCESO;
window.BARRERAS_EXISTENTES = BARRERAS_EXISTENTES;
window.FUENTES_INFO_HECHOS = FUENTES_INFO_HECHOS;
window.CATEGORIAS_FACTORES = CATEGORIAS_FACTORES;
window.TIPOS_INTERVENCION = TIPOS_INTERVENCION;
window.PRIORIDADES_INTERVENCION = PRIORIDADES_INTERVENCION;
window.StorageModule = StorageModule;
window.actualizarTodosLosSelectoresParticipantes = actualizarTodosLosSelectoresParticipantes;
window.cargarParticipantesEnSelector = cargarParticipantesEnSelector;
window.esc = esc;