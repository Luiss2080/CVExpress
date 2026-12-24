<div align="center">
  <img src="docs/assets/logo.svg" width="96" alt="Logo de CVExpress" />
  <h1>CVExpress</h1>
  <p><b>Arma tu currículum en el navegador, con vista previa en vivo, y descárgalo en PDF sin registrarte.</b></p>
  <img src="https://img.shields.io/badge/estado-funcional-brightgreen?style=for-the-badge" alt="Estado: funcional" />
  <img src="https://img.shields.io/badge/React-19-61dafb?style=for-the-badge&logo=react&logoColor=white" alt="React 19" />
  <img src="https://img.shields.io/badge/Vite-8-646cff?style=for-the-badge&logo=vite&logoColor=white" alt="Vite 8" />
  <img src="https://img.shields.io/badge/tests-18%20pasan-brightgreen?style=for-the-badge" alt="18 tests pasan" />
  <img src="https://img.shields.io/badge/licencia-MIT-blue?style=for-the-badge" alt="Licencia MIT" />
  <br />
  <a href="https://github.com/Luiss2080/CVExpress/actions/workflows/ci.yml"><img src="https://github.com/Luiss2080/CVExpress/actions/workflows/ci.yml/badge.svg" alt="CI" /></a>
  <p>
    <a href="#-inicio-rápido">Inicio rápido</a> ·
    <a href="#-características">Características</a> ·
    <a href="#️-arquitectura">Arquitectura</a> ·
    <a href="#-pruebas">Pruebas</a> ·
    <a href="#-lo-que-todavía-no-existe">Limitaciones</a> ·
    <a href="#-contribuir">Contribuir</a>
  </p>
</div>

**CVExpress** es una aplicación web de una sola página que corre por completo en el navegador: no hay backend ni base de datos, y tus datos solo se guardan en el `localStorage` de tu equipo. Rellenas un formulario por pestañas, ves el CV en formato A4 y lo exportas a PDF. **No es** un servicio con cuentas, sincronización en la nube ni importación de CVs existentes.

## 🎬 Vista rápida

<p align="center">
  <img src="docs/screenshots/editor-y-vista-previa.png" width="900" alt="Editor por pestañas a la izquierda y vista previa A4 del currículum a la derecha, con datos de ejemplo ficticios" />
</p>

<sub>Captura con datos ficticios ("Ana Ejemplo").</sub>

### 📱 Más capturas

Todos los datos son ficticios. Pulsa una imagen para verla en grande.

<table>
  <tr>
    <td align="center" valign="top" width="100%"><a href="docs/screenshots/educacion-habilidades.png"><img src="docs/screenshots/educacion-habilidades.png" width="100%" alt="Pestaña Educación y Más con una titulación y cuatro habilidades junto al CV clásico" /></a><br /><sub>Educación y habilidades, con la plantilla Clásico</sub></td>
  </tr>
</table>

<table>
  <tr>
    <td align="center" valign="top" width="50%"><a href="docs/screenshots/elegir-plantilla.png"><img src="docs/screenshots/elegir-plantilla.png" width="100%" alt="Ventana Configuración Avanzada con las plantillas Clásico y Moderno" /></a><br /><sub>Selector de plantilla y exportación a JSON</sub></td>
    <td align="center" valign="top" width="50%"><a href="docs/screenshots/plantilla-moderna.png"><img src="docs/screenshots/plantilla-moderna.png" width="100%" alt="Pestaña Diseño y CV con barra lateral azul" /></a><br /><sub>Plantilla Moderno y pestaña Diseño</sub></td>
  </tr>
</table>

<table>
  <tr>
    <td align="center" valign="top" width="74%"><a href="docs/screenshots/modo-oscuro.png"><img src="docs/screenshots/modo-oscuro.png" width="100%" alt="Editor en modo oscuro con el CV sobre fondo blanco" /></a><br /><sub>Modo oscuro: cambia el editor, no el CV</sub></td>
    <td align="center" valign="top" width="26%"><a href="docs/screenshots/movil.png"><img src="docs/screenshots/movil.png" width="100%" alt="Formulario de datos personales en pantalla de móvil" /></a><br /><sub>En el móvil el editor va arriba y la vista previa debajo</sub></td>
  </tr>
</table>

## ✨ Características

| Característica | Detalle (verificado en `src/`) |
| --- | --- |
| Editor por pestañas | Personal, Experiencia, Educación & Más y Diseño (`EditorForm.jsx`). |
| Vista previa en vivo | El CV se actualiza al escribir (`CVPreview.jsx`). |
| Dos plantillas | Clásico (`LayoutClassic.jsx`) y Moderno con barra lateral (`LayoutModern.jsx`), desde el modal de configuración. |
| Reordenar | Experiencia y educación se reordenan arrastrando (Framer Motion) o con los botones subir/bajar de cada tarjeta. |
| Diseño | La pestaña muestra color de acento y tipografía (sans-serif, serif o monospace) y el CV los aplica al momento. |
| Modo oscuro | Solo para la interfaz del editor; el CV siempre va sobre fondo blanco. |
| Autoguardado | En `localStorage` (clave `cvData`) 500 ms después de cada cambio; con datos corruptos o incompletos usa valores por defecto. |
| Exportar | PDF A4 con `html2pdf.js` y respaldo `cv_data.json`. |
| Habilidades | Se guardan como texto separado por comas; se agregan sin duplicados (`utils/skills.js`). |

## 🏗️ Arquitectura

```mermaid
flowchart TD
  M["main.jsx"] --> A["App.jsx"]
  A --> E["components/EditorForm.jsx"]
  A --> P["components/CVPreview.jsx"]
  A --> H["hooks/useCVData.js"]
  H --> LS["localStorage: cvData"]
  E --> S["utils/skills.js"]
  P --> L1["layouts/LayoutClassic.jsx"]
  P --> L2["layouts/LayoutModern.jsx"]
  A --> PDF["html2pdf.js"]
```

## 🚀 Inicio rápido

| Requisito | Versión |
| --- | --- |
| Node.js | 18 o superior (el CI usa 20) |

```bash
git clone https://github.com/Luiss2080/CVExpress.git
cd CVExpress
npm ci
npm run dev        # http://localhost:5173
```

Uso: completa las pestañas, abre el engranaje para elegir plantilla o exportar el JSON, revisa la vista previa y pulsa "Descargar PDF".

Otros comandos: `npm test`, `npm run lint`, `npm run build`, `npm run preview`.

<details>
<summary>Estructura de carpetas</summary>

```text
src/
  App.jsx, main.jsx, index.css
  components/   EditorForm, CVPreview, ui/AnimatedButton, ui/Modal
  layouts/      LayoutClassic, LayoutModern
  hooks/        useCVData
  utils/        skills
  tests/        skills.test.js, useCVData.test.jsx
.github/workflows/ci.yml   # lint + test + build en Node 20
```

</details>

<details>
<summary>Tecnologías (según package.json)</summary>

React 19, Vite 8, Framer Motion, lucide-react, html2pdf.js, CSS plano con variables. Pruebas: Vitest 5 + Testing Library sobre jsdom. Lint: oxlint.

`react-hook-form` y `react-icons` figuran en `package.json` pero no se importan en `src/`.

</details>

## 🧪 Pruebas

```bash
npm test
```

**18 tests** en 2 archivos (verificado): 7 del hook `useCVData` (valores por defecto, actualización, JSON inválido, migración de datos incompletos, persistencia con debounce) y 11 de `utils/skills`. El CI ejecuta lint, tests y build en cada push y pull request a `main`. No hay pruebas de los componentes de interfaz ni de la exportación a PDF.

## 🔒 Seguridad

- Los datos del currículum se guardan solo en tu navegador (`localStorage`, clave `cvData`). La app no tiene servidor ni cuentas y no los envía a ningún sitio.
- Si usas un equipo compartido, borra los datos del sitio al terminar: cualquiera que abra la app en ese navegador puede verlos.

## 🚧 Lo que todavía no existe

- La plantilla elegida (Clásico o Moderno) no se guarda: al recargar vuelve a Clásico.
- Importar de vuelta un `cv_data.json` (hoy solo se exporta).
- Pruebas E2E o de la generación del PDF.
- Un solo CV por navegador: no hay múltiples perfiles.
- `npm run lint` avisa de una importación sin usar (`CheckCircle` en `EditorForm.jsx`), y el build advierte de un bundle mayor a 500 kB.
- El paquete se llama `temp_app` en `package.json` y hay dependencias sin uso.

## 🤝 Contribuir

¡Las contribuciones son bienvenidas! Para errores o ideas, abre un [issue](../../issues/new). Para cambios de código, haz un fork, crea una rama y envía un pull request explicando qué cambia y cómo lo probaste.

## 📄 Licencia

MIT (ver [LICENSE](LICENSE)).

<div align="center"><sub>Hecho por Luiss2080 · Santa Cruz de la Sierra, Bolivia</sub></div>
