# Mesa Técnica - Secretaría de Salud de Cundinamarca

Sistema de registro de participantes para mesas técnicas de trabajo en el sector salud de Cundinamarca.

## Enlace de Revisión

**[Abrir Aplicación](index_aps_redirect.html)** - Accede directamente a la aplicación completa desde el directorio local.

## Estructura del Proyecto

```
mesa-tecnica-salud/
├── index_aps_redirect.html       # Enlace de revisión con paleta institucional
├── app/
│   ├── index.html                # Página principal de la aplicación
│   ├── js/                       # Archivos de lógica (app.js, data.js, firebase_config.js)
│   └── css/                      # Estilos (theme.css con paleta de salud)
├── scripts/                      # Scripts de utilidad
├── Mesa Tecnica GCI.Taller 1.xlsx # Datos de referencia
├── package.json                  # Configuración del proyecto
└── README.md                     # Este archivo
```

## Paleta de Colores Institucionales

| Variable CSS       | Color       | Uso                     |
|-------------------|-------------|-------------------------|
| `--c-primary`     | `#062F5F`   | Azul oscuro (principal) |
| `--c-accent`      | `#0B4F9E`   | Azul medio (acento)     |
| `--c-success`     | `#FCE803`   | Amarillo (éxito)        |
| `--c-danger`      | `#C8102E`   | Rojo (error)            |
| `--c-action`      | `#0A8A3F`   | Verde (acción)          |

## Cómo Ejecutar Localmente

### Opción 1: Servidor HTTP local
```bash
cd "C:\Users\home\Desktop\MESA_TECNICA"
python -m http.server 8000
```
Luego accede a: `http://localhost:8000`

### Opción 2: Abrir directamente
Haz doble clic en `index_aps_redirect.html` y luego en "Abrir Aplicación".

## Funcionalidades

- ✅ Registro de participantes con validación en tiempo real
- ✅ Control de tabs y sub-tabs con transiciones suaves
- ✅ Integración con Firebase (configuración segura)
- ✅ Paleta de colores institucionales del gobierno colombiano
- ✅ Diseño responsivo para todos los dispositivos

## Credenciales

Las credenciales de Firebase están configuradas de forma segura. **Nunca expongas credenciales sensibles en el repositorio.** Usa variables de entorno o archivos de configuración excluidos por `.gitignore`.

## Licencia

Secretaría de Salud de Cundinamarca - 2026