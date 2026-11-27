# PluviaDecide UAEMéx

**Simulador probabilístico de viabilidad técnico-económica de captación pluvial**

Prototipo para el **Cienciatón UAEMéx 2026** (Ciencia Abierta, Tecnologías que Transforman).

- **Responsable científico del proyecto:** Dr. David Joaquín Delgado Hernández
- **Institución:** Facultad de Ingeniería, Universidad Autónoma del Estado de México (UAEMéx)

---

## 📋 Descripción

PluviaDecide UAEMéx es una herramienta web interactiva de una sola página, en español, que permite explorar la viabilidad técnica y económica de la captación de agua de lluvia mediante un motor de simulación **Monte Carlo** (500 años sintéticos) con balance diario.

El sitio ayuda a responsables de infraestructura universitaria y municipal, así como al público general, a tomar mejores decisiones sobre el dimensionamiento de tanques de captación pluvial, integrando datos climáticos, de demanda, almacenamiento y costos en una herramienta probabilística accesible.

> ⚠️ **Aviso:** Herramienta demostrativa; **no sustituye un estudio hidrológico ni financiero específico del sitio**. Los valores precargados son ilustrativos y provienen de un caso publicado (Fonseca et al., 2023). El modelo bayesiano completo aún requiere validación.

---

## 🎨 Identidad visual

La paleta se renovó con tonos **acuáticos azules** relacionados con proyectos de captación pluvial, cuidando siempre el contraste y la legibilidad del texto.

| Elemento        | Color      | Uso                                            |
| --------------- | ---------- | ---------------------------------------------- |
| Azul oliva      | `#0E5A8A`  | Encabezados, navbar, autoridad, bordes         |
| Agua/teal       | `#12A5BB`  | Botones CTA, acentos, métricas clave           |
| Azul claro      | `#F2F8FB`  | Fondos secundarios y tarjetas                  |
| Tinta           | `#16323F`  | Texto base                                     |
| Gris            | `#54707E`  | Texto secundario                               |
| Blanco          | `#FFFFFF`  | Fondos y tarjetas                              |

- **Tipografía:** Montserrat (títulos) e Inter (texto).
- **Hero editorial:** una fotografía real de captación pluvial ocupa toda la primera sección a sangre, **limpia y sin texto superpuesto**; el título, subtítulo y cifras se disponen sobre un degradado oscuro para conservar la legibilidad.
- **Imágenes:** fotografías reales de captación pluvial (alojadas en CDN) en el hero, contexto, galería y estados; el resto usa gradientes, íconos SVG/emoji y gráficos hechos con SVG y canvas.
- **Efectos 3D interactivos:** tarjetas con inclinación (`tilt`) que siguen el cursor, revelados al hacer scroll, gota 3D con anillos orbitales y brillo barrido en los botones.
- **Diseño responsivo** con animaciones suaves (fade-in al hacer scroll, contadores animados, tarjetas con sombra).

---

## 🧮 Motor de cálculo

### Entradas (con slider + campo numérico sincronizados)

| Entrada                              | Unidad     | Valor por defecto |
| ------------------------------------ | ---------- | ----------------- |
| Precipitación media anual            | mm/año     | 1259              |
| Altitud sobre el nivel del mar       | m          | 0                 |
| Variabilidad interanual (DE)         | mm         | 218               |
| Superficie de captación              | m²         | 1989.2            |
| Coeficiente de escurrimiento (rc)    | —          | 0.88              |
| Tipo de techo / material             | —          | Azotea de concreto |
| Forma del techo                      | —          | Inclinado (dos aguas) |
| Demanda anual no potable             | m³/año     | 5862              |
| Capacidad del tanque (S)             | m³         | 60                |
| Tipo de cambio                       | MXN/USD    | 18                |
| Tarifa evitada (hipotética, editable)| MXN/m³     | 25                |

### Algoritmo

1. **Generación de 500 años sintéticos.** Para cada año: lluvia anual ~ Normal(media, DE), truncada en ≥ 300 mm. Se reparte en 365 días: cada día llueve con probabilidad 0.45 y la profundidad es exponencial; se reescala para que el total anual coincida con la lluvia muestreada.
2. **Balance diario.** Con demanda diaria constante `D_i = demanda anual / 365`:
   - Captación: `q_i = rc_efectivo · máx(0, d_i − 1) · A / 1000`
   - Almacenamiento: `s_i = mín(S, máx(0, s_{i−1} + q_i − D_i))`
   - Déficit: `Def_i = máx(0, D_i − (q_i + s_{i−1}))`
   - Eficiencia anual: `Y = 1 − ΣDef_i / ΣD_i`
3. **Estadísticas.** Media, desviación estándar y percentiles 15, 50 y 85 (año seco, medio, húmedo). Parámetros α y β de la Beta ajustada por momentos.
4. **Economía.** Ahorro anual = `Ȳ · demanda · tarifa`. Recuperación = `inversión / ahorro` (si > 50 años: "No recuperable en horizonte razonable").
5. **Optimización.** Barrido de S de 5 a 200 m³ (paso 5). Elasticidad `e(S) = (ΔY/Y) / (ΔC/C)`. El primer S donde `e ≤ 1` es el "tamaño óptimo por elasticidad".

### Ajustes del sitio

- **Altitud (efecto orográfico):** `rain_efectiva = rain · (1 + 0.08 · altitud / 1000)`. La altitud sobre el nivel del mar aumenta la lluvia efectiva de forma transparente e ilustrativa. Con altitud = 0 m se conservan intactos los valores del caso de estudio.
- **Tipo de techo (material):** cada material tiene su propio coeficiente de escurrimiento `rc` (lámina metálica 0.95, concreto 0.90, teja de barro 0.82, plaza empedrada 0.85, asfalto 0.80, techo verde 0.40).
- **Forma del techo:** multiplica el rc del material (`rc_efectivo = rc_material · rcMult_forma`). La forma por defecto (inclinada) tiene `rcMult = 1.00` para no alterar la referencia.

### Función de costo (USD, semicontinua)

```
C(S) = 12,462 + 33.3·S   si S < 81 m³
C(S) = 23,157 + 27.3·S   si S ≥ 81 m³
```

### Fórmulas adicionales

- **Demanda de sanitarios:** `V_s = V_d · C · P · t_d` (V_d = 4.85 L/descarga, C = 2 descargas/persona/día)
- **Demanda de lavado de pisos:** `V_p = Q · L · A · f`
- **Demanda de riego:** `V_j = Σ Q_op · t_i`
- **Variabilidad (Beta):** `α = ȳ · [ȳ(1−ȳ)/var(y) − 1]`, `β = α · (1/ȳ − 1)`

---

## 📐 Casos demo

Inspirados en Fonseca et al. (2023), *Urban Water Journal*, Universidad de Santander. Lluvia 1259 mm, DE 218 mm, S = 60 m³:

| Caso | Área (m²) | Demanda (m³/año) | Seco | Medio | Húmedo |
| ---- | --------- | ---------------- | ---- | ----- | ------ |
| 01   | 1989.2    | 5862             | 24.7%| 29.6% | 36.2%  |
| 02   | 1152.7    | 1727             | 48.8%| 57.9% | 68.6%  |
| 03   | 1556      | 3324             | 33.9%| 40.7% | 51.7%  |

---

## 🧩 Secciones del sitio

1. **Hero** — Fotografía real a sangre de captación pluvial (sin texto superpuesto), título "Decide con evidencia cuánta agua de lluvia puedes captar", subtítulo sobre seguridad hídrica, botón "Explorar el simulador" y 3 cifras animadas (1,259 mm, 96%, 53%).
2. **Problema y reto** — Por qué las decisiones con promedios llevan a tanques mal dimensionados.
3. **¿Por qué captar lluvia?** — Banda visual con fotografía de un sistema real y cuatro beneficios (seguridad hídrica, ahorro, sustentabilidad, resiliencia).
4. **Escena animada "¿Cómo se junta el agua?"** — Ilustración SVG detallada de casa/cisterna con techo escalado por superficie, lluvia, flujo por canaleta y bajante, nivel del tanque real (s_i/S), desbordamiento discreto y aviso de uso de red pública. La **red pública está asentada en el suelo** (con tubería a ras de piso) y el **tanque queda centrado sobre su base**, con plataforma y franja de brillo para dar profundidad. Controles: reproducir/pausar, velocidad (x1/x5/x20), deslizador de días, barra de meses. Selector de tipo y forma de techo, y de altitud. Comparación "Antes vs. Ahora" con el ajuste de lluvia (−30% a +50%) y escenario de cambio climático (+35%).
5. **Simulador** (`id="simulador"`) — Controles sincronizados (incluida altitud, tipo y forma de techo), resultados con contadores animados, comparación de escenarios, modo fácil / modo experto.
6. **Gráficas** — Eficiencia vs tamaño, elasticidad vs tamaño (con estrella dorada en el óptimo), histograma con bandas seco/medio/húmedo, barras diarias de lluvia + nivel del tanque, captado vs. demandado por mes, gauge semáforo, dona "¿De dónde viene tu agua?", barra de recuperación.
7. **Mapas de decisión** — Mapas de calor interactivos (eficiencia, elasticidad con frontera e=1, recuperación, calendario de lluvia y tanque, mapa de años) y superficies 3D de respuesta (eficiencia, costo-beneficio, ahorro) con rotación, zoom, vista superior con curvas de nivel y descarga PNG. Paleta normal y paleta para daltónicos.
8. **Cómo se calcula** — Tarjetas desplegables con todas las fórmulas, variables y unidades (incluida la fórmula de altitud y efecto orográfico).
9. **Casos de exploración** — Tres botones que cargan datos en el simulador.
10. **Estados de México: altitud y lluvia** — Tarjetas con fotografías de Veracruz, Estado de México, Sonora, Chiapas y Baja California Sur; cada una muestra su altitud, lluvia base, lluvia efectiva (efecto orográfico) y un botón para cargar el escenario en el simulador.
11. **Laboratorio de experimentos** — Tabla comparativa de experimentos virtuales con cálculos reales (500 años): altitud, lluvia base/efectiva, área, demanda, tanque, techo (rc), eficiencia, seco/medio/húmedo, inversión, ahorro y recuperación. Permite guardar el escenario actual, cargar y eliminar experimentos.
12. **Ruta científica** — Diagrama SVG de Red Bayesiana propuesta y línea de tiempo de 4 fases.
13. **Ciencia abierta y modelo UAEMéx** — Acceso abierto, multilingüismo, equidad e inclusión.
14. **Transparencia y límites** — Supuestos explícitos, unidades y fuentes.
15. **Galería** — Fotografías del recorrido del agua (recurso, almacenamiento, uso).
16. **Minijuego didáctico "Reto Captación Pluvial"** — Juego de 3 niveles (casa, escuela, edificio) con presupuesto: elige material y forma del techo y tamaño del tanque, simula el año con el mismo motor de 500 años, obtén estrellas, métricas (eficiencia, captada, desperdiciada, faltante) y animación mensual. Desbloquea niveles con 2★.
17. **Preguntas frecuentes** — 5 preguntas sencillas para público general.
18. **Footer** — UAEMéx, Secretaría de Ciencia, Cienciatón 2026 y referencias.

---

## 🎮 Minijuego didáctico

"Reto Captación Pluvial" enseña, mediante decisiones, el corazón del proyecto: elegir bien el **tamaño del tanque** y el **techo** según el contexto climático, sin pasarse del presupuesto.

- **3 niveles** (casa familiar, escuela primaria, edificio urbano) con clima, demanda y presupuesto distintos.
- Fase de preparación: material del techo, forma del techo y tamaño del tanque (con costo real `C(S)` en MXN).
- Al simular se ejecuta el mismo motor `simulate()` de 500 años y el año representativo para la animación mensual.
- Puntuación 0–100 y estrellas (1–3) según eficiencia, desperdicio y uso del presupuesto.
- Mensaje educativo adaptado al resultado. Resultados ilustrativos.

---

## 🛠️ Stack tecnológico

- **Framework:** React Router 8 (framework mode, SSR) + TypeScript
- **Bundler:** Vite
- **Estilos:** Tailwind CSS + CSS personalizado
- **UI:** shadcn/ui (Radix UI)
- **Gráficas:** SVG y canvas propios (sin librerías de gráficas externas)
- **Runtime:** Node.js 24
- **Package manager:** bun (monorepo con workspaces)

---

## 📁 Estructura del proyecto

```
.
├── apps/
│   └── web/                          # Aplicación React Router (puerto 3000)
│       ├── src/
│       │   ├── routes/
│       │   │   ├── home.tsx          # Ruta principal (/)
│       │   │   ├── sitemap.xml.ts    # Sitemap dinámico
│       │   │   ├── robots.txt.ts     # Robots dinámico
│       │   │   ├── api.health.ts     # Health check /api/health
│       │   │   └── api.$.ts          # 404 para /api/*
│       │   ├── components/
│       │   │   ├── home/
│       │   │   │   ├── hero.tsx              # Hero con lluvia animada
│       │   │   │   ├── context.tsx           # "¿Por qué captar lluvia?" con foto
│       │   │   │   ├── water-scene.tsx       # Escena SVG animada (techo, tanque, lluvia)
│       │   │   │   ├── rain-effect.tsx       # Fondo de lluvia del hero
│       │   │   │   ├── simulator.tsx         # Simulador principal (modo fácil/experto)
│       │   │   │   ├── easy-mode.tsx         # Asistente de 4 pasos
│       │   │   │   ├── charts.tsx            # Gráficas SVG principales
│       │   │   │   ├── extra-charts.tsx      # Gráficas adicionales (gauge, dona, etc.)
│       │   │   │   ├── heatmap-grid.tsx      # Mapas de calor (canvas)
│       │   │   │   ├── surface-3d.tsx        # Superficies 3D (canvas)
│       │   │   │   ├── decision-maps.tsx     # Sección de mapas de decisión
│       │   │   │   ├── states-section.tsx    # Estados de México (altitud y lluvia)
│       │   │   │   ├── experiments-table.tsx # Laboratorio de experimentos
│       │   │   │   ├── gallery.tsx          # Galería de fotografías
│       │   │   │   ├── mini-game.tsx         # Minijuego didáctico
│       │   │   │   ├── faq.tsx               # Preguntas frecuentes
│       │   │   │   └── science.tsx          # Metodología y ciencia abierta
│       │   │   ├── site-header.tsx
│       │   │   ├── site-footer.tsx
│       │   │   ├── animated-number.tsx
│       │   │   └── ui/                       # Primitivas shadcn/ui
│       │   ├── data/
│       │   │   └── roof-types.ts    # Catálogo de tipos y formas de techo
│       │   ├── lib/
│       │   │   ├── simulation.ts     # Motor Monte Carlo y helpers
│       │   │   ├── heatmap.ts         # Helpers de mapas de decisión
│       │   │   ├── seo.ts            # SEO y metadatos
│       │   │   ├── api.server.ts     # Wrapper conApi para /api/*
│       │   │   └── utils.ts          # cn() Tailwind merge
│       │   ├── routes.ts             # Configuración de rutas
│       │   ├── root.tsx              # Shell del documento, navbar, footer
│       │   └── index.css             # Estilos globales e identidad visual
│       ├── public/
│       │   ├── favicon.svg
│       │   └── social.svg
│       ├── react-router.config.ts
│       ├── vite.config.ts
│       └── package.json
├── package.json                      # Monorepo (workspaces)
└── README.md                         # Este archivo
```

---

## 🚀 Cómo arrancar el proyecto

### Requisitos previos

- **Node.js** 24 o superior
- **bun** 1.4+ (gestor de paquetes del monorepo)

### 1. Instalar dependencias

Desde la raíz del monorepo:

```bash
bun install
```

> Esto instala las dependencias de todos los workspaces (`apps/web`).

### 2. Arrancar en modo desarrollo

```bash
npm run dev
```

O directamente desde `apps/web`:

```bash
cd apps/web
npm run dev
```

La aplicación se sirve en **http://localhost:3000**.

El servidor de desarrollo de React Router / Vite recarga los cambios en caliente.

### 3. Compilar para producción

```bash
npm run build
```

El build se genera en `dist/apps/web/`.

### 4. Arrancar en modo producción

```bash
npm run start
```

O desde `apps/web`:

```bash
cd apps/web
npm run start
```

La aplicación se sirve en **http://localhost:3000** (variable `PORT=3000`).

### 5. Verificaciones

```bash
npm run lint        # Lint con oxlint
npm run typecheck   # Typegen de React Router + TypeScript check
```

---

## 🔧 Variables de entorno

El servidor carga automáticamente `apps/web/.env` mediante el flag `--env-file-if-exists=.env` de Node. **No** uses `dotenv` ni cambies esos flags.

Las variables se leen en el servidor con `process.env.NOMBRE`, dentro de loaders/actions de las rutas. Nunca se exponen al navegador.

Este proyecto no requiere claves de API externas para funcionar: toda la simulación es client-side con un motor determinista (semilla fija 2026).

---

## 📊 Características principales

- ✅ **Simulación Monte Carlo** de 500 años con balance diario determinista (semilla fija 2026, reproducible).
- ✅ **Altitud sobre el nivel del mar** como variable del modelo, con efecto orográfico transparente (+8% por cada 1000 m).
- ✅ **Tipos y formas de techo** con coeficientes de escurrimiento diferenciados que influyen en el resultado.
- ✅ **Modo fácil / Modo experto** — Asistente accesible de 4 pasos para público general + formulario técnico completo.
- ✅ **Escena animada** conectada al año representativo del simulador (techo escalado, lluvia, flujo, nivel del tanque, alertas de desbordamiento y déficit, selector de techo y altitud, ajuste de lluvia con comparación "Antes vs. Ahora").
- ✅ **Mapas de decisión** — Mapas de calor interactivos y superficies 3D de respuesta con descarga PNG y paleta para daltónicos.
- ✅ **Laboratorio de experimentos** — Tabla comparativa con cálculos reales (500 años) que incluye altitud, tipo y forma de techo.
- ✅ **Estados de México** — Tarjetas con fotografías que muestran cómo la altitud cambia la lluvia efectiva.
- ✅ **Minijuego didáctico** — "Reto Captación Pluvial" de 3 niveles con presupuesto y estrellas.
- ✅ **Comparación de escenarios** con flechas verde/rojo.
- ✅ **Casos demo** inspirados en un estudio publicado con valores de referencia.
- ✅ **Gráficas SVG/canvas propias** con animaciones de entrada y tooltips (eficiencia, elasticidad, histograma, barras diarias/mensuales, gauge semáforo, dona de origen del agua, recuperación de inversión).
- ✅ **Diseño responsivo** y accesible (botones ≥ 48 px, buen contraste, tooltips explicativos, íconos "?" con ayuda), con paleta acuática azul, hero editorial a sangre y efectos 3D interactivos (tilt, revelados al hacer scroll, gota 3D con anillos orbitales).
- ✅ **Aviso permanente**: "Resultados ilustrativos. Herramienta demostrativa; no sustituye un estudio hidrológico ni financiero específico del sitio."
- ✅ **SEO completo** — Metadatos, Open Graph, Twitter Cards, JSON-LD, sitemap y robots dinámicos.

---

## 📚 Referencias

- Fonseca et al. (2017)
- Fonseca et al. (2023), *Urban Water Journal*, Universidad de Santander.
- Geraldi y Ghisi (2019)
- Ward et al. (2010)

---

## 📄 Licencia

Prototipo de investigación desarrollado en el marco del **Cienciatón UAEMéx 2026**. El conocimiento financiado con recursos públicos es un bien público: metodología, supuestos y código serán abiertos y documentados.

---

**UAEMéx · Secretaría de Ciencia · Cienciatón 2026**
