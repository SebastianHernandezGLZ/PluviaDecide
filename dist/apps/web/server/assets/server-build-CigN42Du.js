import { a as logger, i as rateLimitHeaders, n as clientIdentifier, r as consumeRateLimit } from "./rate-limit.server-CBw0EuCw.js";
import { PassThrough } from "node:stream";
import { createReadableStreamFromReadable } from "@react-router/node";
import { isbot } from "isbot";
import { renderToPipeableStream } from "react-dom/server";
import { Links, Meta, Outlet, Scripts, ScrollRestoration, ServerRouter, UNSAFE_withComponentProps, UNSAFE_withErrorBoundaryProps, data, isRouteErrorResponse } from "react-router";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AlertTriangle, ArrowDown, ArrowDownToLine, ArrowUp, ArrowUpRight, BookOpen, Building2, Car, Check, CheckCircle2, ChevronRight, CloudRain, Coins, Download, Droplets, Eraser, Eye, FastForward, FlaskConical, Flower2, Globe, Home, Layers, Leaf, Loader2, Map, MapPin, Menu, Mountain, Pause, Play, RotateCcw, RotateCw, Save, School, Shapes, ShieldCheck, ShowerHead, SlidersHorizontal, Star, Trash2, Trophy, Upload, Users, Wallet, X } from "lucide-react";
// \0rolldown/runtime.js
var __defProp = Object.defineProperty;
var __exportAll = (all, no_symbols) => {
	let target = {};
	for (var name in all) __defProp(target, name, {
		get: all[name],
		enumerable: true
	});
	if (!no_symbols) __defProp(target, Symbol.toStringTag, { value: "Module" });
	return target;
};
// src/entry.server.tsx
var entry_server_exports = /* @__PURE__ */ __exportAll({
	default: () => handleRequest,
	streamTimeout: () => streamTimeout
});
var streamTimeout = 5e3;
function appendComponentStack(error, errorInfo) {
	const componentStack = errorInfo?.componentStack;
	if (!(error instanceof Error) || !componentStack || error.stack?.includes(componentStack)) return;
	const separator = componentStack.startsWith("\n") ? "" : "\n";
	try {
		error.stack = `${error.stack ?? `${error.name}: ${error.message}`}${separator}${componentStack}`;
	} catch {}
}
function handleRequest(request, responseStatusCode, responseHeaders, routerContext, loadContext) {
	if (request.method.toUpperCase() === "HEAD") return new Response(null, {
		status: responseStatusCode,
		headers: responseHeaders
	});
	return new Promise((resolve, reject) => {
		let shellRendered = false;
		const userAgent = request.headers.get("user-agent");
		const readyOption = userAgent && isbot(userAgent) || routerContext.isSpaMode ? "onAllReady" : "onShellReady";
		let timeoutId = setTimeout(() => abort(), 6e3);
		const { pipe, abort } = renderToPipeableStream(/* @__PURE__ */ jsx(ServerRouter, {
			context: routerContext,
			url: request.url
		}), {
			[readyOption]() {
				shellRendered = true;
				const body = new PassThrough({ final(callback) {
					clearTimeout(timeoutId);
					timeoutId = void 0;
					callback();
				} });
				const stream = createReadableStreamFromReadable(body);
				responseHeaders.set("Content-Type", "text/html");
				pipe(body);
				resolve(new Response(stream, {
					headers: responseHeaders,
					status: responseStatusCode
				}));
			},
			onShellError(error) {
				reject(error);
			},
			onError(error, errorInfo) {
				appendComponentStack(error, errorInfo);
				responseStatusCode = 500;
				if (shellRendered) console.error(error);
			}
		});
	});
}
// src/index.css?url
var src_default = "/assets/index-Bgfa4tiB.css";
// src/components/site-header.tsx
function SiteHeader() {
	const [open, setOpen] = useState(false);
	const close = () => setOpen(false);
	return /* @__PURE__ */ jsxs("header", {
		className: "site-header",
		children: [
			/* @__PURE__ */ jsx("a", {
				className: "brand",
				href: "#inicio",
				onClick: close,
				children: /* @__PURE__ */ jsxs("span", { children: [
					"PLUVIA",
					/* @__PURE__ */ jsx("span", {
						className: "brand-gold",
						children: "DECIDE"
					}),
					/* @__PURE__ */ jsx("small", { children: "UAEMéx · CIENCIA ABIERTA" })
				] })
			}),
			/* @__PURE__ */ jsx("button", {
				className: "menu-toggle",
				"aria-label": open ? "Cerrar menú" : "Abrir menú",
				"aria-expanded": open,
				onClick: () => setOpen(!open),
				children: open ? /* @__PURE__ */ jsx(X, {}) : /* @__PURE__ */ jsx(Menu, {})
			}),
			/* @__PURE__ */ jsxs("nav", {
				className: open ? "nav open" : "nav",
				"aria-label": "Navegación principal",
				children: [
					/* @__PURE__ */ jsx("a", {
						href: "#reto",
						onClick: close,
						children: "El reto"
					}),
					/* @__PURE__ */ jsx("a", {
						href: "#escena",
						onClick: close,
						children: "La escena"
					}),
					/* @__PURE__ */ jsx("a", {
						href: "#calculo",
						onClick: close,
						children: "Metodología"
					}),
					/* @__PURE__ */ jsx("a", {
						href: "#mapas",
						onClick: close,
						children: "Mapas"
					}),
					/* @__PURE__ */ jsx("a", {
						href: "#experimentos",
						onClick: close,
						children: "Experimentos"
					}),
					/* @__PURE__ */ jsxs("details", {
						className: "nav-more",
						children: [/* @__PURE__ */ jsxs("summary", { children: ["Explorar ", /* @__PURE__ */ jsx("span", { children: "⌄" })] }), /* @__PURE__ */ jsxs("div", { children: [
							/* @__PURE__ */ jsx("a", {
								href: "#casos",
								onClick: close,
								children: "Casos demo"
							}),
							/* @__PURE__ */ jsx("a", {
								href: "#estados",
								onClick: close,
								children: "Estados"
							}),
							/* @__PURE__ */ jsx("a", {
								href: "#juego",
								onClick: close,
								children: "Minijuego"
							}),
							/* @__PURE__ */ jsx("a", {
								href: "#ciencia",
								onClick: close,
								children: "Ciencia abierta"
							}),
							/* @__PURE__ */ jsx("a", {
								href: "#galeria",
								onClick: close,
								children: "Galería"
							}),
							/* @__PURE__ */ jsx("a", {
								href: "#faq",
								onClick: close,
								children: "Preguntas frecuentes"
							})
						] })]
					}),
					/* @__PURE__ */ jsxs("a", {
						className: "nav-cta",
						href: "#simulador",
						onClick: close,
						children: ["Simular ", /* @__PURE__ */ jsx(ArrowUpRight, { size: 15 })]
					})
				]
			})
		]
	});
}
// src/components/site-footer.tsx
function SiteFooter() {
	return /* @__PURE__ */ jsxs("footer", {
		className: "site-footer",
		children: [
			/* @__PURE__ */ jsxs("div", { children: [
				/* @__PURE__ */ jsx("h3", { children: "PluviaDecide UAEMéx" }),
				/* @__PURE__ */ jsx("p", { children: "Simulador probabilístico de viabilidad técnico-económica de captación pluvial." }),
				/* @__PURE__ */ jsxs("p", { children: [
					"Responsable científico: ",
					/* @__PURE__ */ jsx("b", { children: "Dr. David Joaquín Delgado Hernández" }),
					/* @__PURE__ */ jsx("br", {}),
					"Facultad de Ingeniería, UAEMéx"
				] })
			] }),
			/* @__PURE__ */ jsxs("div", { children: [
				/* @__PURE__ */ jsx("span", { children: "CIENCIA ABIERTA, TECNOLOGÍAS QUE TRANSFORMAN" }),
				/* @__PURE__ */ jsx("p", { children: "UAEMéx · Facultad de Ingeniería" }),
				/* @__PURE__ */ jsx("h4", { children: "Referencias" }),
				/* @__PURE__ */ jsxs("p", { children: [
					"Fonseca et al. (2017 y 2023); Fonseca et al. (2023), Urban Water Journal, Universidad de Santander.",
					/* @__PURE__ */ jsx("br", {}),
					"Geraldi y Ghisi (2019); Ward et al. (2010)."
				] })
			] }),
			/* @__PURE__ */ jsxs("div", {
				className: "footer-bottom",
				children: [/* @__PURE__ */ jsx("span", { children: "© 2026 PluviaDecide UAEMéx · Prototipo demostrativo" }), /* @__PURE__ */ jsx("a", {
					href: "#inicio",
					children: "Volver al inicio ↑"
				})]
			})
		]
	});
}
// src/lib/site-origin.server.ts
var LOCAL_HOSTNAMES = /* @__PURE__ */ new Set([
	"localhost",
	"127.0.0.1",
	"0.0.0.0",
	"[::1]"
]);
/**
* The public origin of this site, e.g. `https://example.com`. Use it for
* absolute URLs that leave the app — sitemap `<loc>`, canonical links, `og:url`.
*
* The scheme comes from the hostname because the request cannot report it: TLS
* terminates at the proxy, so `request.url` and `X-Forwarded-Proto` both say
* `http` even for a visitor who arrived over HTTPS. Trusting either publishes
* `http://` URLs that only redirect, which search engines index as a second,
* duplicate site. Every host this app is reachable on serves HTTPS except a
* local `npm run start`, which is where the `curl` checks in the SEO skill run.
*
* `Host` carries the public domain, and only the origin is read, so the `.data`
* suffix React Router adds to `request.url` on client navigations does not
* matter.
*/
var siteOrigin = (request) => {
	const { host, hostname } = new URL(request.url);
	return `${LOCAL_HOSTNAMES.has(hostname) ? "http" : "https"}://${host}`;
};
function HorizonsPreviewScripts() {
	useEffect(() => {
		window.__horizonsHydrated = true;
		window.dispatchEvent(new Event("horizons:hydrated"));
		import("./_virtual_horizons-runtime-DDCd-mNj.js");
	}, []);
	return null;
}
// src/root.tsx
var root_exports = /* @__PURE__ */ __exportAll({
	ErrorBoundary: () => ErrorBoundary,
	Layout: () => Layout,
	default: () => root_default,
	headers: () => headers,
	links: () => links,
	loader: () => loader$4
});
var links = () => [
	{
		rel: "stylesheet",
		href: src_default,
		precedence: "default"
	},
	{
		rel: "icon",
		href: "/favicon.svg",
		type: "image/svg+xml"
	},
	{
		rel: "preconnect",
		href: "https://fonts.googleapis.com"
	},
	{
		rel: "preconnect",
		href: "https://fonts.gstatic.com",
		crossOrigin: "anonymous"
	},
	{
		rel: "stylesheet",
		href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Montserrat:wght@400;500;600;700;800&display=swap"
	}
];
/**
* Publishes the site's public origin, which `seo()` reads to build canonical and
* `og:url` tags, and advertises the sitemap to crawlers that read response
* headers rather than HTML.
*
* A `meta` export can only reach server data through `matches`, and the `headers`
* export cannot see loader data at all, so both have to travel this way.
*/
function loader$4({ request }) {
	const origin = siteOrigin(request);
	return data({ origin }, { headers: { Link: `<${origin}/sitemap.xml>; rel="sitemap"; type="application/xml"` } });
}
/**
* A page route that exports `headers` replaces this one, so merge `parentHeaders`
* there rather than returning only that route's own headers.
*/
function headers({ loaderHeaders }) {
	return loaderHeaders;
}
function Layout({ children }) {
	return /* @__PURE__ */ jsxs("html", {
		lang: "es-MX",
		suppressHydrationWarning: true,
		children: [/* @__PURE__ */ jsxs("head", { children: [
			/* @__PURE__ */ jsx("meta", { charSet: "utf-8" }),
			/* @__PURE__ */ jsx("meta", {
				name: "viewport",
				content: "width=device-width, initial-scale=1"
			}),
			/* @__PURE__ */ jsx(Meta, {}),
			/* @__PURE__ */ jsx(Links, {}),
			/* @__PURE__ */ jsx(HorizonsPreviewScripts, {})
		] }), /* @__PURE__ */ jsxs("body", {
			suppressHydrationWarning: true,
			children: [
				/* @__PURE__ */ jsx("div", {
					id: "root",
					children
				}),
				/* @__PURE__ */ jsx(ScrollRestoration, {}),
				/* @__PURE__ */ jsx(Scripts, {})
			]
		})]
	});
}
var root_default = UNSAFE_withComponentProps(function App() {
	return /* @__PURE__ */ jsxs(Fragment, { children: [
		/* @__PURE__ */ jsx(SiteHeader, {}),
		/* @__PURE__ */ jsx(Outlet, {}),
		/* @__PURE__ */ jsx(SiteFooter, {})
	] });
});
var ErrorBoundary = UNSAFE_withErrorBoundaryProps(function ErrorBoundary({ error }) {
	let message = "Algo salió mal";
	let details = "Ocurrió un error inesperado.";
	if (isRouteErrorResponse(error)) {
		message = error.status === 404 ? "Página no encontrada" : "Error";
		details = error.status === 404 ? "No se pudo encontrar la página solicitada." : error.statusText || details;
	}
	return /* @__PURE__ */ jsxs("main", { children: [
		/* @__PURE__ */ jsx("h1", { children: message }),
		/* @__PURE__ */ jsx("p", { children: details }),
		null
	] });
});
// src/lib/seo.ts
var ROOT_ROUTE_ID = "root";
/** The site's public origin, as published by the root loader. */
var siteOriginFrom = (matches) => {
	return (matches.find((match) => match?.id === ROOT_ROUTE_ID)?.loaderData)?.origin ?? "";
};
var absoluteUrl = (origin, target) => {
	if (/^https?:\/\//.test(target)) return target;
	return `${origin}${target.startsWith("/") ? target : `/${target}`}`;
};
function seo({ matches, location }, input) {
	const origin = siteOriginFrom(matches);
	const canonical = absoluteUrl(origin, input.path ?? location.pathname);
	const imageUrl = input.image ? absoluteUrl(origin, input.image) : "";
	const tags = [
		{ title: input.title },
		{
			name: "description",
			content: input.description
		},
		{
			property: "og:title",
			content: input.title
		},
		{
			property: "og:description",
			content: input.description
		},
		{
			property: "og:type",
			content: input.type ?? "website"
		},
		{
			name: "twitter:card",
			content: imageUrl ? "summary_large_image" : "summary"
		},
		{
			name: "twitter:title",
			content: input.title
		},
		{
			name: "twitter:description",
			content: input.description
		}
	];
	if (origin) tags.push({
		tagName: "link",
		rel: "canonical",
		href: canonical
	}, {
		property: "og:url",
		content: canonical
	});
	if (imageUrl) tags.push({
		property: "og:image",
		content: imageUrl
	}, {
		name: "twitter:image",
		content: imageUrl
	});
	if (input.noindex) tags.push({
		name: "robots",
		content: "noindex"
	});
	for (const block of [input.jsonLd ?? []].flat()) tags.push({ "script:ld+json": block });
	return tags;
}
// src/data/roof-types.ts
var ROOF_TYPES = [
	{
		key: "concrete",
		name: "Azotea de concreto",
		rc: .9,
		color: "#8a8a7a",
		note: "Superficie lisa e impermeable: entrega casi toda el agua que cae."
	},
	{
		key: "metal",
		name: "Lámina metálica",
		rc: .95,
		color: "#9aa4ad",
		note: "La más lisa y rápida de escurrir: aprovecha hasta el 95% de la lluvia."
	},
	{
		key: "clay",
		name: "Teja de barro",
		rc: .82,
		color: "#b56a3a",
		note: "La porosidad y las juntas retienen parte del agua; capta algo menos."
	},
	{
		key: "cobblestone",
		name: "Plaza empedrada",
		rc: .85,
		color: "#7a6b5a",
		note: "Las juntas absorben algo de agua; escurrimiento intermedio."
	},
	{
		key: "asphalt",
		name: "Asfalto / pavimento",
		rc: .8,
		color: "#4a4a4a",
		note: "Textura rugosa y porosidad: capta un poco menos que el concreto."
	},
	{
		key: "green",
		name: "Techo verde (jardín)",
		rc: .4,
		color: "#5a8a3a",
		note: "El sustrato absorbe y evapora gran parte del agua: capta muy poco."
	},
	{
		key: "custom",
		name: "Personalizado",
		rc: .88,
		color: "#4a5e2e",
		note: "Ajusta el coeficiente de escurrimiento a mano en el Modo experto."
	}
];
/** Busca un tipo de techo por su clave; devuelve el concreto por defecto. */
function getRoofType(key) {
	return ROOF_TYPES.find((r) => r.key === key) ?? ROOF_TYPES[0];
}
var ROOF_SHAPES = [
	{
		key: "pitched",
		name: "Inclinado (dos aguas)",
		rcMult: 1,
		note: "Techo a dos vertientes: el agua escurre rápido hacia las canaletas. Caso de referencia."
	},
	{
		key: "flat",
		name: "Plano",
		rcMult: .96,
		note: "Techo plano: el agua puede estancarse y evaporarse un poco; capta algo menos."
	},
	{
		key: "single",
		name: "Una vertiente",
		rcMult: .99,
		note: "Techo de una sola pendiente: escurre hacia un solo lado; casi tan eficiente como el de dos aguas."
	},
	{
		key: "pyramid",
		name: "Cuatro aguas",
		rcMult: 1.01,
		note: "Techo piramidal (cuatro vertientes): desagua muy rápido en todas direcciones; capta ligeramente más."
	}
];
/** Busca una forma de techo por su clave; devuelve la inclinada por defecto. */
function getRoofShape(key) {
	return ROOF_SHAPES.find((s) => s.key === key) ?? ROOF_SHAPES[0];
}
// src/lib/simulation.ts
/**
* PluviaDecide UAEMéx — motor de cálculo del simulador probabilístico de
* captación pluvial. JavaScript puro, sin dependencias externas.
*
* Toda la física y la economía del proyecto viven aquí:
*  - `cost()`        → función de costo semicontinua del tanque (USD).
*  - `simulate()`    → Monte Carlo de 500 años + balance diario + estadística.
*  - `representativeYear()` → un solo año "típico" para animaciones y gráficas.
*  - `monthlyData()` → agregación mensual del año representativo.
*
* Las gráficas, la escena animada, el modo fácil y los mapas de decisión
* consumen estas mismas funciones, de modo que todo en la página es coherente.
*/
/**
* Factor orográfico ilustrativo: cuánto aumenta la lluvia por cada 1000 m de
* altitud sobre el nivel del mar. La lluvia NO cae igual en todo el territorio:
* las zonas altas (sierras, mesetas) reciben más precipitación por el ascenso
* forzado del aire húmedo (efecto orográfico). Este coeficiente (8% por
* 1000 m) es un supuesto simplificado y transparente, NO una medición real;
* sirve para que la altitud influya en el resultado de forma identificable.
*/
var ALTITUDE_FACTOR = .08;
/**
* Lluvia efectiva tras aplicar el ajuste por altitud (efecto orográfico).
*   rain_efectiva = rain · (1 + ALTITUDE_FACTOR · altitud / 1000)
* Con altitud = 0 m (nivel del mar) no hay ajuste, por lo que se conservan
* intactos los valores del caso de estudio (Fonseca et al., 2023).
*/
function effectiveRain(rain, altitude) {
	return rain * (1 + ALTITUDE_FACTOR * Math.max(0, Number.isFinite(altitude) ? altitude : 0) / 1e3);
}
/** Valores por defecto del caso de estudio (Fonseca et al., 2023).
*  Altitud = 0 m (nivel del mar) para no alterar la referencia del artículo. */
var defaults = {
	rain: 1259,
	deviation: 218,
	area: 1989.2,
	rc: .88,
	roofType: "concrete",
	roofShape: "pitched",
	demand: 5862,
	tank: 60,
	exchange: 18,
	tariff: 25,
	manual: 0,
	altitude: 0
};
/**
* Función de costo semicontinua del tanque, en USD.
*   C(S) = 12,462 + 33.3·S   si S < 81 m³
*   C(S) = 23,157 + 27.3·S   si S ≥ 81 m³
* Hay un salto (discontinuidad) en S = 81 m³ que el simulador marca en las
* gráficas de elasticidad y eficiencia.
*/
var cost = (s) => s < 81 ? 12462 + 33.3 * s : 23157 + 27.3 * s;
/**
* Motor principal: Monte Carlo de 500 años.
*
* Pasos:
*  1. Generador pseudoaleatorio lineal congruencial (LCG) con semilla fija 2026,
*     de modo que los resultados sean reproducibles.
*  2. Por cada año: lluvia anual ~ Normal(μ, σ) truncada en ≥ 300 mm (Box-Muller).
*  3. Reparte la lluvia anual en 365 días: cada día llueve con probabilidad 0.45
*     y la profundidad es exponencial; luego se reescala para que la suma diaria
*     coincida con el total anual muestreado.
*  4. Captación diaria: q_i = rc · máx(0, d_i − 1) · A / 1000  (el "−1" es el
*     primer desecho de 1 mm; A/1000 convierte mm·m² → m³).
*  5. Balance diario: s_i = mín(S, máx(0, s_{i−1} + q_i − D_i));
*     déficit Def_i = máx(0, D_i − (q_i + s_{i−1})).
*  6. Eficiencia anual: Y = 1 − ΣDef_i / ΣD_i.
*  7. Estadística: media, desviación, cuantiles 15/50/85 (seco/medio/húmedo),
*     ajuste Beta por momentos, curva de optimización y elasticidad.
*/
/**
* Coeficiente de escurrimiento efectivo: combina el material (rc) con la forma
* del techo (rcMult). La forma por defecto (`pitched`) tiene rcMult = 1.00, así
* que los resultados del caso de estudio se conservan intactos si no se cambia.
*   rc_efectivo = rc_material · rcMult_forma
*/
function effectiveRc(rc, roofShape) {
	const mult = getRoofShape(roofShape).rcMult;
	return Math.max(0, Math.min(1, rc * mult));
}
function simulate(p) {
	const rain = effectiveRain(p.rain, p.altitude);
	const rc = effectiveRc(p.rc, p.roofShape);
	let seed = 2026;
	const rand = () => {
		seed = Math.imul(1664525, seed) + 1013904223 >>> 0;
		return (seed + .5) / 4294967296;
	};
	const years = [];
	for (let y = 0; y < 500; y++) {
		const annual = Math.max(300, rain + p.deviation * Math.sqrt(-2 * Math.log(rand())) * Math.cos(2 * Math.PI * rand()));
		const days = Array.from({ length: 365 }, () => rand() < .45 ? -Math.log(rand()) : 0);
		const sum = days.reduce((a, b) => a + b, 0);
		years.push(days.map((d) => rc * Math.max(0, d * annual / (sum || 1) - 1) * (p.area / 1e3)));
	}
	/**
	* Evalúa la eficiencia anual Y para un tamaño de tanque S dado, recorriendo
	* el balance diario de cada uno de los 500 años. Devuelve el arreglo de 500
	* eficiencias (sin ordenar).
	*/
	const evaluate = (s) => years.map((days) => {
		let stored = 0;
		let deficit = 0;
		const demand = p.demand / 365;
		for (const q of days) {
			deficit += Math.max(0, demand - q - stored);
			stored = Math.min(s, Math.max(0, stored + q - demand));
		}
		return Math.max(0, 1 - deficit / p.demand);
	});
	const values = evaluate(p.tank).sort((a, b) => a - b);
	const mean = values.reduce((a, b) => a + b, 0) / 500;
	const variance = values.reduce((a, b) => a + (b - mean) ** 2, 0) / 500;
	const quantile = (q) => {
		const i = q * 499;
		return values[Math.floor(i)] * (1 - i % 1) + values[Math.ceil(i)] * (i % 1);
	};
	const curve = Array.from({ length: 40 }, (_, i) => {
		const s = (i + 1) * 5;
		return {
			s,
			y: evaluate(s).reduce((a, b) => a + b, 0) / 500,
			c: cost(s),
			e: NaN
		};
	});
	for (let i = 1; i < curve.length; i++) {
		const a = curve[i - 1];
		const b = curve[i];
		b.e = a.y > 0 ? (b.y - a.y) / a.y / ((b.c - a.c) / a.c) : NaN;
	}
	const optimum = curve.find((v) => Number.isFinite(v.e) && v.e <= 1)?.s;
	const nearby = curve[Math.max(1, Math.min(39, Math.round(p.tank / 5) - 1))];
	const investment = p.manual > 0 ? p.manual : cost(p.tank) * p.exchange;
	const saving = mean * p.demand * p.tariff;
	const payback = saving > 0 ? investment / saving : Infinity;
	const factor = variance > 0 ? mean * (1 - mean) / variance - 1 : NaN;
	const alpha = factor > 0 ? mean * factor : NaN;
	const beta = factor > 0 ? (1 - mean) * factor : NaN;
	return {
		values,
		mean,
		sd: Math.sqrt(variance),
		dry: quantile(.15),
		median: quantile(.5),
		wet: quantile(.85),
		alpha,
		beta,
		curve,
		optimum,
		elasticity: nearby.e,
		investment,
		saving,
		payback,
		effectiveRain: rain
	};
}
/** Formatea una fracción 0–1 como porcentaje con un decimal. */
var percent = (n) => (n * 100).toFixed(1) + "%";
/** Formatea un monto en pesos mexicanos (MXN) sin decimales. */
var money = (n) => new Intl.NumberFormat("es-MX", {
	style: "currency",
	currency: "MXN",
	maximumFractionDigits: 0
}).format(n);
/**
* Año representativo: un solo año sintético usando la lluvia media (sin
* desviación) y la misma semilla 2026. Sirve para animar la escena y dibujar
* las gráficas diarias/mensuales con valores "típicos" coherentes con el motor.
*/
function representativeYear(p) {
	const effRain = effectiveRain(p.rain, p.altitude);
	const rc = effectiveRc(p.rc, p.roofShape);
	let seed = 2026;
	const rand = () => {
		seed = Math.imul(1664525, seed) + 1013904223 >>> 0;
		return (seed + .5) / 4294967296;
	};
	const annual = Math.max(300, effRain);
	const raw = Array.from({ length: 365 }, () => rand() < .45 ? -Math.log(rand()) : 0);
	const sum = raw.reduce((a, b) => a + b, 0) || 1;
	const rain = raw.map((d) => d * annual / sum);
	const demand = p.demand / 365;
	const out = [];
	let stored = 0;
	for (let i = 0; i < 365; i++) {
		const q = rc * Math.max(0, rain[i] - 1) * (p.area / 1e3);
		const avail = stored + q;
		const deficit = Math.max(0, demand - avail);
		const after = Math.max(0, avail - demand);
		const overflow = Math.max(0, after - p.tank);
		stored = Math.min(p.tank, after);
		out.push({
			day: i + 1,
			rain: rain[i],
			capture: q,
			demand,
			stored,
			deficit,
			overflow
		});
	}
	return out;
}
/**
* Agrega el año representativo en 12 meses: captado, demandado y lluvia total.
* Usa los días reales de cada mes (año no bisiesto: febrero = 28 días).
*/
function monthlyData(p) {
	const days = representativeYear(p);
	const names = [
		"Ene",
		"Feb",
		"Mar",
		"Abr",
		"May",
		"Jun",
		"Jul",
		"Ago",
		"Sep",
		"Oct",
		"Nov",
		"Dic"
	];
	const dim = [
		31,
		28,
		31,
		30,
		31,
		30,
		31,
		31,
		30,
		31,
		30,
		31
	];
	const months = names.map((n) => ({
		m: n,
		captured: 0,
		demanded: 0,
		rain: 0
	}));
	let mi = 0;
	let dc = 0;
	for (const d of days) {
		months[mi].captured += d.capture;
		months[mi].demanded += d.demand;
		months[mi].rain += d.rain;
		dc++;
		if (dc >= dim[mi]) {
			dc = 0;
			mi++;
		}
	}
	return months;
}
// src/components/animated-number.tsx
function AnimatedNumber({ value, format = "number", suffix = "" }) {
	const ref = useRef(null);
	const display = (n) => format === "money" ? money(n) : format === "percent" ? percent(n) : new Intl.NumberFormat("es-MX", { maximumFractionDigits: 0 }).format(n);
	useEffect(() => {
		const element = ref.current;
		if (!element || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
		let frame = 0;
		let start;
		const formatValue = (n) => format === "money" ? money(n) : format === "percent" ? percent(n) : new Intl.NumberFormat("es-MX", { maximumFractionDigits: 0 }).format(n);
		const tick = (time) => {
			start ??= time;
			const progress = Math.min(1, (time - start) / 450);
			element.textContent = formatValue(value * (1 - (1 - progress) ** 3)) + suffix;
			if (progress < 1) frame = requestAnimationFrame(tick);
		};
		frame = requestAnimationFrame(tick);
		return () => cancelAnimationFrame(frame);
	}, [
		value,
		format,
		suffix
	]);
	return /* @__PURE__ */ jsxs("span", {
		ref,
		children: [display(value), suffix]
	});
}
// src/components/home/hero.tsx
var HERO_IMAGE = "https://images.hostinger.com/d834a7ac-0133-441e-a91f-661a991b4c0f/640659a3-04c1-4590-9411-43a0703a499c.png";
var HERO_SRCSET = "https://images.hostinger.com/d834a7ac-0133-441e-a91f-661a991b4c0f/640659a3-04c1-4590-9411-43a0703a499c.png?width=375 375w, https://images.hostinger.com/d834a7ac-0133-441e-a91f-661a991b4c0f/640659a3-04c1-4590-9411-43a0703a499c.png?width=768 768w, https://images.hostinger.com/d834a7ac-0133-441e-a91f-661a991b4c0f/640659a3-04c1-4590-9411-43a0703a499c.png?width=1024 1024w, https://images.hostinger.com/d834a7ac-0133-441e-a91f-661a991b4c0f/640659a3-04c1-4590-9411-43a0703a499c.png?width=1600 1600w, https://images.hostinger.com/d834a7ac-0133-441e-a91f-661a991b4c0f/640659a3-04c1-4590-9411-43a0703a499c.png 1920w";
function Hero() {
	return /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsxs("section", {
		className: "hero editorial-hero editorial-hero-fullbleed",
		id: "inicio",
		children: [
			/* @__PURE__ */ jsx("img", {
				className: "editorial-hero-image",
				src: HERO_IMAGE,
				srcSet: HERO_SRCSET,
				sizes: "100vw",
				alt: "Sistema de captación de lluvia junto a una casa, visto a través de ventanas",
				fetchPriority: "high"
			}),
			/* @__PURE__ */ jsx("div", {
				className: "editorial-hero-shade",
				"aria-hidden": "true"
			}),
			/* @__PURE__ */ jsxs("div", {
				className: "editorial-hero-content",
				children: [
					/* @__PURE__ */ jsx("p", {
						className: "editorial-kicker",
						children: "Ciencia abierta · Agua para el futuro"
					}),
					/* @__PURE__ */ jsxs("h1", { children: [
						"Decide con evidencia",
						/* @__PURE__ */ jsx("br", {}),
						"cuánta agua de lluvia",
						/* @__PURE__ */ jsx("br", {}),
						"puedes captar."
					] }),
					/* @__PURE__ */ jsx("p", {
						className: "editorial-intro",
						children: "Explora la viabilidad de la captación pluvial y descubre cómo cada gota puede transformar nuestras decisiones."
					}),
					/* @__PURE__ */ jsxs("a", {
						className: "editorial-button",
						href: "#simulador",
						children: ["Explorar el simulador ", /* @__PURE__ */ jsx(ArrowDown, { size: 15 })]
					})
				]
			}),
			/* @__PURE__ */ jsxs("div", {
				className: "editorial-bottom",
				children: [
					/* @__PURE__ */ jsx("span", {
						className: "editorial-index",
						children: "01 / PLUVIADECIDE UAEMéx"
					}),
					/* @__PURE__ */ jsxs("div", {
						className: "editorial-stats",
						"aria-label": "Datos del caso de estudio",
						children: [
							/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsxs("strong", { children: [
								/* @__PURE__ */ jsx(AnimatedNumber, { value: 1259 }),
								" ",
								/* @__PURE__ */ jsx("small", { children: "mm" })
							] }), /* @__PURE__ */ jsx("span", { children: "Lluvia media anual" })] }),
							/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsxs("strong", { children: [/* @__PURE__ */ jsx(AnimatedNumber, { value: 96 }), /* @__PURE__ */ jsx("small", { children: "%" })] }), /* @__PURE__ */ jsx("span", { children: "Demanda en sanitarios" })] }),
							/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsxs("strong", { children: [/* @__PURE__ */ jsx(AnimatedNumber, { value: 53 }), /* @__PURE__ */ jsx("small", { children: "%" })] }), /* @__PURE__ */ jsx("span", { children: "Menos tamaño con optimización" })] })
						]
					}),
					/* @__PURE__ */ jsxs("a", {
						href: "#reto",
						className: "editorial-scroll",
						children: ["Descubre más ", /* @__PURE__ */ jsx(ArrowDown, { size: 14 })]
					})
				]
			})
		]
	}), /* @__PURE__ */ jsxs("section", {
		id: "reto",
		className: "section challenge",
		children: [/* @__PURE__ */ jsxs("div", { children: [
			/* @__PURE__ */ jsx("span", {
				className: "eyebrow",
				children: "02 / EL PROBLEMA"
			}),
			/* @__PURE__ */ jsxs("h2", { children: [
				"La lluvia no ocurre",
				/* @__PURE__ */ jsx("br", {}),
				"en promedios."
			] }),
			/* @__PURE__ */ jsx("p", { children: "Decidir con promedios de lluvia y balances simples puede llevar a tanques sobredimensionados o insuficientes. La variabilidad importa, tanto como el costo." })
		] }), /* @__PURE__ */ jsxs("blockquote", { children: [/* @__PURE__ */ jsx("span", { children: "LA PREGUNTA RETO" }), "¿Cómo podríamos integrar datos climáticos, de demanda, almacenamiento y costos en una herramienta probabilística accesible, de manera que los responsables de infraestructura universitaria y municipal tomen mejores decisiones?"] })]
	})] });
}
// src/components/tilt-card.tsx
/**
* TiltCard — envoltorio que da un efecto 3D de inclinación siguiendo el cursor
* (perspectiva CSS). Respeta `prefers-reduced-motion` y dispositivos táctiles
* (en táctil solo aplica una elevación suave, sin seguimiento del puntero).
* Es puramente decorativo: no altera el contenido ni la interactividad de los
* hijos, que siguen siendo totalmente accesibles.
*/
function TiltCard({ children, className = "", max = 8, scale = 1.02, glare = true }) {
	const ref = useRef(null);
	const [style, setStyle] = useState({});
	const [glareStyle, setGlareStyle] = useState({ opacity: 0 });
	const [active, setActive] = useState(false);
	const onMove = useCallback((e) => {
		const el = ref.current;
		if (!el) return;
		if (e.pointerType === "touch") return;
		const r = el.getBoundingClientRect();
		const px = (e.clientX - r.left) / r.width;
		const py = (e.clientY - r.top) / r.height;
		const rx = (.5 - py) * max * 2;
		const ry = (px - .5) * max * 2;
		setStyle({ transform: `perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) scale(${scale})` });
		if (glare) setGlareStyle({
			opacity: .18,
			background: `radial-gradient(circle at ${(px * 100).toFixed(0)}% ${(py * 100).toFixed(0)}%, rgba(255,255,255,0.55), transparent 55%)`
		});
	}, [
		max,
		scale,
		glare
	]);
	const reset = useCallback(() => {
		setStyle({ transform: "perspective(900px) rotateX(0) rotateY(0) scale(1)" });
		setGlareStyle({ opacity: 0 });
		setActive(false);
	}, []);
	return /* @__PURE__ */ jsxs("div", {
		ref,
		className: `tilt-card ${active ? "tilt-active" : ""} ${className}`,
		style,
		onPointerMove: onMove,
		onPointerEnter: () => setActive(true),
		onPointerLeave: reset,
		children: [children, glare && /* @__PURE__ */ jsx("span", {
			className: "tilt-glare",
			style: glareStyle,
			"aria-hidden": "true"
		})]
	});
}
// src/components/reveal.tsx
/**
* Reveal — envoltorio que añade una entrada 3D al hacer scroll usando
* IntersectionObserver. Añade la clase `in` cuando el elemento entra en viewport.
* Respeta prefers-reduced-motion (la CSS ya lo neutraliza).
*/
function Reveal({ children, className = "", delay = 0 }) {
	const ref = useRef(null);
	const [shown, setShown] = useState(false);
	useEffect(() => {
		const el = ref.current;
		if (!el) return;
		const io = new IntersectionObserver((entries) => {
			if (entries[0]?.isIntersecting) {
				setShown(true);
				io.disconnect();
			}
		}, {
			threshold: .12,
			rootMargin: "0px 0px -8% 0px"
		});
		io.observe(el);
		return () => io.disconnect();
	}, []);
	return /* @__PURE__ */ jsx("div", {
		ref,
		className: `reveal-3d ${shown ? "in" : ""} ${className}`,
		style: delay ? { transitionDelay: `${delay}ms` } : void 0,
		children
	});
}
// src/components/home/context.tsx
/**
* Sección "¿Por qué captar lluvia?" — banda visual de contexto con fotografía.
* Se coloca entre el reto y el simulador para dar peso visual al propósito del
* proyecto antes de la herramienta interactiva. No realiza cálculos.
*/
var ROOFTOP_IMG = "https://images.hostinger.com/d834a7ac-0133-441e-a91f-661a991b4c0f/7b6b15fb-deb3-4a7a-aad9-1a9ca22d9cc8.png";
var ROOFTOP_SRCSET = "https://images.hostinger.com/d834a7ac-0133-441e-a91f-661a991b4c0f/7b6b15fb-deb3-4a7a-aad9-1a9ca22d9cc8.png?width=375 375w, https://images.hostinger.com/d834a7ac-0133-441e-a91f-661a991b4c0f/7b6b15fb-deb3-4a7a-aad9-1a9ca22d9cc8.png?width=768 768w, https://images.hostinger.com/d834a7ac-0133-441e-a91f-661a991b4c0f/7b6b15fb-deb3-4a7a-aad9-1a9ca22d9cc8.png?width=1024 1024w, https://images.hostinger.com/d834a7ac-0133-441e-a91f-661a991b4c0f/7b6b15fb-deb3-4a7a-aad9-1a9ca22d9cc8.png 1344w";
var ISO_IMG = "https://images.hostinger.com/d834a7ac-0133-441e-a91f-661a991b4c0f/d551a48e-111f-4bce-aa17-52250ac9c5dd.png";
var ISO_SRCSET = "https://images.hostinger.com/d834a7ac-0133-441e-a91f-661a991b4c0f/d551a48e-111f-4bce-aa17-52250ac9c5dd.png?width=375 375w, https://images.hostinger.com/d834a7ac-0133-441e-a91f-661a991b4c0f/d551a48e-111f-4bce-aa17-52250ac9c5dd.png?width=768 768w, https://images.hostinger.com/d834a7ac-0133-441e-a91f-661a991b4c0f/d551a48e-111f-4bce-aa17-52250ac9c5dd.png 1216w";
var BENEFITS = [
	{
		icon: Droplets,
		title: "Seguridad hídrica",
		text: "Cada metro cúbico de lluvia captado es un metro cúbico que no se extrae del acuífero ni de la red pública."
	},
	{
		icon: Coins,
		title: "Ahorro económico",
		text: "El agua de lluvia cubre usos no potables —sanitarios, riego, lavado— y reduce la factura de servicios."
	},
	{
		icon: Leaf,
		title: "Sustentabilidad",
		text: "Aprovecha un recurso que cae de forma gratuita sobre techos y patios, reduciendo la huella hídrica."
	},
	{
		icon: ShieldCheck,
		title: "Resiliencia climática",
		text: "Un tanque bien dimensionado amortigua los años secos y los eventos de lluvia intensa."
	}
];
function Context() {
	return /* @__PURE__ */ jsxs("section", {
		id: "por-que",
		className: "section context-section",
		children: [/* @__PURE__ */ jsxs(Reveal, {
			className: "context-media-reveal",
			children: [/* @__PURE__ */ jsx(TiltCard, {
				max: 7,
				scale: 1.02,
				className: "context-tilt",
				children: /* @__PURE__ */ jsxs("div", {
					className: "context-media",
					children: [/* @__PURE__ */ jsx("img", {
						src: ROOFTOP_IMG,
						srcSet: ROOFTOP_SRCSET,
						sizes: "(min-width: 1024px) 50vw, 100vw",
						alt: "Sistema de captación pluvial en la azotea de un edificio universitario: canaletas y bajantes que conducen el agua de lluvia hacia un tanque de almacenamiento verde.",
						loading: "lazy",
						className: "context-photo"
					}), /* @__PURE__ */ jsxs("div", {
						className: "context-badge",
						children: [/* @__PURE__ */ jsx("span", { children: "Estado de México" }), /* @__PURE__ */ jsx("strong", { children: "Captación pluvial real" })]
					})]
				})
			}), /* @__PURE__ */ jsx("img", {
				src: ISO_IMG,
				srcSet: ISO_SRCSET,
				sizes: "(min-width: 1024px) 22vw, 40vw",
				alt: "Ilustración 3D isométrica de una casa con sistema de captación pluvial: techo verde, canaletas y tanque translúcido.",
				loading: "lazy",
				className: "context-iso"
			})]
		}), /* @__PURE__ */ jsxs("div", {
			className: "context-copy",
			children: [
				/* @__PURE__ */ jsx("span", {
					className: "eyebrow",
					children: "02.5 / ¿POR QUÉ CAPTAR LLUVIA?"
				}),
				/* @__PURE__ */ jsx("h2", { children: "Cada gota cuenta. Cada decisión, también." }),
				/* @__PURE__ */ jsx("p", { children: "La captación de lluvia es una estrategia sencilla y comprobada: el agua que cae sobre techos y azoteas se conduce por canaletas hacia un tanque, y de ahí se destina a usos no potables. Decidir bien el tamaño del tanque —ni demasiado grande ni demasiado chico— es justo lo que este simulador ayuda a explorar." }),
				/* @__PURE__ */ jsx("div", {
					className: "benefits-grid",
					children: BENEFITS.map((b) => /* @__PURE__ */ jsxs("article", { children: [
						/* @__PURE__ */ jsx(b.icon, { size: 22 }),
						/* @__PURE__ */ jsx("strong", { children: b.title }),
						/* @__PURE__ */ jsx("p", { children: b.text })
					] }, b.title))
				})
			]
		})]
	});
}
// src/components/home/charts.tsx
function Charts({ r, p }) {
	const w = 560, h = 230, x = (s) => 45 + s / 200 * 490;
	const line = (elastic) => {
		const max = elastic ? Math.max(2, ...r.curve.filter((v) => Number.isFinite(v.e)).map((v) => Math.min(6, v.e))) : 1;
		const y = (v) => 190 - v / max * 160;
		return /* @__PURE__ */ jsxs("svg", {
			viewBox: `0 0 ${w} ${h}`,
			role: "img",
			"aria-label": elastic ? "Elasticidad frente a capacidad del tanque" : "Eficiencia frente a capacidad del tanque",
			children: [
				/* @__PURE__ */ jsx("path", {
					d: "M45 25V190H535",
					className: "axis"
				}),
				[
					0,
					max / 2,
					max
				].map((v) => /* @__PURE__ */ jsxs("g", { children: [/* @__PURE__ */ jsx("path", {
					d: `M45 ${y(v)}H535`,
					className: "gridline"
				}), /* @__PURE__ */ jsx("text", {
					x: "38",
					y: y(v) + 4,
					textAnchor: "end",
					children: elastic ? v.toFixed(1) : percent(v)
				})] }, v)),
				elastic && /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsx("path", {
					d: `M45 ${y(1)}H535`,
					className: "threshold"
				}), /* @__PURE__ */ jsx("text", {
					x: "480",
					y: y(1) - 7,
					children: "e = 1"
				})] }),
				/* @__PURE__ */ jsx("path", {
					d: `M${x(81)} 25V190`,
					className: "threshold"
				}),
				/* @__PURE__ */ jsx("text", {
					x: x(81) + 5,
					y: "32",
					children: "81 m³"
				}),
				/* @__PURE__ */ jsx("polyline", {
					fill: "none",
					stroke: "#0E5A8A",
					strokeWidth: "3",
					points: r.curve.filter((v) => !elastic || Number.isFinite(v.e)).map((v) => `${x(v.s)},${y(elastic ? Math.min(max, v.e) : v.y)}`).join(" ")
				}),
				elastic && r.optimum && (() => {
					const opt = r.curve.find((v) => v.s === r.optimum);
					return opt && Number.isFinite(opt.e) ? /* @__PURE__ */ jsxs("g", { children: [/* @__PURE__ */ jsx("text", {
						x: x(opt.s),
						y: y(Math.min(max, opt.e)) - 12,
						textAnchor: "middle",
						fontSize: "16",
						fill: "#12A5BB",
						children: "★"
					}), /* @__PURE__ */ jsx("text", {
						x: x(opt.s),
						y: y(Math.min(max, opt.e)) - 24,
						textAnchor: "middle",
						fontSize: "8",
						fill: "#0B7A93",
						fontWeight: "700",
						children: "Recomendado"
					})] }) : null;
				})(),
				/* @__PURE__ */ jsx("path", {
					d: `M${x(p.tank)} 40V190`,
					stroke: "#12A5BB",
					strokeWidth: "2"
				}),
				/* @__PURE__ */ jsxs("text", {
					x: Math.min(450, x(p.tank) + 5),
					y: "55",
					children: [
						"Elegido: ",
						p.tank,
						" m³"
					]
				}),
				[
					0,
					50,
					100,
					150,
					200
				].map((v) => /* @__PURE__ */ jsx("text", {
					x: x(v),
					y: "210",
					textAnchor: "middle",
					children: v
				}, v)),
				/* @__PURE__ */ jsx("text", {
					x: "280",
					y: "229",
					textAnchor: "middle",
					children: "Capacidad del tanque (m³)"
				})
			]
		});
	};
	const bins = Array.from({ length: 20 }, (_, i) => r.values.filter((v) => Math.min(19, Math.floor(v * 20)) === i).length);
	const max = Math.max(1, ...bins);
	return /* @__PURE__ */ jsxs("section", {
		id: "resultados",
		className: "section",
		children: [/* @__PURE__ */ jsxs("div", {
			className: "section-heading",
			children: [
				/* @__PURE__ */ jsx("span", {
					className: "eyebrow",
					children: "04 / EVIDENCIA VISUAL"
				}),
				/* @__PURE__ */ jsx("h2", { children: "Del tamaño del tanque a la decisión." }),
				/* @__PURE__ */ jsx("p", { children: "Mismos 500 años sintéticos para cada capacidad: una comparación controlada." })
			]
		}), /* @__PURE__ */ jsxs("div", {
			className: "charts",
			children: [
				/* @__PURE__ */ jsxs("article", { children: [/* @__PURE__ */ jsx("h3", { children: "Eficiencia vs. almacenamiento" }), line(false)] }),
				/* @__PURE__ */ jsxs("article", { children: [/* @__PURE__ */ jsx("h3", { children: "Elasticidad costo–eficiencia" }), line(true)] }),
				/* @__PURE__ */ jsxs("article", {
					className: "histogram",
					children: [
						/* @__PURE__ */ jsx("h3", { children: "Distribución de eficiencia anual" }),
						/* @__PURE__ */ jsxs("svg", {
							viewBox: "0 0 560 230",
							role: "img",
							"aria-label": "Histograma de 500 eficiencias anuales",
							children: [
								/* @__PURE__ */ jsx("path", {
									d: "M45 25V190H535",
									className: "axis"
								}),
								/* @__PURE__ */ jsx("rect", {
									x: "45",
									y: "25",
									width: r.dry * 490,
									height: "165",
									fill: "#b03c32",
									opacity: "0.06"
								}),
								/* @__PURE__ */ jsx("rect", {
									x: 45 + r.dry * 490,
									y: "25",
									width: (r.wet - r.dry) * 490,
									height: "165",
									fill: "#12A5BB",
									opacity: "0.08"
								}),
								/* @__PURE__ */ jsx("rect", {
									x: 45 + r.wet * 490,
									y: "25",
									width: (1 - r.wet) * 490,
									height: "165",
									fill: "#0E5A8A",
									opacity: "0.06"
								}),
								bins.map((n, i) => /* @__PURE__ */ jsx("rect", {
									x: 45 + i * 24.5,
									y: 190 - n / max * 155,
									width: "22",
									height: n / max * 155,
									fill: "#0E5A8A",
									opacity: ".7"
								}, i)),
								[
									r.dry,
									r.median,
									r.wet
								].map((v, i) => /* @__PURE__ */ jsxs("g", { children: [/* @__PURE__ */ jsx("path", {
									d: `M${45 + v * 490} 25V190`,
									stroke: i === 1 ? "#0E5A8A" : "#12A5BB",
									strokeWidth: "2",
									strokeDasharray: "4 3"
								}), /* @__PURE__ */ jsxs("text", {
									x: 45 + v * 490,
									y: 17 + i * 14,
									textAnchor: "middle",
									children: [
										"P",
										[
											15,
											50,
											85
										][i],
										": ",
										percent(v)
									]
								})] }, i)),
								[
									0,
									.25,
									.5,
									.75,
									1
								].map((v) => /* @__PURE__ */ jsx("text", {
									x: 45 + v * 490,
									y: "211",
									textAnchor: "middle",
									children: percent(v)
								}, v)),
								/* @__PURE__ */ jsx("text", {
									x: "280",
									y: "230",
									textAnchor: "middle",
									children: "Eficiencia volumétrica · frecuencia de años"
								})
							]
						}),
						/* @__PURE__ */ jsx("p", { children: "Seco P15 · medio P50 · húmedo P85. No representan pronósticos climáticos." })
					]
				})
			]
		})]
	});
}
// src/components/home/water-scene.tsx
/**
* Escena animada "¿Cómo se junta el agua?" (sección 02.5).
* Ilustra el año representativo del motor (representativeYear) con SVG animado:
* techo escalado por la superficie de captación, lluvia según el día, flujo por la
* canaleta/bajante, nivel del tanque = s_i/S real, desbordamiento y consumo.
* No recalcula la física; solo la dibuja a partir de los DayPoint del motor.
*/
var MONTHS$1 = [
	"Ene",
	"Feb",
	"Mar",
	"Abr",
	"May",
	"Jun",
	"Jul",
	"Ago",
	"Sep",
	"Oct",
	"Nov",
	"Dic"
];
var DIM$1 = [
	31,
	28,
	31,
	30,
	31,
	30,
	31,
	31,
	30,
	31,
	30,
	31,
	30
];
var lerp = (a, b, t) => a + (b - a) * t;
var lerpColor = (c1, c2, t) => `rgb(${Math.round(lerp(c1[0], c2[0], t))},${Math.round(lerp(c1[1], c2[1], t))},${Math.round(lerp(c1[2], c2[2], t))})`;
var CLOUD_LIGHT = [
	238,
	242,
	245
];
var CLOUD_DARK = [
	104,
	116,
	132
];
function monthIndex(day) {
	let c = 0;
	for (let i = 0; i < 12; i++) {
		c += DIM$1[i];
		if (day < c) return i;
	}
	return 11;
}
/**
* Dibuja el techo según la FORMA elegida (plano, dos aguas, una vertiente,
* cuatro aguas). El color viene del MATERIAL (roof.color). Cada forma tiene su
* propia geometría y un sombreado para dar volumen. No afecta a la física: el
* rc efectivo ya se calculó en el motor; aquí solo se ilustra.
*/
function RoofGraphic({ shape, color, roofLeft, roofRight, cx, roofPeakY, roofW }) {
	const shade = "#00000026";
	const ridgeW = roofW * .2;
	if (shape === "flat") return /* @__PURE__ */ jsxs("g", { children: [
		/* @__PURE__ */ jsx("rect", {
			x: roofLeft - 6,
			y: 206,
			width: roofW + 12,
			height: 16,
			rx: 2,
			fill: color,
			stroke: "#0E5A8A",
			strokeWidth: 2
		}),
		/* @__PURE__ */ jsx("rect", {
			x: roofLeft - 6,
			y: 206,
			width: roofW + 12,
			height: 5,
			fill: shade
		}),
		/* @__PURE__ */ jsx("ellipse", {
			cx,
			cy: 214,
			rx: roofW * .28,
			ry: 2.5,
			fill: "#5b86b3",
			opacity: .35
		})
	] });
	if (shape === "single") {
		const topY = roofPeakY + 14;
		return /* @__PURE__ */ jsxs("g", { children: [
			/* @__PURE__ */ jsx("polygon", {
				points: `${roofLeft},220 ${roofLeft},${topY} ${roofRight},${topY + 26} ${roofRight},220`,
				fill: color,
				stroke: "#0E5A8A",
				strokeWidth: 2
			}),
			[
				-.3,
				0,
				.3
			].map((t, i) => /* @__PURE__ */ jsx("line", {
				x1: roofLeft + roofW * (.15 + t * .7),
				y1: topY + 26 * (.15 + t * .7),
				x2: roofLeft + roofW * (.15 + t * .7),
				y2: 220,
				stroke: shade,
				strokeWidth: 1.4
			}, i)),
			/* @__PURE__ */ jsx("polygon", {
				points: `${roofLeft},220 ${roofLeft},${topY} ${roofLeft + 14},220`,
				fill: shade
			})
		] });
	}
	if (shape === "pyramid") {
		const ridgeY = roofPeakY + 8;
		return /* @__PURE__ */ jsxs("g", { children: [
			/* @__PURE__ */ jsx("polygon", {
				points: `${roofLeft},220 ${cx - ridgeW},${ridgeY} ${cx + ridgeW},${ridgeY} ${roofRight},220`,
				fill: color,
				stroke: "#0E5A8A",
				strokeWidth: 2
			}),
			/* @__PURE__ */ jsx("rect", {
				x: cx - ridgeW,
				y: ridgeY - 3,
				width: ridgeW * 2,
				height: 5,
				rx: 2,
				fill: shade
			}),
			/* @__PURE__ */ jsx("line", {
				x1: cx,
				y1: ridgeY,
				x2: cx,
				y2: 220,
				stroke: shade,
				strokeWidth: 1.2
			}),
			/* @__PURE__ */ jsx("line", {
				x1: roofLeft,
				y1: 220,
				x2: cx - ridgeW,
				y2: ridgeY,
				stroke: shade,
				strokeWidth: 1.2
			}),
			/* @__PURE__ */ jsx("line", {
				x1: roofRight,
				y1: 220,
				x2: cx + ridgeW,
				y2: ridgeY,
				stroke: shade,
				strokeWidth: 1.2
			})
		] });
	}
	return /* @__PURE__ */ jsxs("g", { children: [
		/* @__PURE__ */ jsx("polygon", {
			points: `${roofLeft},220 ${cx},${roofPeakY} ${roofRight},220`,
			fill: color,
			stroke: "#0E5A8A",
			strokeWidth: 2
		}),
		/* @__PURE__ */ jsx("polygon", {
			points: `${cx},${roofPeakY} ${roofRight},220 ${cx},220`,
			fill: shade
		}),
		[
			.25,
			.5,
			.75
		].map((t, i) => /* @__PURE__ */ jsx("line", {
			x1: roofLeft + roofW * t * .5,
			y1: 220 - (220 - roofPeakY) * t,
			x2: roofRight - roofW * t * .5,
			y2: 220 - (220 - roofPeakY) * t,
			stroke: "#00000018",
			strokeWidth: 1
		}, i))
	] });
}
function WaterScene({ p }) {
	const year = useMemo(() => representativeYear(p), [p]);
	const [day, setDay] = useState(0);
	const [playing, setPlaying] = useState(false);
	const [speed, setSpeed] = useState(1);
	const dayRef = useRef(0);
	useEffect(() => {
		dayRef.current = 0;
		setDay(0);
	}, [p]);
	useEffect(() => {
		if (!playing) return;
		const id = setInterval(() => {
			dayRef.current = Math.min(364, dayRef.current + 1);
			setDay(dayRef.current);
			if (dayRef.current >= 364) setPlaying(false);
		}, 140 / speed);
		return () => clearInterval(id);
	}, [playing, speed]);
	const d = year[day];
	const mi = monthIndex(day);
	const dayOfMonth = day - DIM$1.slice(0, mi).reduce((a, b) => a + b, 0) + 1;
	const roof = getRoofType(p.roofType);
	const houseW = Math.max(120, Math.min(260, 120 + (Math.log10(Math.max(10, p.area)) - 1) * 60));
	const roofW = houseW + 26;
	const roofH = 30 + houseW * .16;
	const cx = 250;
	const wallTop = 220;
	const wallH = 128;
	const wallLeft = cx - houseW / 2;
	const wallRight = cx + houseW / 2;
	const roofLeft = cx - roofW / 2;
	const roofRight = cx + roofW / 2;
	const roofPeakY = wallTop - roofH;
	const winW = Math.min(40, houseW * .24);
	const winH = 32;
	const winY = 240;
	const leftWinX = wallLeft + houseW * .13;
	const rightWinX = wallRight - houseW * .13 - winW;
	const doorW = 38;
	const doorX = cx - doorW / 2;
	const doorY = 264;
	const doorH = 76;
	const tankX = 470;
	const tankY = 174;
	const tankW = 150;
	const tankH = 162;
	const innerH = 154;
	const level = p.tank > 0 ? Math.max(0, Math.min(1, d.stored / p.tank)) : 0;
	const waterTopY = 332 - level * innerH;
	const dropCount = d.rain > 0 ? Math.min(50, Math.max(3, Math.round(d.rain * 4))) : 0;
	const dropDur = Math.max(.35, 1.1 - d.rain * .04);
	const cloudT = Math.min(1, d.rain / 14);
	const cloudFill = lerpColor(CLOUD_LIGHT, CLOUD_DARK, cloudT);
	const drops = useMemo(() => {
		let seed = 1337;
		const rand = () => {
			seed = seed * 1103515245 + 12345 & 2147483647;
			return seed / 2147483647;
		};
		return Array.from({ length: 50 }, () => ({
			x: 70 + rand() * 560,
			delay: rand(),
			len: 7 + rand() * 6
		}));
	}, []);
	const overflowing = d.overflow > .01;
	const networkUsed = d.deficit > .01 && d.stored < .01;
	const wavePath = useMemo(() => {
		let path = `M430 ${waterTopY}`;
		for (let i = 0; i <= 230; i += 4) path += ` L${430 + i} ${waterTopY + 4 * Math.sin(i * .28)}`;
		path += ` L660 336 L430 336 Z`;
		return path;
	}, [
		tankX,
		tankW,
		waterTopY,
		tankY,
		tankH
	]);
	const play = () => {
		if (dayRef.current >= 364) {
			dayRef.current = 0;
			setDay(0);
		}
		setPlaying((v) => !v);
	};
	return /* @__PURE__ */ jsxs("div", {
		className: "water-scene",
		children: [
			/* @__PURE__ */ jsx("div", {
				className: "scene-stage",
				children: /* @__PURE__ */ jsxs("svg", {
					viewBox: "0 0 780 420",
					role: "img",
					"aria-label": `Animación del día ${day + 1}: lluvia ${d.rain.toFixed(1)} mm, tanque ${d.stored.toFixed(1)} de ${p.tank} m³`,
					children: [
						/* @__PURE__ */ jsxs("defs", { children: [
							/* @__PURE__ */ jsxs("linearGradient", {
								id: "sky",
								x1: "0",
								y1: "0",
								x2: "0",
								y2: "1",
								children: [/* @__PURE__ */ jsx("stop", { stopColor: lerpColor([
									214,
									226,
									240
								], [
									150,
									162,
									182
								], cloudT) }), /* @__PURE__ */ jsx("stop", {
									offset: "1",
									stopColor: lerpColor([
										240,
										244,
										234
									], [
										205,
										212,
										200
									], cloudT)
								})]
							}),
							/* @__PURE__ */ jsxs("linearGradient", {
								id: "waterGrad",
								x1: "0",
								y1: "0",
								x2: "0",
								y2: "1",
								children: [/* @__PURE__ */ jsx("stop", {
									stopColor: "#5b86b3",
									stopOpacity: "0.85"
								}), /* @__PURE__ */ jsx("stop", {
									offset: "1",
									stopColor: "#0E5A8A",
									stopOpacity: "0.55"
								})]
							}),
							/* @__PURE__ */ jsxs("linearGradient", {
								id: "wallGrad",
								x1: "0",
								y1: "0",
								x2: "1",
								y2: "0",
								children: [/* @__PURE__ */ jsx("stop", { stopColor: "#fbf9f2" }), /* @__PURE__ */ jsx("stop", {
									offset: "1",
									stopColor: "#ece7d8"
								})]
							}),
							/* @__PURE__ */ jsxs("radialGradient", {
								id: "sun",
								cx: "50%",
								cy: "50%",
								r: "50%",
								children: [/* @__PURE__ */ jsx("stop", {
									stopColor: "#fff3cc",
									stopOpacity: "0.95"
								}), /* @__PURE__ */ jsx("stop", {
									offset: "1",
									stopColor: "#fff3cc",
									stopOpacity: "0"
								})]
							}),
							/* @__PURE__ */ jsx("clipPath", {
								id: "tankClip",
								children: /* @__PURE__ */ jsx("rect", {
									x: 474,
									y: 178,
									width: 142,
									height: 154,
									rx: "4"
								})
							})
						] }),
						/* @__PURE__ */ jsx("rect", {
							x: "0",
							y: "0",
							width: "780",
							height: "420",
							fill: "url(#sky)"
						}),
						/* @__PURE__ */ jsxs("g", {
							opacity: .35 + (1 - cloudT) * .5,
							children: [/* @__PURE__ */ jsx("circle", {
								cx: "640",
								cy: "66",
								r: "48",
								fill: "url(#sun)"
							}), /* @__PURE__ */ jsx("circle", {
								cx: "640",
								cy: "66",
								r: "17",
								fill: "#ffe9a8"
							})]
						}),
						/* @__PURE__ */ jsxs("g", {
							opacity: .4 + cloudT * .5,
							children: [
								/* @__PURE__ */ jsx("ellipse", {
									cx: "150",
									cy: "58",
									rx: "70",
									ry: "26",
									fill: cloudFill
								}),
								/* @__PURE__ */ jsx("ellipse", {
									cx: "200",
									cy: "50",
									rx: "55",
									ry: "22",
									fill: cloudFill
								}),
								/* @__PURE__ */ jsx("ellipse", {
									cx: "110",
									cy: "66",
									rx: "42",
									ry: "18",
									fill: cloudFill
								})
							]
						}),
						drops.slice(0, dropCount).map((drop, i) => /* @__PURE__ */ jsx("line", {
							x1: drop.x,
							y1: 36,
							x2: drop.x - 2,
							y2: 36 + drop.len,
							className: "raindrop",
							stroke: "#6fa3d8",
							strokeWidth: "1.6",
							strokeLinecap: "round",
							style: {
								animationDuration: `${dropDur}s`,
								animationDelay: `-${drop.delay * dropDur}s`
							}
						}, i)),
						/* @__PURE__ */ jsx("rect", {
							x: "0",
							y: "342",
							width: "780",
							height: "78",
							fill: "#cdd9bd"
						}),
						/* @__PURE__ */ jsx("path", {
							d: "M0 342 H780",
							stroke: "#9fb089",
							strokeWidth: "2"
						}),
						[
							40,
							120,
							300,
							360,
							520,
							620,
							700
						].map((x, i) => /* @__PURE__ */ jsx("path", {
							d: `M${x} 346 q3 -6 6 0 q3 -6 6 0`,
							stroke: "#7d9466",
							strokeWidth: "2",
							fill: "none"
						}, i)),
						/* @__PURE__ */ jsx("circle", {
							cx: wallLeft - 16,
							cy: "335",
							r: "14",
							fill: "#6f8a55"
						}),
						/* @__PURE__ */ jsx("circle", {
							cx: wallLeft - 4,
							cy: "332",
							r: "11",
							fill: "#7d9a5e"
						}),
						/* @__PURE__ */ jsx("rect", {
							x: wallLeft,
							y: wallTop,
							width: houseW,
							height: wallH,
							fill: "url(#wallGrad)",
							stroke: "#0E5A8A",
							strokeWidth: "2"
						}),
						/* @__PURE__ */ jsx("rect", {
							x: wallRight - 22,
							y: wallTop,
							width: "22",
							height: wallH,
							fill: "#0000000d"
						}),
						/* @__PURE__ */ jsx("rect", {
							x: wallLeft - 3,
							y: "328",
							width: houseW + 6,
							height: "16",
							fill: "#6B8290"
						}),
						/* @__PURE__ */ jsx("rect", {
							x: wallLeft - 3,
							y: "328",
							width: houseW + 6,
							height: "3.5",
							fill: "#00000022"
						}),
						/* @__PURE__ */ jsxs("g", {
							stroke: "#0E5A8A",
							strokeWidth: "1.5",
							children: [
								/* @__PURE__ */ jsx("rect", {
									x: leftWinX,
									y: winY,
									width: winW,
									height: winH,
									fill: "#B9D3E0"
								}),
								/* @__PURE__ */ jsx("line", {
									x1: leftWinX + winW / 2,
									y1: winY,
									x2: leftWinX + winW / 2,
									y2: 272
								}),
								/* @__PURE__ */ jsx("line", {
									x1: leftWinX,
									y1: 256,
									x2: leftWinX + winW,
									y2: 256
								}),
								/* @__PURE__ */ jsx("rect", {
									x: rightWinX,
									y: winY,
									width: winW,
									height: winH,
									fill: "#B9D3E0"
								}),
								/* @__PURE__ */ jsx("line", {
									x1: rightWinX + winW / 2,
									y1: winY,
									x2: rightWinX + winW / 2,
									y2: 272
								}),
								/* @__PURE__ */ jsx("line", {
									x1: rightWinX,
									y1: 256,
									x2: rightWinX + winW,
									y2: 256
								})
							]
						}),
						/* @__PURE__ */ jsx("rect", {
							x: leftWinX - 3,
							y: 237,
							width: winW + 6,
							height: "4",
							fill: "#0E5A8A"
						}),
						/* @__PURE__ */ jsx("rect", {
							x: leftWinX - 3,
							y: 271,
							width: winW + 6,
							height: "5",
							rx: "1.5",
							fill: "#6B8290"
						}),
						/* @__PURE__ */ jsx("rect", {
							x: rightWinX - 3,
							y: 237,
							width: winW + 6,
							height: "4",
							fill: "#0E5A8A"
						}),
						/* @__PURE__ */ jsx("rect", {
							x: rightWinX - 3,
							y: 271,
							width: winW + 6,
							height: "5",
							rx: "1.5",
							fill: "#6B8290"
						}),
						/* @__PURE__ */ jsx("rect", {
							x: doorX,
							y: doorY,
							width: doorW,
							height: doorH,
							fill: "#cdb98a",
							stroke: "#0E5A8A",
							strokeWidth: "1.5"
						}),
						/* @__PURE__ */ jsx("circle", {
							cx: 261,
							cy: 302,
							r: "2",
							fill: "#0E5A8A"
						}),
						/* @__PURE__ */ jsx("rect", {
							x: 227,
							y: "342",
							width: 46,
							height: "5",
							fill: "#6B8290"
						}),
						/* @__PURE__ */ jsx(RoofGraphic, {
							shape: p.roofShape,
							color: roof.color,
							roofLeft,
							roofRight,
							cx,
							roofPeakY,
							roofW
						}),
						/* @__PURE__ */ jsx("rect", {
							x: roofLeft,
							y: "216",
							width: roofW,
							height: "7",
							fill: "#6B8290",
							rx: "2"
						}),
						/* @__PURE__ */ jsx("rect", {
							x: roofLeft,
							y: "216",
							width: roofW,
							height: "2.5",
							fill: "#00000022"
						}),
						/* @__PURE__ */ jsx("rect", {
							x: roofRight + 4,
							y: "220",
							width: "9",
							height: "92",
							fill: "#5B7185"
						}),
						/* @__PURE__ */ jsx("rect", {
							x: roofRight + 4,
							y: "220",
							width: "3",
							height: "92",
							fill: "#00000022"
						}),
						/* @__PURE__ */ jsx("rect", {
							x: roofRight + 4,
							y: "308",
							width: tankX - roofRight - 4,
							height: "9",
							fill: "#5B7185"
						}),
						d.rain > 0 && /* @__PURE__ */ jsx("line", {
							x1: roofRight + 8.5,
							y1: "222",
							x2: roofRight + 8.5,
							y2: "312",
							stroke: "#5b86b3",
							strokeWidth: "4",
							strokeLinecap: "round",
							strokeDasharray: "6 10",
							className: "pipeflow"
						}),
						/* @__PURE__ */ jsx("rect", {
							x: 460,
							y: "336",
							width: 170,
							height: "10",
							rx: "3",
							fill: "#6B8290"
						}),
						/* @__PURE__ */ jsx("rect", {
							x: 460,
							y: "336",
							width: 170,
							height: "3",
							fill: "#00000026"
						}),
						/* @__PURE__ */ jsx("rect", {
							x: tankX,
							y: tankY,
							width: tankW,
							height: tankH,
							rx: "8",
							fill: "rgba(255,255,255,0.35)",
							stroke: "#0E5A8A",
							strokeWidth: "3"
						}),
						/* @__PURE__ */ jsx("rect", {
							x: 476,
							y: 180,
							width: "6",
							height: 150,
							rx: "3",
							fill: "#ffffff",
							opacity: "0.25"
						}),
						/* @__PURE__ */ jsx("g", {
							clipPath: "url(#tankClip)",
							children: /* @__PURE__ */ jsx("path", {
								d: wavePath,
								fill: "url(#waterGrad)",
								className: "wavemotion"
							})
						}),
						/* @__PURE__ */ jsx("line", {
							x1: 614,
							y1: 182,
							x2: 614,
							y2: 328,
							stroke: "#0E5A8A",
							strokeOpacity: "0.3",
							strokeWidth: "1"
						}),
						/* @__PURE__ */ jsxs("text", {
							x: 545,
							y: 249,
							textAnchor: "middle",
							fill: "#0E5A8A",
							fontSize: "15",
							fontWeight: "700",
							fontFamily: "Montserrat",
							children: [d.stored.toFixed(1), " m³"]
						}),
						/* @__PURE__ */ jsxs("text", {
							x: 545,
							y: 267,
							textAnchor: "middle",
							fill: "#54707E",
							fontSize: "11",
							children: [
								"de ",
								p.tank,
								" m³"
							]
						}),
						overflowing && /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsx("path", {
							d: `M620 180 q14 8 18 22 q-10 -4 -16 -2`,
							fill: "#5b86b3",
							opacity: "0.8",
							className: "spill"
						}), /* @__PURE__ */ jsxs("g", {
							transform: `translate(616, 152)`,
							children: [/* @__PURE__ */ jsx("rect", {
								x: "-58",
								y: "0",
								width: "60",
								height: "16",
								rx: "8",
								fill: "#b03c32"
							}), /* @__PURE__ */ jsx("text", {
								x: "-28",
								y: "11",
								textAnchor: "middle",
								fill: "#fff",
								fontSize: "9",
								fontWeight: "700",
								children: "Se desperdicia"
							})]
						})] }),
						/* @__PURE__ */ jsx("rect", {
							x: 614,
							y: "316",
							width: "92",
							height: "9",
							rx: "2",
							fill: "#5B7185"
						}),
						/* @__PURE__ */ jsx("rect", {
							x: 614,
							y: "316",
							width: "92",
							height: "2.5",
							fill: "#00000022"
						}),
						/* @__PURE__ */ jsxs("g", {
							transform: `translate(702,296)`,
							children: [
								/* @__PURE__ */ jsx("rect", {
									x: "-4",
									y: "42",
									width: "48",
									height: "6",
									rx: "1.5",
									fill: "#6B8290"
								}),
								/* @__PURE__ */ jsx("rect", {
									x: "-4",
									y: "42",
									width: "48",
									height: "2",
									fill: "#00000022"
								}),
								/* @__PURE__ */ jsx("rect", {
									x: "0",
									y: "4",
									width: "40",
									height: "40",
									rx: "5",
									fill: networkUsed ? "#f3d6d2" : "#E3EEF2",
									stroke: "#0E5A8A",
									strokeWidth: "1.5"
								}),
								/* @__PURE__ */ jsx("rect", {
									x: "0",
									y: "4",
									width: "40",
									height: "11",
									rx: "5",
									fill: networkUsed ? "#e8b8b2" : "#D6E6EE"
								}),
								/* @__PURE__ */ jsx("ellipse", {
									cx: "20",
									cy: "15",
									rx: "14",
									ry: "5",
									fill: networkUsed ? "#b03c32" : "#9fc4d6",
									stroke: "#0E5A8A",
									strokeWidth: "1.2"
								}),
								/* @__PURE__ */ jsx("rect", {
									x: "17",
									y: "-6",
									width: "6",
									height: "11",
									rx: "2",
									fill: "#5B7185"
								}),
								/* @__PURE__ */ jsx("path", {
									d: "M20 -2 q-6 -2 -9 -9",
									fill: "none",
									stroke: networkUsed ? "#b03c32" : "#5b86b3",
									strokeWidth: "2",
									className: d.rain > 0 || level > .02 ? "pipeflow-stroke" : ""
								})
							]
						}),
						networkUsed && /* @__PURE__ */ jsxs("g", { children: [/* @__PURE__ */ jsx("rect", {
							x: 704,
							y: "276",
							width: "68",
							height: "16",
							rx: "8",
							fill: "#b03c32"
						}), /* @__PURE__ */ jsx("text", {
							x: 738,
							y: "287",
							textAnchor: "middle",
							fill: "#fff",
							fontSize: "9",
							fontWeight: "700",
							children: "Red pública"
						})] })
					]
				})
			}),
			/* @__PURE__ */ jsxs("div", {
				className: "scene-controls",
				children: [
					/* @__PURE__ */ jsxs("button", {
						className: "scene-btn primary",
						onClick: play,
						"aria-label": playing ? "Pausar" : "Reproducir año",
						children: [playing ? /* @__PURE__ */ jsx(Pause, { size: 20 }) : /* @__PURE__ */ jsx(Play, { size: 20 }), playing ? "Pausar" : "Reproducir año"]
					}),
					/* @__PURE__ */ jsxs("button", {
						className: "scene-btn",
						onClick: () => setSpeed((s) => s === 1 ? 5 : s === 5 ? 20 : 1),
						"aria-label": "Cambiar velocidad",
						children: [
							/* @__PURE__ */ jsx(FastForward, { size: 18 }),
							" Velocidad x",
							speed
						]
					}),
					/* @__PURE__ */ jsxs("div", {
						className: "scene-day",
						children: [/* @__PURE__ */ jsxs("span", {
							className: "scene-date",
							children: [
								/* @__PURE__ */ jsx(CloudRain, { size: 15 }),
								" Día ",
								day + 1,
								" · ",
								MONTHS$1[mi],
								" ",
								dayOfMonth
							]
						}), /* @__PURE__ */ jsx("input", {
							type: "range",
							min: "0",
							max: "364",
							value: day,
							onChange: (e) => {
								const n = Number(e.target.value);
								dayRef.current = n;
								setDay(n);
							},
							"aria-label": "Día del año"
						})]
					})
				]
			}),
			/* @__PURE__ */ jsx("div", {
				className: "month-bar",
				"aria-hidden": "true",
				children: MONTHS$1.map((m, i) => /* @__PURE__ */ jsx("span", {
					className: i === mi ? "month-cell active" : "month-cell",
					children: m
				}, m))
			}),
			/* @__PURE__ */ jsxs("div", {
				className: "scene-legend",
				children: [
					/* @__PURE__ */ jsxs("span", { children: [
						/* @__PURE__ */ jsx("i", { className: "dot rain" }),
						" Lluvia diaria ",
						d.rain.toFixed(1),
						" mm"
					] }),
					/* @__PURE__ */ jsxs("span", { children: [
						/* @__PURE__ */ jsx("i", { className: "dot capture" }),
						" Captado ",
						d.capture.toFixed(1),
						" m³"
					] }),
					/* @__PURE__ */ jsxs("span", { children: [
						/* @__PURE__ */ jsx("i", { className: "dot demand" }),
						" Demanda ",
						d.demand.toFixed(1),
						" m³"
					] }),
					/* @__PURE__ */ jsxs("span", { children: [
						/* @__PURE__ */ jsx("i", { className: "dot stored" }),
						" Tanque ",
						percent(level)
					] })
				]
			})
		]
	});
}
function ClimateCompare({ base, current }) {
	const rb = useMemo(() => simulate(base), [base]);
	const rc = useMemo(() => simulate(current), [current]);
	const baseOverflow = useMemo(() => representativeYear(base).reduce((a, d) => a + d.overflow, 0), [base]);
	const curOverflow = useMemo(() => representativeYear(current).reduce((a, d) => a + d.overflow, 0), [current]);
	const baseCaptured = rb.mean * base.demand;
	const curCaptured = rc.mean * current.demand;
	const rows = [
		{
			label: "Eficiencia media",
			a: rb.mean,
			b: rc.mean,
			fmt: percent
		},
		{
			label: "Agua captada al año",
			a: baseCaptured,
			b: curCaptured,
			fmt: (n) => `${n.toFixed(0)} m³`
		},
		{
			label: "Agua desbordada",
			a: baseOverflow,
			b: curOverflow,
			fmt: (n) => `${n.toFixed(0)} m³`
		},
		{
			label: "Ahorro anual",
			a: rb.saving,
			b: rc.saving,
			fmt: money
		}
	];
	return /* @__PURE__ */ jsxs("div", {
		className: "climate-compare",
		children: [/* @__PURE__ */ jsx("h3", { children: "Antes vs. Ahora" }), /* @__PURE__ */ jsxs("div", {
			className: "compare-grid",
			children: [/* @__PURE__ */ jsxs("div", {
				className: "compare-head",
				children: [
					/* @__PURE__ */ jsx("span", { children: "Métrica" }),
					/* @__PURE__ */ jsx("span", { children: "Antes" }),
					/* @__PURE__ */ jsx("span", { children: "Ahora" })
				]
			}), rows.map((r) => {
				const up = r.b >= r.a;
				return /* @__PURE__ */ jsxs("div", {
					className: "compare-row",
					children: [
						/* @__PURE__ */ jsx("span", { children: r.label }),
						/* @__PURE__ */ jsx("span", { children: r.fmt(r.a) }),
						/* @__PURE__ */ jsxs("span", {
							className: up ? "positive" : "negative",
							children: [
								r.fmt(r.b),
								" ",
								up ? "▲" : "▼"
							]
						})
					]
				}, r.label);
			})]
		})]
	});
}
function SceneSection({ p, setP }) {
	const [climate, setClimate] = useState(0);
	const adjRain = Math.max(300, Math.round(p.rain * (1 + climate / 100)));
	const sceneInputs = useMemo(() => ({
		...p,
		rain: adjRain
	}), [p, adjRain]);
	const roof = getRoofType(p.roofType);
	const shape = getRoofShape(p.roofShape);
	const effRc = roof.rc * shape.rcMult;
	return /* @__PURE__ */ jsxs("section", {
		id: "escena",
		className: "section scene-section",
		children: [
			/* @__PURE__ */ jsxs("div", {
				className: "section-heading",
				children: [
					/* @__PURE__ */ jsx("span", {
						className: "eyebrow",
						children: "02.5 / ¿CÓMO SE JUNTA EL AGUA?"
					}),
					/* @__PURE__ */ jsx("h2", { children: "Mira cómo la lluvia llena tu tanque." }),
					/* @__PURE__ */ jsx("p", { children: "Una animación del año representativo de la simulación: el techo, la canaleta, el tanque y el consumo se mueven con los mismos datos del simulador." })
				]
			}),
			/* @__PURE__ */ jsxs("div", {
				className: "scene-context-bar",
				children: [/* @__PURE__ */ jsxs("div", {
					className: "scene-roof-picker",
					children: [
						/* @__PURE__ */ jsxs("label", { children: [/* @__PURE__ */ jsxs("span", { children: [/* @__PURE__ */ jsx(Home, { size: 14 }), " Tipo de techo"] }), /* @__PURE__ */ jsxs("small", { children: [
							roof.name,
							" · rc = ",
							effRc.toFixed(2),
							" ",
							shape.rcMult !== 1 ? `(forma ×${shape.rcMult.toFixed(2)})` : ""
						] })] }),
						/* @__PURE__ */ jsx("div", {
							className: "roof-chips",
							children: ROOF_TYPES.map((r) => /* @__PURE__ */ jsxs("button", {
								className: p.roofType === r.key ? "roof-chip active" : "roof-chip",
								onClick: () => setP((prev) => ({
									...prev,
									roofType: r.key,
									rc: r.rc
								})),
								title: r.note,
								children: [/* @__PURE__ */ jsx("i", { style: { background: r.color } }), r.name]
							}, r.key))
						}),
						/* @__PURE__ */ jsxs("div", {
							className: "roof-material",
							children: [
								/* @__PURE__ */ jsxs("span", {
									className: "easy-sublabel",
									children: [/* @__PURE__ */ jsx(Shapes, { size: 13 }), " Forma del techo"]
								}),
								/* @__PURE__ */ jsx("div", {
									className: "roof-chips",
									children: ROOF_SHAPES.map((s) => /* @__PURE__ */ jsx("button", {
										className: p.roofShape === s.key ? "roof-chip active" : "roof-chip",
										onClick: () => setP((prev) => ({
											...prev,
											roofShape: s.key
										})),
										title: s.note,
										children: s.name
									}, s.key))
								}),
								/* @__PURE__ */ jsx("p", {
									className: "scene-alt-note",
									children: "La forma cambia cómo se dibuja el techo y, en menor medida, el escurrimiento: un techo plano pierde un poco de agua por estancamiento."
								})
							]
						})
					]
				}), /* @__PURE__ */ jsxs("div", {
					className: "scene-alt-picker",
					children: [
						/* @__PURE__ */ jsxs("label", {
							htmlFor: "scene-alt",
							children: [/* @__PURE__ */ jsxs("span", { children: [/* @__PURE__ */ jsx(Mountain, { size: 14 }), " Altitud sobre el nivel del mar"] }), /* @__PURE__ */ jsxs("small", { children: [
								p.altitude.toLocaleString("es-MX"),
								" m · lluvia efectiva ",
								Math.round(p.rain * (1 + .08 * Math.max(0, p.altitude) / 1e3)),
								" mm"
							] })]
						}),
						/* @__PURE__ */ jsx("input", {
							id: "scene-alt",
							type: "range",
							min: "0",
							max: "5000",
							step: "10",
							value: p.altitude,
							onChange: (e) => setP((prev) => ({
								...prev,
								altitude: Number(e.target.value)
							})),
							"aria-label": "Altitud sobre el nivel del mar"
						}),
						/* @__PURE__ */ jsx("p", {
							className: "scene-alt-note",
							children: "A mayor altitud, más lluvia por efecto orográfico (+8% por cada 1000 m)."
						})
					]
				})]
			}),
			/* @__PURE__ */ jsxs("div", {
				className: "climate-bar",
				children: [
					/* @__PURE__ */ jsxs("label", {
						htmlFor: "climate",
						children: [/* @__PURE__ */ jsx("span", { children: "¿Y si llueve más o menos?" }), /* @__PURE__ */ jsx("small", { children: climate > 0 ? `+${climate}% de lluvia` : climate < 0 ? `${climate}% de lluvia` : "Lluvia actual" })]
					}),
					/* @__PURE__ */ jsx("input", {
						id: "climate",
						type: "range",
						min: "-30",
						max: "50",
						step: "5",
						value: climate,
						onChange: (e) => setClimate(Number(e.target.value)),
						"aria-label": "Variación de lluvia por cambio climático"
					}),
					/* @__PURE__ */ jsx("button", {
						className: "climate-preset",
						onClick: () => setClimate(35),
						children: "Escenario cambio climático (+35%)"
					}),
					/* @__PURE__ */ jsx("button", {
						className: "climate-reset",
						onClick: () => setClimate(0),
						children: "Restablecer"
					})
				]
			}),
			/* @__PURE__ */ jsx(WaterScene, { p: sceneInputs }),
			/* @__PURE__ */ jsx(ClimateCompare, {
				base: p,
				current: sceneInputs
			})
		]
	});
}
// src/components/home/easy-mode.tsx
/**
* Modo fácil (sección 03): asistente de 4 pasos para personas sin formación técnica.
* Convierte respuestas cotidianas (techo, personas, usos, lluvia) en las mismas
* entradas del simulador. La demanda se estima con las fórmulas del artículo:
*  - Sanitarios: V_s = V_d · C · P · t_d  (V_d=4.85 L/descarga, C=2 descargas/día,
*    P=personas, t_d=365 días).
*  - Riego y lavado: valores por defecto razonables (editables en modo experto).
*/
var ROOFS = [
	{
		label: "Casa chica",
		area: 40,
		icon: Home
	},
	{
		label: "Casa mediana",
		area: 80,
		icon: Home
	},
	{
		label: "Casa grande",
		area: 150,
		icon: Home
	},
	{
		label: "Escuela o edificio",
		area: 600,
		icon: Home
	}
];
var RAINS = [
	{
		label: "Poca",
		value: 600
	},
	{
		label: "Media",
		value: 1e3
	},
	{
		label: "Mucha",
		value: 1500
	}
];
var ALTS = [
	{
		label: "Costa",
		value: 0
	},
	{
		label: "Valle",
		value: 1e3
	},
	{
		label: "Sierra",
		value: 2500
	}
];
var USES = [
	{
		key: "bano",
		label: "Baño (sanitarios)",
		icon: ShowerHead,
		m3: (people) => 9.7 * people * 365 / 1e3
	},
	{
		key: "regar",
		label: "Regar plantas",
		icon: Flower2,
		m3: () => 150
	},
	{
		key: "lavar",
		label: "Lavar patio o auto",
		icon: Car,
		m3: () => 200
	}
];
function EasyMode({ p, setP }) {
	const [people, setPeople] = useState(4);
	const [uses, setUses] = useState({
		bano: true,
		regar: false,
		lavar: false
	});
	const [roofArea, setRoofArea] = useState(80);
	const [customArea, setCustomArea] = useState("");
	const [rainChoice, setRainChoice] = useState(null);
	const [altitude, setAltitude] = useState(0);
	const [roofType, setRoofType] = useState("concrete");
	const area = customArea ? Math.max(10, Number(customArea)) : roofArea;
	const rain = rainChoice ?? p.rain;
	const demand = useMemo(() => {
		let total = 0;
		for (const u of USES) if (uses[u.key]) total += u.m3(people);
		return Math.max(1, Math.round(total));
	}, [uses, people]);
	const easyInputs = useMemo(() => ({
		...p,
		area,
		demand,
		rain,
		altitude,
		roofType,
		rc: getRoofType(roofType).rc,
		tank: 30
	}), [
		p,
		area,
		demand,
		rain,
		altitude,
		roofType
	]);
	const r = useMemo(() => simulate(easyInputs), [easyInputs]);
	const tankIdeal = r.optimum ?? 30;
	const capturedLiters = Math.round(r.mean * demand * 1e3);
	const garrafones = Math.round(capturedLiters / 20);
	const descargas = Math.round(capturedLiters / 4.85);
	const tankLiters = Math.round(tankIdeal * 1e3);
	const semaforo = r.mean > .6 ? {
		c: "verde",
		t: "Muy conveniente"
	} : r.mean > .3 ? {
		c: "amarillo",
		t: "Conveniente con cuidado"
	} : {
		c: "rojo",
		t: "Poco conveniente"
	};
	const apply = () => {
		setP((prev) => ({
			...prev,
			area,
			demand,
			rain,
			altitude,
			roofType,
			rc: getRoofType(roofType).rc,
			tank: tankIdeal
		}));
	};
	const toggleUse = (k) => setUses((u) => ({
		...u,
		[k]: !u[k]
	}));
	return /* @__PURE__ */ jsxs("div", {
		className: "easy-mode",
		children: [/* @__PURE__ */ jsxs("div", {
			className: "easy-steps",
			children: [
				/* @__PURE__ */ jsxs("div", {
					className: "easy-step",
					children: [
						/* @__PURE__ */ jsxs("h4", { children: [/* @__PURE__ */ jsx(Home, { size: 18 }), " 1. ¿Qué techo tienes?"] }),
						/* @__PURE__ */ jsx("div", {
							className: "roof-cards",
							children: ROOFS.map((r) => /* @__PURE__ */ jsxs("button", {
								className: roofArea === r.area && !customArea ? "roof-card active" : "roof-card",
								onClick: () => {
									setRoofArea(r.area);
									setCustomArea("");
								},
								children: [
									/* @__PURE__ */ jsx(r.icon, { size: 22 }),
									/* @__PURE__ */ jsx("strong", { children: r.label }),
									/* @__PURE__ */ jsxs("small", { children: [r.area, " m²"] })
								]
							}, r.area))
						}),
						/* @__PURE__ */ jsxs("label", {
							className: "custom-area",
							children: ["Escribir mis m²", /* @__PURE__ */ jsx("input", {
								type: "number",
								min: "10",
								max: "10000",
								placeholder: "80",
								value: customArea,
								onChange: (e) => setCustomArea(e.target.value)
							})]
						}),
						/* @__PURE__ */ jsxs("div", {
							className: "roof-material",
							children: [
								/* @__PURE__ */ jsx("span", {
									className: "easy-sublabel",
									children: "¿De qué material es tu techo?"
								}),
								/* @__PURE__ */ jsx("div", {
									className: "roof-chips",
									children: ROOF_TYPES.filter((r) => r.key !== "custom").map((r) => /* @__PURE__ */ jsxs("button", {
										className: roofType === r.key ? "roof-chip active" : "roof-chip",
										onClick: () => setRoofType(r.key),
										title: r.note,
										children: [/* @__PURE__ */ jsx("i", { style: { background: r.color } }), r.name]
									}, r.key))
								}),
								/* @__PURE__ */ jsx("p", {
									className: "easy-note",
									children: "El material cambia cuánta agua llega al tanque: la lámina metálica aprovecha más; el techo verde, mucho menos."
								})
							]
						})
					]
				}),
				/* @__PURE__ */ jsxs("div", {
					className: "easy-step",
					children: [/* @__PURE__ */ jsxs("h4", { children: [/* @__PURE__ */ jsx(Users, { size: 18 }), " 2. ¿Cuántas personas usan el agua?"] }), /* @__PURE__ */ jsxs("div", {
						className: "stepper",
						children: [
							/* @__PURE__ */ jsx("button", {
								onClick: () => setPeople((n) => Math.max(1, n - 1)),
								"aria-label": "Menos personas",
								children: "−"
							}),
							/* @__PURE__ */ jsx("span", {
								className: "stepper-value",
								children: people
							}),
							/* @__PURE__ */ jsx("button", {
								onClick: () => setPeople((n) => Math.min(500, n + 1)),
								"aria-label": "Más personas",
								children: "+"
							})
						]
					})]
				}),
				/* @__PURE__ */ jsxs("div", {
					className: "easy-step",
					children: [/* @__PURE__ */ jsxs("h4", { children: [/* @__PURE__ */ jsx(ShowerHead, { size: 18 }), " 3. ¿Para qué usarás el agua de lluvia?"] }), /* @__PURE__ */ jsx("div", {
						className: "use-cards",
						children: USES.map((u) => /* @__PURE__ */ jsxs("button", {
							className: uses[u.key] ? "use-card active" : "use-card",
							onClick: () => toggleUse(u.key),
							children: [
								/* @__PURE__ */ jsx(u.icon, { size: 20 }),
								/* @__PURE__ */ jsx("span", { children: u.label }),
								uses[u.key] && /* @__PURE__ */ jsx(Check, {
									size: 16,
									className: "check"
								})
							]
						}, u.key))
					})]
				}),
				/* @__PURE__ */ jsxs("div", {
					className: "easy-step",
					children: [/* @__PURE__ */ jsxs("h4", { children: [/* @__PURE__ */ jsx(CloudRain, { size: 18 }), " 4. ¿Cuánta lluvia hay en tu zona?"] }), /* @__PURE__ */ jsxs("div", {
						className: "rain-cards",
						children: [RAINS.map((r) => /* @__PURE__ */ jsxs("button", {
							className: rainChoice === r.value ? "rain-card active" : "rain-card",
							onClick: () => setRainChoice(r.value),
							children: [/* @__PURE__ */ jsx("strong", { children: r.label }), /* @__PURE__ */ jsxs("small", { children: [r.value, " mm"] })]
						}, r.value)), /* @__PURE__ */ jsxs("button", {
							className: rainChoice === null ? "rain-card active" : "rain-card",
							onClick: () => setRainChoice(null),
							children: [/* @__PURE__ */ jsx("strong", { children: "Caso de ejemplo" }), /* @__PURE__ */ jsxs("small", { children: [p.rain, " mm"] })]
						})]
					})]
				}),
				/* @__PURE__ */ jsxs("div", {
					className: "easy-step",
					children: [
						/* @__PURE__ */ jsxs("h4", { children: [/* @__PURE__ */ jsx(Mountain, { size: 18 }), " 5. ¿A qué altura estás?"] }),
						/* @__PURE__ */ jsx("div", {
							className: "rain-cards",
							children: ALTS.map((a) => /* @__PURE__ */ jsxs("button", {
								className: altitude === a.value ? "rain-card active" : "rain-card",
								onClick: () => setAltitude(a.value),
								children: [/* @__PURE__ */ jsx("strong", { children: a.label }), /* @__PURE__ */ jsxs("small", { children: [a.value, " m"] })]
							}, a.value))
						}),
						/* @__PURE__ */ jsx("p", {
							className: "easy-note",
							children: "La altura cambia cuánto llueve: en la sierra llueve más por efecto orográfico."
						})
					]
				})
			]
		}), /* @__PURE__ */ jsxs("div", {
			className: "easy-results",
			children: [
				/* @__PURE__ */ jsxs("div", {
					className: `semaforo ${semaforo.c}`,
					children: [/* @__PURE__ */ jsx("span", { className: "semaforo-light" }), /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("strong", { children: semaforo.t }), /* @__PURE__ */ jsxs("small", { children: ["Eficiencia media: ", percent(r.mean)] })] })]
				}),
				/* @__PURE__ */ jsxs("div", {
					className: "easy-equivalences",
					children: [
						/* @__PURE__ */ jsxs("p", {
							className: "easy-headline",
							children: [
								"Con tu techo de ",
								/* @__PURE__ */ jsxs("b", { children: [area, " m²"] }),
								" juntarías al año unos ",
								/* @__PURE__ */ jsxs("b", { children: [capturedLiters.toLocaleString("es-MX"), " litros"] }),
								"."
							]
						}),
						/* @__PURE__ */ jsxs("div", {
							className: "equiv-grid",
							children: [
								/* @__PURE__ */ jsxs("article", { children: [/* @__PURE__ */ jsx("span", { children: "Garrafones de 20 L" }), /* @__PURE__ */ jsx("strong", { children: /* @__PURE__ */ jsx(AnimatedNumber, { value: garrafones }) })] }),
								/* @__PURE__ */ jsxs("article", { children: [/* @__PURE__ */ jsx("span", { children: "Descargas de baño" }), /* @__PURE__ */ jsx("strong", { children: /* @__PURE__ */ jsx(AnimatedNumber, { value: descargas }) })] }),
								/* @__PURE__ */ jsxs("article", { children: [/* @__PURE__ */ jsx("span", { children: "Tanque ideal" }), /* @__PURE__ */ jsxs("strong", { children: [/* @__PURE__ */ jsx(AnimatedNumber, { value: tankLiters }), " L"] })] })
							]
						}),
						/* @__PURE__ */ jsxs("p", {
							className: "easy-note",
							children: [
								"Tu tanque ideal sería de unos ",
								/* @__PURE__ */ jsxs("b", { children: [tankIdeal, " m³"] }),
								" (",
								tankLiters.toLocaleString("es-MX"),
								" litros). Valores estimados a partir de tus respuestas; puedes afinarlos en el Modo experto."
							]
						})
					]
				}),
				/* @__PURE__ */ jsxs("div", {
					className: "easy-actions",
					children: [/* @__PURE__ */ jsx("button", {
						className: "gold-button",
						onClick: apply,
						children: "Usar estos valores en el simulador"
					}), /* @__PURE__ */ jsxs("button", {
						className: "reset",
						onClick: () => {
							setPeople(4);
							setUses({
								bano: true,
								regar: false,
								lavar: false
							});
							setRoofArea(80);
							setCustomArea("");
							setRainChoice(null);
							setAltitude(0);
							setRoofType("concrete");
						},
						children: [/* @__PURE__ */ jsx(RotateCcw, { size: 16 }), " Empezar de nuevo"]
					})]
				})
			]
		})]
	});
}
// src/components/home/extra-charts.tsx
/**
* Gráficas SVG adicionales (sección 04.5 / Más evidencia visual).
* Todas consumen el año representativo y los resultados del motor; no recalculan
* la física, solo la dibujan:
*  - DailyChart    → barras de lluvia diaria + línea del nivel del tanque (doble eje).
*  - MonthlyChart   → captado vs. demandado por mes.
*  - Gauge         → medidor semáforo de la eficiencia media (rojo/amarillo/verde).
*  - Donut         → proporción lluvia vs. red pública.
*  - RecoveryBar   → barra de recuperación de la inversión.
*/
function Tooltip({ label }) {
	return /* @__PURE__ */ jsx("title", { children: label });
}
function DailyChart({ p }) {
	const year = useMemo(() => representativeYear(p), [p]);
	const w = 560;
	const h = 240;
	const left = 40;
	const right = 520;
	const top = 20;
	const bottom = 200;
	const maxRain = Math.max(1, ...year.map((d) => d.rain));
	const bw = 480 / 365;
	const tankY = (v) => bottom - v / Math.max(1, p.tank) * 180;
	const rainH = (v) => v / maxRain * 180 * .7;
	const linePts = year.map((d, i) => `${left + i * bw + bw / 2},${tankY(d.stored)}`).join(" ");
	return /* @__PURE__ */ jsxs("article", {
		className: "extra-chart",
		children: [/* @__PURE__ */ jsx("h3", { children: "Lluvia diaria y nivel del tanque" }), /* @__PURE__ */ jsxs("svg", {
			viewBox: `0 0 ${w} ${h}`,
			role: "img",
			"aria-label": "Lluvia diaria y nivel del tanque a lo largo del año",
			children: [
				/* @__PURE__ */ jsx("path", {
					d: `M${left} ${top}V${bottom}H${right}`,
					className: "axis"
				}),
				/* @__PURE__ */ jsx("text", {
					x: 34,
					y: 26,
					textAnchor: "end",
					fontSize: "9",
					children: "lluvia"
				}),
				/* @__PURE__ */ jsx("text", {
					x: right,
					y: 26,
					textAnchor: "end",
					fontSize: "9",
					children: "tanque"
				}),
				year.map((d, i) => /* @__PURE__ */ jsx("g", { children: /* @__PURE__ */ jsx("rect", {
					x: left + i * bw,
					y: bottom - rainH(d.rain),
					width: Math.max(.6, 1.0150684931506848),
					height: rainH(d.rain),
					fill: "#6fa3d8",
					opacity: "0.6",
					children: /* @__PURE__ */ jsx(Tooltip, { label: `Día ${i + 1}: ${d.rain.toFixed(1)} mm` })
				}) }, i)),
				/* @__PURE__ */ jsx("polyline", {
					points: linePts,
					fill: "none",
					stroke: "#0E5A8A",
					strokeWidth: "2",
					children: /* @__PURE__ */ jsx(Tooltip, { label: "Nivel del tanque" })
				}),
				[
					0,
					.25,
					.5,
					.75,
					1
				].map((f) => /* @__PURE__ */ jsx("text", {
					x: 36,
					y: tankY(f * p.tank) + 3,
					textAnchor: "end",
					fontSize: "9",
					children: percent(f)
				}, f)),
				/* @__PURE__ */ jsx("text", {
					x: 280,
					y: 236,
					textAnchor: "middle",
					fontSize: "9",
					children: "Día del año"
				})
			]
		})]
	});
}
function MonthlyChart({ p }) {
	const months = useMemo(() => monthlyData(p), [p]);
	const w = 560;
	const h = 240;
	const left = 45;
	const right = 520;
	const top = 20;
	const bottom = 195;
	const max = Math.max(1, ...months.map((m) => Math.max(m.captured, m.demanded)));
	const bw = 475 / months.length;
	const barH = (v) => v / max * 175;
	return /* @__PURE__ */ jsxs("article", {
		className: "extra-chart",
		children: [/* @__PURE__ */ jsx("h3", { children: "Captado vs. demandado por mes" }), /* @__PURE__ */ jsxs("svg", {
			viewBox: `0 0 ${w} ${h}`,
			role: "img",
			"aria-label": "Agua captada y demandada por mes",
			children: [
				/* @__PURE__ */ jsx("path", {
					d: `M${left} ${top}V${bottom}H${right}`,
					className: "axis"
				}),
				months.map((m, i) => /* @__PURE__ */ jsxs("g", { children: [
					/* @__PURE__ */ jsx("rect", {
						x: left + i * bw + 2,
						y: bottom - barH(m.captured),
						width: bw / 2 - 3,
						height: barH(m.captured),
						fill: "#0E5A8A",
						opacity: "0.8",
						children: /* @__PURE__ */ jsx(Tooltip, { label: `${m.m}: captado ${m.captured.toFixed(0)} m³` })
					}),
					/* @__PURE__ */ jsx("rect", {
						x: left + i * bw + bw / 2 + 1,
						y: bottom - barH(m.demanded),
						width: bw / 2 - 3,
						height: barH(m.demanded),
						fill: "#E9A63C",
						opacity: "0.85",
						children: /* @__PURE__ */ jsx(Tooltip, { label: `${m.m}: demandado ${m.demanded.toFixed(0)} m³` })
					}),
					/* @__PURE__ */ jsx("text", {
						x: left + i * bw + bw / 2,
						y: 207,
						textAnchor: "middle",
						fontSize: "9",
						children: m.m
					})
				] }, m.m)),
				/* @__PURE__ */ jsx("text", {
					x: 565 / 2,
					y: 236,
					textAnchor: "middle",
					fontSize: "9",
					children: "Verde = captado · Dorado = demandado"
				})
			]
		})]
	});
}
function Gauge({ r }) {
	const value = r.mean;
	const cx = 150;
	const cy = 130;
	const radius = 95;
	const angle = Math.PI * (1 - value);
	const needleX = cx + radius * .82 * Math.cos(angle);
	const needleY = cy - radius * .82 * Math.sin(angle);
	const arc = (a0, a1, color) => {
		const x0 = cx + radius * Math.cos(a0);
		const y0 = cy - radius * Math.sin(a0);
		const x1 = cx + radius * Math.cos(a1);
		const y1 = cy - radius * Math.sin(a1);
		const large = a1 - a0 > Math.PI ? 1 : 0;
		return `M${x0} ${y0}A${radius} ${radius} 0 ${large} 1 ${x1} ${y1}`;
	};
	return /* @__PURE__ */ jsxs("article", {
		className: "extra-chart gauge-card",
		children: [/* @__PURE__ */ jsx("h3", { children: "Medidor de eficiencia" }), /* @__PURE__ */ jsxs("svg", {
			viewBox: "0 0 300 170",
			role: "img",
			"aria-label": `Eficiencia volumétrica: ${percent(value)}`,
			children: [
				/* @__PURE__ */ jsx("path", {
					d: arc(Math.PI, Math.PI * .7, ""),
					fill: "none",
					stroke: "#b03c32",
					strokeWidth: "16",
					strokeLinecap: "round"
				}),
				/* @__PURE__ */ jsx("path", {
					d: arc(Math.PI * .7, Math.PI * .4, ""),
					fill: "none",
					stroke: "#EAB308",
					strokeWidth: "16",
					strokeLinecap: "round"
				}),
				/* @__PURE__ */ jsx("path", {
					d: arc(Math.PI * .4, 0, ""),
					fill: "none",
					stroke: "#0E8A6D",
					strokeWidth: "16",
					strokeLinecap: "round"
				}),
				/* @__PURE__ */ jsx("line", {
					x1: cx,
					y1: cy,
					x2: needleX,
					y2: needleY,
					stroke: "#16323F",
					strokeWidth: "3",
					strokeLinecap: "round"
				}),
				/* @__PURE__ */ jsx("circle", {
					cx,
					cy,
					r: "6",
					fill: "#16323F"
				}),
				/* @__PURE__ */ jsx("text", {
					x: cx,
					y: 100,
					textAnchor: "middle",
					fontSize: "22",
					fontWeight: "700",
					fill: "#0E5A8A",
					fontFamily: "Montserrat",
					children: percent(value)
				}),
				/* @__PURE__ */ jsx("text", {
					x: 55,
					y: 152,
					textAnchor: "middle",
					fontSize: "8",
					fill: "#b03c32",
					children: "<30%"
				}),
				/* @__PURE__ */ jsx("text", {
					x: cx,
					y: 29,
					textAnchor: "middle",
					fontSize: "8",
					fill: "#0B7A93",
					children: "30–60%"
				}),
				/* @__PURE__ */ jsx("text", {
					x: 245,
					y: 152,
					textAnchor: "middle",
					fontSize: "8",
					fill: "#0E5A8A",
					children: ">60%"
				})
			]
		})]
	});
}
function Donut({ r, p }) {
	const captured = r.mean * p.demand;
	const network = Math.max(0, p.demand - captured);
	const capFrac = captured / Math.max(1, captured + network);
	const cx = 90;
	const cy = 90;
	const R = 70;
	const r0 = 44;
	const a = capFrac * Math.PI * 2;
	const x1 = cx + R * Math.cos(-Math.PI / 2);
	const y1 = cy + R * Math.sin(-Math.PI / 2);
	const x2 = cx + R * Math.cos(-Math.PI / 2 + a);
	const y2 = cy + R * Math.sin(-Math.PI / 2 + a);
	const xi1 = cx + r0 * Math.cos(-Math.PI / 2 + a);
	const yi1 = cy + r0 * Math.sin(-Math.PI / 2 + a);
	const xi2 = cx + r0 * Math.cos(-Math.PI / 2);
	const yi2 = cy + r0 * Math.sin(-Math.PI / 2);
	const large = a > Math.PI ? 1 : 0;
	const rainPath = `M${x1} ${y1}A${R} ${R} 0 ${large} 1 ${x2} ${y2}L${xi1} ${yi1}A${r0} ${r0} 0 ${large} 0 ${xi2} ${yi2}Z`;
	return /* @__PURE__ */ jsxs("article", {
		className: "extra-chart",
		children: [
			/* @__PURE__ */ jsx("h3", { children: "¿De dónde viene tu agua?" }),
			/* @__PURE__ */ jsxs("svg", {
				viewBox: "0 0 180 190",
				role: "img",
				"aria-label": `Lluvia ${percent(capFrac)} · Red ${percent(1 - capFrac)}`,
				children: [
					/* @__PURE__ */ jsx("circle", {
						cx,
						cy,
						r: R,
						fill: "none",
						stroke: "#e7ebe4",
						strokeWidth: 26
					}),
					/* @__PURE__ */ jsx("path", {
						d: rainPath,
						fill: "#0E5A8A",
						children: /* @__PURE__ */ jsx(Tooltip, { label: `Lluvia: ${captured.toFixed(0)} m³ (${percent(capFrac)})` })
					}),
					/* @__PURE__ */ jsx("text", {
						x: cx,
						y: 88,
						textAnchor: "middle",
						fontSize: "13",
						fontWeight: "700",
						fill: "#0E5A8A",
						fontFamily: "Montserrat",
						children: percent(capFrac)
					}),
					/* @__PURE__ */ jsx("text", {
						x: cx,
						y: 104,
						textAnchor: "middle",
						fontSize: "8",
						fill: "#54707E",
						children: "de lluvia"
					})
				]
			}),
			/* @__PURE__ */ jsxs("div", {
				className: "donut-legend",
				children: [/* @__PURE__ */ jsxs("span", { children: [
					/* @__PURE__ */ jsx("i", { className: "dot rain" }),
					" Lluvia: ",
					captured.toFixed(0),
					" m³"
				] }), /* @__PURE__ */ jsxs("span", { children: [
					/* @__PURE__ */ jsx("i", { className: "dot network" }),
					" Red: ",
					network.toFixed(0),
					" m³"
				] })]
			})
		]
	});
}
function RecoveryBar({ r }) {
	const w = 560;
	const h = 150;
	const top = 20;
	const maxYears = r.payback > 50 ? 50 : Math.max(10, Math.ceil(r.payback));
	const barW = 480;
	const left = 50;
	const fillW = r.payback > 50 ? barW : r.payback / maxYears * barW;
	return /* @__PURE__ */ jsxs("article", {
		className: "extra-chart recovery-card",
		children: [/* @__PURE__ */ jsx("h3", { children: "Recuperación de la inversión" }), /* @__PURE__ */ jsxs("svg", {
			viewBox: `0 0 ${w} ${h}`,
			role: "img",
			"aria-label": `Recuperación en ${r.payback > 50 ? "más de 50" : r.payback.toFixed(1)} años`,
			children: [
				/* @__PURE__ */ jsx("rect", {
					x: left,
					y: top,
					width: barW,
					height: 90,
					rx: "6",
					fill: "#e7ebe4"
				}),
				/* @__PURE__ */ jsx("rect", {
					x: left,
					y: top,
					width: fillW,
					height: 90,
					rx: "6",
					fill: "#0E5A8A",
					className: "recovery-fill",
					children: /* @__PURE__ */ jsx(Tooltip, { label: `Ahorro acumulado hasta ${r.payback > 50 ? 50 : r.payback.toFixed(1)} años` })
				}),
				/* @__PURE__ */ jsx("text", {
					x: left + fillW / 2,
					y: 69,
					textAnchor: "middle",
					fontSize: "12",
					fontWeight: "700",
					fill: "#fff",
					children: r.payback > 50 ? "No recuperable" : `${r.payback.toFixed(1)} años`
				}),
				/* @__PURE__ */ jsxs("text", {
					x: left,
					y: 126,
					fontSize: "9",
					fill: "#54707E",
					children: ["Inversión: ", money(r.investment)]
				}),
				/* @__PURE__ */ jsxs("text", {
					x: 530,
					y: 126,
					textAnchor: "end",
					fontSize: "9",
					fill: "#54707E",
					children: ["Ahorro/año: ", money(r.saving)]
				}),
				/* @__PURE__ */ jsx("text", {
					x: left,
					y: 140,
					fontSize: "9",
					fill: "#54707E",
					children: "0 años"
				}),
				/* @__PURE__ */ jsxs("text", {
					x: 530,
					y: 140,
					textAnchor: "end",
					fontSize: "9",
					fill: "#54707E",
					children: [maxYears, " años"]
				})
			]
		})]
	});
}
function ExtraCharts({ r, p }) {
	return /* @__PURE__ */ jsxs("section", {
		id: "graficas-extra",
		className: "section extra-charts-section",
		children: [/* @__PURE__ */ jsxs("div", {
			className: "section-heading",
			children: [
				/* @__PURE__ */ jsx("span", {
					className: "eyebrow",
					children: "04.5 / MÁS EVIDENCIA VISUAL"
				}),
				/* @__PURE__ */ jsx("h2", { children: "El año en detalle." }),
				/* @__PURE__ */ jsx("p", { children: "Cada gráfica usa el mismo año representativo de la simulación. Toca las barras para ver los valores." })
			]
		}), /* @__PURE__ */ jsxs("div", {
			className: "extra-charts-grid",
			children: [
				/* @__PURE__ */ jsx(DailyChart, { p }),
				/* @__PURE__ */ jsx(MonthlyChart, { p }),
				/* @__PURE__ */ jsx(Gauge, { r }),
				/* @__PURE__ */ jsx(Donut, {
					r,
					p
				}),
				/* @__PURE__ */ jsx(RecoveryBar, { r })
			]
		})]
	});
}
// src/lib/heatmap.ts
/**
* PluviaDecide UAEMéx — helpers puros para la sección "Mapas de decisión".
*
* Reusan el MISMO motor de balance diario + Monte Carlo que el simulador
* principal (ver `src/lib/simulation.ts`), pero parametrizados para que cada
* celda de un mapa pueda evaluarse con una muestra más ligera (40 años) y así
* mantener las cuadrículas interactivas rápidas.
*
* Contenido:
*  - `generateRainYears()`  → años sintéticos de lluvia diaria (mm).
*  - `efficiencyFor()`      → eficiencia (media/seco/medio/húmedo) para un (rc, A, D, S).
*  - `monthlyMatrix()`      → eficiencia mensual por año (para el "mapa de años").
*  - `heatColor()`          → escala de color rojo→amarillo→verde (o daltónicos).
*  - `contourSegments()`    → isolíneas por marching squares (frontera e = 1).
*  - `linspace()`          → vector de n valores equiespaciados.
*/
/**
* Genera `years` años sintéticos de lluvia diaria (mm), con el mismo método que
* `simulate()`: lluvia anual ~ Normal(μ, σ) truncada en ≥ 300 mm (Box-Muller),
* repartida en 365 días con probabilidad diaria 0.45 y profundidad exponencial,
* reescalada al total anual.
*/
function generateRainYears(rain, deviation, years) {
	let seed = 2026;
	const rand = () => {
		seed = Math.imul(1664525, seed) + 1013904223 >>> 0;
		return (seed + .5) / 4294967296;
	};
	const out = [];
	for (let y = 0; y < years; y++) {
		const annual = Math.max(300, rain + deviation * Math.sqrt(-2 * Math.log(rand())) * Math.cos(2 * Math.PI * rand()));
		const days = Array.from({ length: 365 }, () => rand() < .45 ? -Math.log(rand()) : 0);
		const sum = days.reduce((a, b) => a + b, 0) || 1;
		out.push(days.map((d) => d * annual / sum));
	}
	return out;
}
/**
* Eficiencia para una combinación (rc, A, D, S) sobre los años dados.
* Mismo balance que `simulate()`:
*   q_i = rc · máx(0, d_i − 1) · A / 1000
*   s_i = mín(S, máx(0, s_{i−1} + q_i − D_i))
*   Y   = 1 − ΣDef / ΣD
* Devuelve media y cuantiles 15/50/85 (seco/medio/húmedo).
*/
function efficiencyFor(rainYears, rc, area, demand, tank) {
	const n = rainYears.length;
	const values = new Array(n);
	const dailyDemand = demand / 365;
	for (let y = 0; y < n; y++) {
		const days = rainYears[y];
		let stored = 0;
		let deficit = 0;
		for (let i = 0; i < 365; i++) {
			const avail = rc * Math.max(0, days[i] - 1) * (area / 1e3) + stored;
			if (avail < dailyDemand) deficit += dailyDemand - avail;
			stored = Math.min(tank, Math.max(0, avail - dailyDemand));
		}
		values[y] = Math.max(0, 1 - deficit / demand);
	}
	values.sort((a, b) => a - b);
	const mean = values.reduce((a, b) => a + b, 0) / n;
	const q = (frac) => {
		const i = frac * (n - 1);
		const lo = Math.floor(i);
		const hi = Math.ceil(i);
		return values[lo] + (values[hi] - values[lo]) * (i - lo);
	};
	return {
		mean,
		dry: q(.15),
		median: q(.5),
		wet: q(.85)
	};
}
var DIM = [
	31,
	28,
	31,
	30,
	31,
	30,
	31,
	31,
	30,
	31,
	30,
	31
];
/**
* Matriz [año][mes] de eficiencia mensual (0–1). Mismo balance diario, pero el
* déficit y la demanda se acumulan por mes. Sirve para el "mapa de años".
*/
function monthlyMatrix(rainYears, rc, area, demand, tank) {
	const dailyDemand = demand / 365;
	return rainYears.map((days) => {
		let stored = 0;
		let mi = 0;
		let dc = 0;
		const months = new Array(12).fill(0).map(() => ({
			def: 0,
			dem: 0
		}));
		for (let i = 0; i < 365; i++) {
			const avail = rc * Math.max(0, days[i] - 1) * (area / 1e3) + stored;
			const def = Math.max(0, dailyDemand - avail);
			months[mi].def += def;
			months[mi].dem += dailyDemand;
			stored = Math.min(tank, Math.max(0, avail - dailyDemand));
			dc++;
			if (dc >= DIM[mi]) {
				dc = 0;
				mi++;
			}
		}
		return months.map((m) => m.dem > 0 ? Math.max(0, 1 - m.def / m.dem) : 0);
	});
}
/**
* Color de la escala de calor para un valor t ∈ [0,1].
*  - Paleta normal: rojo (malo) → amarillo → verde oliva (bueno).
*  - Paleta daltónicos: azul → blanco → dorado.
*/
function heatColor(t, colorblind) {
	const c = Math.max(0, Math.min(1, t));
	if (colorblind) {
		if (c < .5) {
			const k = c * 2;
			return `rgb(${Math.round(59 + 196 * k)},${Math.round(83 + 172 * k)},${Math.round(155 + 100 * k)})`;
		}
		const k = (c - .5) * 2;
		return `rgb(255,${Math.round(255 - 80 * k)},${Math.round(255 - 200 * k)})`;
	}
	if (c < .5) {
		const k = c * 2;
		return `rgb(${Math.round(176 + 36 * k)},${Math.round(60 + 115 * k)},${Math.round(50 + 86 * k)})`;
	}
	const k = (c - .5) * 2;
	return `rgb(${Math.round(212 - 199 * k)},${Math.round(175 - 27 * k)},${Math.round(136 - 0 * k)})`;
}
/**
* Segmentos de isolínea (marching squares) para una grilla de valores en un
* nivel dado. Devuelve pares [x0,y0,x1,y1] en coordenadas de índice de grilla.
* Se usa para trazar la frontera óptima donde e = 1.
*/
function contourSegments(grid, level) {
	const rows = grid.length;
	const cols = grid[0].length;
	const segs = [];
	for (let yi = 0; yi < rows - 1; yi++) for (let xi = 0; xi < cols - 1; xi++) {
		const bl = grid[yi][xi];
		const br = grid[yi][xi + 1];
		const tl = grid[yi + 1][xi];
		const tr = grid[yi + 1][xi + 1];
		const pts = [];
		const cross = (a, b, fx, fy, tx, ty) => {
			if ((a - level) * (b - level) < 0) {
				const t = (level - a) / (b - a);
				pts.push([fx + (tx - fx) * t, fy + (ty - fy) * t]);
			}
		};
		cross(bl, br, xi, yi, xi + 1, yi);
		cross(br, tr, xi + 1, yi, xi + 1, yi + 1);
		cross(tl, tr, xi, yi + 1, xi + 1, yi + 1);
		cross(bl, tl, xi, yi, xi, yi + 1);
		if (pts.length >= 2) segs.push([
			pts[0][0],
			pts[0][1],
			pts[1][0],
			pts[1][1]
		]);
		if (pts.length === 4) segs.push([
			pts[2][0],
			pts[2][1],
			pts[3][0],
			pts[3][1]
		]);
	}
	return segs;
}
/** Vector de n valores equiespaciados entre min y max (ambos inclusive). */
function linspace(min, max, n) {
	return Array.from({ length: n }, (_, i) => n === 1 ? min : min + (max - min) * i / (n - 1));
}
// src/components/home/heatmap-grid.tsx
/**
* Cuadrícula de mapa de calor sobre canvas (para la sección Mapas de decisión).
* Dibuja celdas coloreadas por valor, marcas de eje, isolíneas (contourLevel),
* estrella del óptimo y marcador pulsante "Estás aquí". El overlay superior
* captura el puntero para tooltips y carga de escenarios. No calcula valores;
* solo pinta la grilla `grid` que recibe del motor de mapas.
*/
var M$1 = {
	l: 56,
	r: 12,
	t: 14,
	b: 42
};
function geom(w, h, cols, rows) {
	return {
		cw: (w - M$1.l - M$1.r) / cols,
		ch: (h - M$1.t - M$1.b) / rows
	};
}
function cellRect(xi, yi, w, h, cols, rows) {
	const { cw, ch } = geom(w, h, cols, rows);
	return {
		x: M$1.l + xi * cw,
		y: M$1.t + (rows - 1 - yi) * ch,
		w: cw,
		h: ch
	};
}
function HeatmapGrid(props) {
	const { title, grid, xValues, yValues, normalize, gray, colorblind, xLabel, yLabel, valueLabel, formatX, formatY, formatV, legendLabels, marker, star, contourLevel, onPick, howToRead, interpretation } = props;
	const wrapRef = useRef(null);
	const baseRef = useRef(null);
	const overRef = useRef(null);
	const [size, setSize] = useState({
		w: 560,
		h: 380
	});
	const [hover, setHover] = useState(null);
	const [reduced, setReduced] = useState(false);
	const rows = yValues.length;
	const cols = xValues.length;
	useEffect(() => {
		const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
		setReduced(mq.matches);
		const el = wrapRef.current;
		if (!el) return;
		const ro = new ResizeObserver(() => {
			const w = Math.max(300, el.clientWidth);
			setSize({
				w,
				h: Math.max(280, Math.min(420, w * .72))
			});
		});
		ro.observe(el);
		return () => ro.disconnect();
	}, []);
	const drawBase = useCallback(() => {
		const cv = baseRef.current;
		if (!cv || !grid) return;
		const dpr = Math.min(2, window.devicePixelRatio || 1);
		cv.width = size.w * dpr;
		cv.height = size.h * dpr;
		const ctx = cv.getContext("2d");
		if (!ctx) return;
		ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
		ctx.clearRect(0, 0, size.w, size.h);
		for (let yi = 0; yi < rows; yi++) for (let xi = 0; xi < cols; xi++) {
			const v = grid[yi][xi];
			const r = cellRect(xi, yi, size.w, size.h, cols, rows);
			ctx.fillStyle = gray && gray(v) ? "#C9D6DE" : heatColor(normalize(v), colorblind);
			ctx.fillRect(r.x + .5, r.y + .5, Math.max(1, r.w - 1), Math.max(1, r.h - 1));
		}
		ctx.strokeStyle = "#8FA9B8";
		ctx.lineWidth = 1;
		ctx.strokeRect(M$1.l, M$1.t, size.w - M$1.l - M$1.r, size.h - M$1.t - M$1.b);
		ctx.fillStyle = "#54707E";
		ctx.font = "9px Inter, sans-serif";
		const xTicks = [
			0,
			.25,
			.5,
			.75,
			1
		].map((f) => Math.round(f * (cols - 1)));
		for (const xi of xTicks) {
			const r = cellRect(xi, 0, size.w, size.h, cols, rows);
			ctx.textAlign = "center";
			ctx.fillText(formatX(xValues[xi]), r.x + r.w / 2, size.h - M$1.b + 14);
		}
		ctx.textAlign = "center";
		ctx.font = "600 10px Inter, sans-serif";
		ctx.fillStyle = "#0E5A8A";
		ctx.fillText(xLabel, M$1.l + (size.w - M$1.l - M$1.r) / 2, size.h - 6);
		const yTicks = [
			0,
			.25,
			.5,
			.75,
			1
		].map((f) => Math.round(f * (rows - 1)));
		ctx.font = "9px Inter, sans-serif";
		ctx.fillStyle = "#54707E";
		ctx.textAlign = "right";
		for (const yi of yTicks) {
			const r = cellRect(0, yi, size.w, size.h, cols, rows);
			ctx.fillText(formatY(yValues[yi]), M$1.l - 6, r.y + r.h / 2 + 3);
		}
		ctx.save();
		ctx.translate(10, M$1.t + 8);
		ctx.rotate(-Math.PI / 2);
		ctx.textAlign = "right";
		ctx.font = "600 10px Inter, sans-serif";
		ctx.fillStyle = "#0E5A8A";
		ctx.fillText(yLabel, 0, 0);
		ctx.restore();
	}, [
		grid,
		size,
		rows,
		cols,
		normalize,
		gray,
		colorblind,
		xValues,
		yValues,
		xLabel,
		yLabel,
		formatX,
		formatY
	]);
	const drawOverlay = useCallback((t) => {
		const cv = overRef.current;
		if (!cv || !grid) return;
		const dpr = Math.min(2, window.devicePixelRatio || 1);
		if (cv.width !== size.w * dpr) {
			cv.width = size.w * dpr;
			cv.height = size.h * dpr;
		}
		const ctx = cv.getContext("2d");
		if (!ctx) return;
		ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
		ctx.clearRect(0, 0, size.w, size.h);
		if (contourLevel != null) {
			ctx.strokeStyle = "#12A5BB";
			ctx.lineWidth = 3;
			ctx.lineCap = "round";
			for (const s of contourSegments(grid, contourLevel)) {
				const a = cellRect(s[0], s[1], size.w, size.h, cols, rows);
				const b = cellRect(s[2], s[3], size.w, size.h, cols, rows);
				ctx.beginPath();
				ctx.moveTo(a.x + a.w / 2, a.y + a.h / 2);
				ctx.lineTo(b.x + b.w / 2, b.y + b.h / 2);
				ctx.stroke();
			}
		}
		if (star) {
			const r = cellRect(star.xi, star.yi, size.w, size.h, cols, rows);
			const cx = r.x + r.w / 2;
			const cy = r.y + r.h / 2;
			ctx.font = "15px Inter, sans-serif";
			ctx.textAlign = "center";
			ctx.textBaseline = "middle";
			ctx.fillStyle = "#12A5BB";
			ctx.strokeStyle = "#fff";
			ctx.lineWidth = 3;
			ctx.strokeText("★", cx, cy);
			ctx.fillText("★", cx, cy);
		}
		if (marker) {
			const r = cellRect(marker.xi, marker.yi, size.w, size.h, cols, rows);
			const cx = r.x + r.w / 2;
			const cy = r.y + r.h / 2;
			const pulse = reduced ? .5 : (Math.sin(t / 500) + 1) / 2;
			ctx.strokeStyle = "#12A5BB";
			ctx.lineWidth = 2.5;
			ctx.beginPath();
			ctx.arc(cx, cy, 5 + pulse * 6, 0, Math.PI * 2);
			ctx.globalAlpha = 1 - pulse * .6;
			ctx.stroke();
			ctx.globalAlpha = 1;
			ctx.beginPath();
			ctx.arc(cx, cy, 4, 0, Math.PI * 2);
			ctx.fillStyle = "#12A5BB";
			ctx.fill();
			ctx.strokeStyle = "#fff";
			ctx.lineWidth = 1.5;
			ctx.stroke();
			ctx.font = "700 9px Inter, sans-serif";
			ctx.textAlign = "center";
			ctx.textBaseline = "top";
			const label = "Estás aquí";
			const ty = Math.max(M$1.t + 2, cy - 22);
			const tw = ctx.measureText(label).width + 10;
			ctx.fillStyle = "#0E5A8A";
			ctx.fillRect(cx - tw / 2, ty - 2, tw, 13);
			ctx.fillStyle = "#fff";
			ctx.fillText(label, cx, ty);
		}
	}, [
		grid,
		size,
		rows,
		cols,
		marker,
		star,
		contourLevel,
		reduced
	]);
	useEffect(() => {
		drawBase();
	}, [drawBase]);
	useEffect(() => {
		if (!grid) return;
		let raf = 0;
		const loop = (t) => {
			drawOverlay(t);
			raf = requestAnimationFrame(loop);
		};
		raf = requestAnimationFrame(loop);
		return () => cancelAnimationFrame(raf);
	}, [drawOverlay, grid]);
	const cellFromEvent = (e) => {
		const cv = overRef.current;
		if (!cv || !grid) return null;
		const rect = cv.getBoundingClientRect();
		const x = (e.clientX - rect.left) / rect.width * size.w;
		const y = (e.clientY - rect.top) / rect.height * size.h;
		const { cw, ch } = geom(size.w, size.h, cols, rows);
		const xi = Math.floor((x - M$1.l) / cw);
		const yi = rows - 1 - Math.floor((y - M$1.t) / ch);
		if (xi < 0 || xi >= cols || yi < 0 || yi >= rows) return null;
		return {
			xi,
			yi,
			px: x,
			py: y
		};
	};
	const download = () => {
		const base = baseRef.current;
		const over = overRef.current;
		if (!base || !over) return;
		const tmp = document.createElement("canvas");
		tmp.width = base.width;
		tmp.height = base.height + 30 * (window.devicePixelRatio > 1 ? 2 : 2);
		const ctx = tmp.getContext("2d");
		if (!ctx) return;
		ctx.fillStyle = "#fff";
		ctx.fillRect(0, 0, tmp.width, tmp.height);
		ctx.drawImage(base, 0, 0);
		ctx.drawImage(over, 0, 0);
		ctx.fillStyle = "#0E5A8A";
		ctx.font = "600 14px Inter, sans-serif";
		ctx.fillText(`${title} · PluviaDecide UAEMéx (resultados ilustrativos)`, 12, base.height + 20);
		const a = document.createElement("a");
		a.href = tmp.toDataURL("image/png");
		a.download = `pluvia-decide-${title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}.png`;
		a.click();
	};
	const c0 = heatColor(0, colorblind);
	const cMid = heatColor(.5, colorblind);
	const c1 = heatColor(1, colorblind);
	return /* @__PURE__ */ jsxs("article", {
		className: "map-card",
		children: [
			/* @__PURE__ */ jsxs("header", {
				className: "map-card-head",
				children: [/* @__PURE__ */ jsx("h3", { children: title }), /* @__PURE__ */ jsxs("button", {
					className: "map-download",
					onClick: download,
					"aria-label": `Descargar ${title} como imagen PNG`,
					children: [/* @__PURE__ */ jsx(Download, { size: 15 }), " Descargar este mapa"]
				})]
			}),
			/* @__PURE__ */ jsx("div", {
				className: "heat-wrap",
				ref: wrapRef,
				children: grid ? /* @__PURE__ */ jsxs(Fragment, { children: [
					/* @__PURE__ */ jsx("canvas", {
						ref: baseRef,
						style: {
							width: size.w,
							height: size.h
						},
						className: "heat-canvas"
					}),
					/* @__PURE__ */ jsx("canvas", {
						ref: overRef,
						style: {
							width: size.w,
							height: size.h
						},
						className: "heat-canvas heat-overlay",
						onPointerMove: (e) => setHover(cellFromEvent(e)),
						onPointerDown: (e) => setHover(cellFromEvent(e)),
						onPointerLeave: () => setHover(null)
					}),
					hover && grid[hover.yi][hover.xi] !== void 0 && /* @__PURE__ */ jsxs("div", {
						className: "heat-tooltip",
						style: {
							left: Math.min(size.w - 170, Math.max(0, hover.px + 12)),
							top: Math.max(0, hover.py - 54)
						},
						children: [
							/* @__PURE__ */ jsxs("b", { children: [
								xLabel,
								" ",
								formatX(xValues[hover.xi]),
								" · ",
								yLabel,
								" ",
								formatY(yValues[hover.yi])
							] }),
							/* @__PURE__ */ jsxs("span", { children: [
								"→ ",
								valueLabel,
								" ",
								formatV(grid[hover.yi][hover.xi])
							] }),
							onPick && /* @__PURE__ */ jsx("button", {
								onClick: () => onPick(hover.xi, hover.yi),
								children: "Usar este escenario"
							})
						]
					})
				] }) : /* @__PURE__ */ jsxs("div", {
					className: "heat-skeleton",
					style: { height: size.h },
					children: [/* @__PURE__ */ jsx("span", { className: "spinner" }), " Calculando tu mapa…"]
				})
			}),
			/* @__PURE__ */ jsxs("div", {
				className: "map-legend",
				"aria-hidden": "true",
				children: [
					/* @__PURE__ */ jsx("span", {
						className: "map-legend-min",
						children: legendLabels[0]
					}),
					/* @__PURE__ */ jsx("span", {
						className: "map-legend-bar",
						style: { background: `linear-gradient(90deg, ${c0}, ${cMid} 50%, ${c1})` }
					}),
					/* @__PURE__ */ jsx("span", {
						className: "map-legend-max",
						children: legendLabels[2]
					})
				]
			}),
			interpretation && /* @__PURE__ */ jsx("p", {
				className: "map-interpretation",
				children: interpretation
			}),
			/* @__PURE__ */ jsxs("details", {
				className: "howto",
				children: [/* @__PURE__ */ jsx("summary", { children: "¿Cómo leerlo?" }), howToRead.map((t) => /* @__PURE__ */ jsx("p", { children: t }, t))]
			})
		]
	});
}
// src/components/home/surface-3d.tsx
/**
* Superficie de respuesta 3D sobre canvas (sección Mapas de decisión).
* Proyecta la grilla `grid` como una malla de cuadriláteros con perspectiva,
* ordenados por profundidad (painter's algorithm). Soporta rotar/zoom y una
* vista superior con curvas de nivel. No calcula valores; solo los visualiza.
*/
var M = {
	l: 50,
	r: 16,
	t: 16,
	b: 40
};
function Surface3D(props) {
	const { title, grid, xLabel, yLabel, zLabel, xValues, yValues, formatX, formatY, colorblind, current, star, howToRead, interpretation } = props;
	const wrapRef = useRef(null);
	const cvRef = useRef(null);
	const [size, setSize] = useState({
		w: 560,
		h: 380
	});
	const [rot, setRot] = useState({
		x: .55,
		y: -.7
	});
	const [zoom, setZoom] = useState(1);
	const [top, setTop] = useState(false);
	const [auto, setAuto] = useState(false);
	const drag = useRef(null);
	useRef(null);
	const rows = yValues.length;
	const cols = xValues.length;
	useEffect(() => {
		const el = wrapRef.current;
		if (!el) return;
		const ro = new ResizeObserver(() => {
			const w = Math.max(300, el.clientWidth);
			setSize({
				w,
				h: Math.max(300, Math.min(440, w * .74))
			});
		});
		ro.observe(el);
		return () => ro.disconnect();
	}, []);
	useEffect(() => {
		if (!auto) return;
		let raf = 0;
		const loop = () => {
			setRot((r) => ({
				...r,
				y: r.y + .008
			}));
			raf = requestAnimationFrame(loop);
		};
		raf = requestAnimationFrame(loop);
		return () => cancelAnimationFrame(raf);
	}, [auto]);
	const project = useCallback((x, y, z) => {
		const cy = Math.cos(rot.y);
		const sy = Math.sin(rot.y);
		const x1 = x * cy - z * sy;
		const z1 = x * sy + z * cy;
		const cx = Math.cos(rot.x);
		const sx = Math.sin(rot.x);
		const y1 = y * cx - z1 * sx;
		const z2 = y * sx + z1 * cx;
		const f = size.w * .42 * zoom / (3.2 - z2);
		return {
			sx: size.w / 2 + x1 * f,
			sy: size.h * .62 - y1 * f,
			depth: z2
		};
	}, [
		rot,
		zoom,
		size
	]);
	const draw = useCallback(() => {
		const cv = cvRef.current;
		if (!cv || !grid) return;
		const dpr = Math.min(2, window.devicePixelRatio || 1);
		cv.width = size.w * dpr;
		cv.height = size.h * dpr;
		const ctx = cv.getContext("2d");
		if (!ctx) return;
		ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
		ctx.clearRect(0, 0, size.w, size.h);
		ctx.fillStyle = "#F7FBFD";
		ctx.fillRect(0, 0, size.w, size.h);
		let min = Infinity;
		let max = -Infinity;
		for (let yi = 0; yi < rows; yi++) for (let xi = 0; xi < cols; xi++) {
			const v = grid[yi][xi];
			if (Number.isFinite(v)) {
				if (v < min) min = v;
				if (v > max) max = v;
			}
		}
		if (!Number.isFinite(min)) return;
		const span = max - min || 1;
		const norm = (v) => (v - min) / span;
		const hScale = 1.05;
		const corner = (xi, yi) => {
			const wx = xi / (cols - 1) - .5;
			const wz = yi / (rows - 1) - .5;
			return {
				wx,
				wy: norm(grid[yi][xi]) * hScale,
				wz
			};
		};
		if (top) {
			const pw = size.w - M.l - M.r;
			const ph = size.h - M.t - M.b;
			for (let yi = 0; yi < rows; yi++) for (let xi = 0; xi < cols; xi++) {
				const v = grid[yi][xi];
				ctx.fillStyle = heatColor(norm(v), colorblind);
				ctx.fillRect(M.l + xi / cols * pw, M.t + (rows - 1 - yi) / rows * ph, pw / cols + .5, ph / rows + .5);
			}
			const levels = [
				.2,
				.4,
				.6,
				.8
			];
			ctx.strokeStyle = "#0E5A8A";
			ctx.lineWidth = 1.2;
			ctx.font = "9px Inter, sans-serif";
			ctx.fillStyle = "#0E5A8A";
			for (const lv of levels) {
				const segs = contourSegments(grid, min + lv * span);
				for (const s of segs) {
					ctx.beginPath();
					ctx.moveTo(M.l + s[0] / (cols - 1) * pw, M.t + (rows - 1 - s[1]) / (rows - 1) * ph);
					ctx.lineTo(M.l + s[2] / (cols - 1) * pw, M.t + (rows - 1 - s[3]) / (rows - 1) * ph);
					ctx.stroke();
				}
			}
			if (star) {
				const sx = M.l + star.xi / (cols - 1) * pw;
				const sy = M.t + (rows - 1 - star.yi) / (rows - 1) * ph;
				ctx.font = "16px Inter, sans-serif";
				ctx.textAlign = "center";
				ctx.textBaseline = "middle";
				ctx.fillStyle = "#12A5BB";
				ctx.strokeStyle = "#fff";
				ctx.lineWidth = 3;
				ctx.strokeText("★", sx, sy);
				ctx.fillText("★", sx, sy);
			}
			if (current) {
				const sx = M.l + current.xi / (cols - 1) * pw;
				const sy = M.t + (rows - 1 - current.yi) / (rows - 1) * ph;
				ctx.beginPath();
				ctx.arc(sx, sy, 5, 0, Math.PI * 2);
				ctx.fillStyle = "#12A5BB";
				ctx.fill();
				ctx.strokeStyle = "#fff";
				ctx.lineWidth = 1.5;
				ctx.stroke();
			}
			ctx.fillStyle = "#0E5A8A";
			ctx.font = "600 10px Inter, sans-serif";
			ctx.textAlign = "center";
			ctx.fillText(xLabel, M.l + pw / 2, size.h - 8);
			ctx.save();
			ctx.translate(12, M.t + ph / 2);
			ctx.rotate(-Math.PI / 2);
			ctx.fillText(yLabel, 0, 0);
			ctx.restore();
			return;
		}
		const quads = [];
		for (let yi = 0; yi < rows - 1; yi++) for (let xi = 0; xi < cols - 1; xi++) {
			const c00 = corner(xi, yi);
			const c10 = corner(xi + 1, yi);
			const c11 = corner(xi + 1, yi + 1);
			const c01 = corner(xi, yi + 1);
			const p00 = project(c00.wx, c00.wy, c00.wz);
			const p10 = project(c10.wx, c10.wy, c10.wz);
			const p11 = project(c11.wx, c11.wy, c11.wz);
			const p01 = project(c01.wx, c01.wy, c01.wz);
			const avgV = (norm(grid[yi][xi]) + norm(grid[yi][xi + 1]) + norm(grid[yi + 1][xi + 1]) + norm(grid[yi + 1][xi])) / 4;
			quads.push({
				pts: [
					p00,
					p10,
					p11,
					p01
				],
				depth: (p00.depth + p10.depth + p11.depth + p01.depth) / 4,
				color: heatColor(avgV, colorblind)
			});
		}
		quads.sort((a, b) => a.depth - b.depth);
		for (const q of quads) {
			ctx.beginPath();
			ctx.moveTo(q.pts[0].sx, q.pts[0].sy);
			for (let i = 1; i < q.pts.length; i++) ctx.lineTo(q.pts[i].sx, q.pts[i].sy);
			ctx.closePath();
			ctx.fillStyle = q.color;
			ctx.fill();
			ctx.strokeStyle = "rgba(14,90,138,0.18)";
			ctx.lineWidth = .5;
			ctx.stroke();
		}
		const o = project(-.5, 0, -.5);
		const ax = project(.5, 0, -.5);
		const ay = project(-.5, 0, .5);
		const az = project(-.5, hScale, -.5);
		ctx.strokeStyle = "#0E5A8A";
		ctx.lineWidth = 1.5;
		ctx.beginPath();
		ctx.moveTo(o.sx, o.sy);
		ctx.lineTo(ax.sx, ax.sy);
		ctx.moveTo(o.sx, o.sy);
		ctx.lineTo(ay.sx, ay.sy);
		ctx.moveTo(o.sx, o.sy);
		ctx.lineTo(az.sx, az.sy);
		ctx.stroke();
		ctx.fillStyle = "#0E5A8A";
		ctx.font = "9px Inter, sans-serif";
		ctx.textAlign = "center";
		ctx.fillText(`${xLabel} ${formatX(xValues[0])}–${formatX(xValues[cols - 1])}`, ax.sx, ax.sy + 12);
		ctx.textAlign = "left";
		ctx.fillText(`${yLabel} ${formatY(yValues[0])}–${formatY(yValues[rows - 1])}`, ay.sx + 4, ay.sy);
		ctx.fillText(zLabel, az.sx + 4, az.sy);
		if (current) {
			const c = corner(current.xi, current.yi);
			const p = project(c.wx, c.wy, c.wz);
			ctx.beginPath();
			ctx.arc(p.sx, p.sy, 5, 0, Math.PI * 2);
			ctx.fillStyle = "#12A5BB";
			ctx.fill();
			ctx.strokeStyle = "#fff";
			ctx.lineWidth = 1.5;
			ctx.stroke();
		}
		if (star) {
			const c = corner(star.xi, star.yi);
			const p = project(c.wx, c.wy, c.wz);
			ctx.font = "15px Inter, sans-serif";
			ctx.textAlign = "center";
			ctx.textBaseline = "middle";
			ctx.fillStyle = "#12A5BB";
			ctx.strokeStyle = "#fff";
			ctx.lineWidth = 3;
			ctx.strokeText("★", p.sx, p.sy - 8);
			ctx.fillText("★", p.sx, p.sy - 8);
		}
	}, [
		grid,
		project,
		size,
		rows,
		cols,
		top,
		colorblind,
		xLabel,
		yLabel,
		zLabel,
		xValues,
		yValues,
		formatX,
		formatY,
		current,
		star
	]);
	useEffect(() => {
		draw();
	}, [draw]);
	const onDown = (e) => {
		e.target.setPointerCapture(e.pointerId);
		drag.current = {
			x: e.clientX,
			y: e.clientY
		};
	};
	const onMove = (e) => {
		if (!drag.current) return;
		const dx = e.clientX - drag.current.x;
		const dy = e.clientY - drag.current.y;
		drag.current = {
			x: e.clientX,
			y: e.clientY
		};
		setRot((r) => ({
			x: Math.max(-1.2, Math.min(1.2, r.x + dy * .01)),
			y: r.y + dx * .01
		}));
	};
	const onUp = () => {
		drag.current = null;
	};
	const onWheel = (e) => {
		setZoom((z) => Math.max(.5, Math.min(2.5, z * (e.deltaY < 0 ? 1.1 : .9))));
	};
	const download = () => {
		const cv = cvRef.current;
		if (!cv) return;
		const a = document.createElement("a");
		a.href = cv.toDataURL("image/png");
		a.download = `pluvia-decide-${title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}.png`;
		a.click();
	};
	const c0 = heatColor(0, colorblind);
	const cMid = heatColor(.5, colorblind);
	const c1 = heatColor(1, colorblind);
	return /* @__PURE__ */ jsxs("article", {
		className: "map-card",
		children: [
			/* @__PURE__ */ jsxs("header", {
				className: "map-card-head",
				children: [/* @__PURE__ */ jsx("h3", { children: title }), /* @__PURE__ */ jsxs("button", {
					className: "map-download",
					onClick: download,
					"aria-label": `Descargar ${title} como imagen PNG`,
					children: [/* @__PURE__ */ jsx(Download, { size: 15 }), " Descargar"]
				})]
			}),
			/* @__PURE__ */ jsxs("div", {
				className: "surface-controls",
				children: [
					/* @__PURE__ */ jsxs("button", {
						className: auto ? "surface-btn active" : "surface-btn",
						onClick: () => setAuto((v) => !v),
						children: [/* @__PURE__ */ jsx(RotateCw, { size: 15 }), " Girar automático"]
					}),
					/* @__PURE__ */ jsxs("button", {
						className: top ? "surface-btn active" : "surface-btn",
						onClick: () => setTop((v) => !v),
						children: [
							/* @__PURE__ */ jsx(Eye, { size: 15 }),
							" ",
							top ? "Vista 3D" : "Vista desde arriba"
						]
					}),
					/* @__PURE__ */ jsxs("button", {
						className: "surface-btn",
						onClick: () => {
							setRot({
								x: .55,
								y: -.7
							});
							setZoom(1);
							setTop(false);
						},
						children: [/* @__PURE__ */ jsx(RotateCcw, { size: 15 }), " Restablecer vista"]
					})
				]
			}),
			/* @__PURE__ */ jsx("div", {
				className: "heat-wrap",
				ref: wrapRef,
				children: grid ? /* @__PURE__ */ jsx("canvas", {
					ref: cvRef,
					style: {
						width: size.w,
						height: size.h,
						touchAction: "none"
					},
					className: "heat-canvas",
					onPointerDown: onDown,
					onPointerMove: onMove,
					onPointerUp: onUp,
					onWheel
				}) : /* @__PURE__ */ jsxs("div", {
					className: "heat-skeleton",
					style: { height: size.h },
					children: [/* @__PURE__ */ jsx("span", { className: "spinner" }), " Calculando tu mapa…"]
				})
			}),
			/* @__PURE__ */ jsxs("div", {
				className: "map-legend",
				"aria-hidden": "true",
				children: [
					/* @__PURE__ */ jsx("span", {
						className: "map-legend-min",
						children: "bajo"
					}),
					/* @__PURE__ */ jsx("span", {
						className: "map-legend-bar",
						style: { background: `linear-gradient(90deg, ${c0}, ${cMid} 50%, ${c1})` }
					}),
					/* @__PURE__ */ jsx("span", {
						className: "map-legend-max",
						children: "alto"
					})
				]
			}),
			/* @__PURE__ */ jsx("p", {
				className: "surface-hint",
				children: "Arrastra para girar · rueda o pellizca para acercar"
			}),
			interpretation && /* @__PURE__ */ jsx("p", {
				className: "map-interpretation",
				children: interpretation
			}),
			/* @__PURE__ */ jsxs("details", {
				className: "howto",
				children: [/* @__PURE__ */ jsx("summary", { children: "¿Cómo leerlo?" }), howToRead.map((t) => /* @__PURE__ */ jsx("p", { children: t }, t))]
			})
		]
	});
}
// src/components/home/decision-maps.tsx
/**
* Sección "Mapas de decisión" (sección 07): mapas de calor y superficies 3D.
* Cada celda evalúa el MISMO balance diario + Monte Carlo del simulador, pero con
* 40 años (más ligero) para que las cuadrículas interactivas carguen rápido. Los
* cálculos se hacen por bloques (steps) con setTimeout para no bloquear la UI, y
* se cachean por la clave de entradas para evitar recalcular al cambiar pestañas.
*/
var N = 20;
var S_AXIS = linspace(5, 200, N);
var AREA_FRAC = linspace(.25, 2, N);
var DEMAND_FRAC = linspace(.5, 1.5, N);
var TARIFF_AXIS = linspace(5, 200, N);
var RAIN_AXIS = linspace(400, 2600, N);
var MONTHS = [
	"Ene",
	"Feb",
	"Mar",
	"Abr",
	"May",
	"Jun",
	"Jul",
	"Ago",
	"Sep",
	"Oct",
	"Nov",
	"Dic"
];
var fmtS = (v) => `${Math.round(v)} m³`;
var fmtArea = (v) => `${Math.round(v)} m²`;
var fmtDemand = (v) => `${Math.round(v)} m³`;
var fmtTariff = (v) => `$${Math.round(v)}`;
var fmtRain = (v) => `${Math.round(v)} mm`;
function DecisionMaps({ p, setP, mode, r }) {
	const [colorblind, setColorblind] = useState(false);
	const [tab, setTab] = useState(0);
	const [surfTab, setSurfTab] = useState(0);
	const [calMetric, setCalMetric] = useState("tank");
	const [calDay, setCalDay] = useState(0);
	const [progress, setProgress] = useState(0);
	const [data, setData] = useState(null);
	const cacheKey = useRef("");
	const easy = mode === "easy";
	const heatTab = easy ? 0 : tab;
	const sTab = easy ? 0 : surfTab;
	useEffect(() => {
		const key = `${p.rain}|${p.deviation}|${p.rc}|${p.area}|${p.demand}|${p.tank}|${p.exchange}|${p.tariff}|${p.altitude}`;
		if (key === cacheKey.current) return;
		cacheKey.current = key;
		let cancelled = false;
		setProgress(0);
		setData(null);
		const out = {};
		let rainYears = [];
		const steps = [
			{ fn: () => {
				rainYears = generateRainYears(effectiveRain(p.rain, p.altitude), p.deviation, 40);
				const eff = [];
				for (let yi = 0; yi < N; yi++) {
					const area = p.area * AREA_FRAC[yi];
					const row = [];
					for (let xi = 0; xi < N; xi++) row.push(efficiencyFor(rainYears, p.rc, area, p.demand, S_AXIS[xi]).mean);
					eff.push(row);
				}
				out.eff = eff;
				out.surfEff = eff;
			} },
			{ fn: () => {
				const yGrid = [];
				for (let yi = 0; yi < N; yi++) {
					const demand = p.demand * DEMAND_FRAC[yi];
					const row = [];
					for (let xi = 0; xi < N; xi++) row.push(efficiencyFor(rainYears, p.rc, p.area, demand, S_AXIS[xi]).mean);
					yGrid.push(row);
				}
				const elas = [];
				for (let yi = 0; yi < N; yi++) {
					const row = [];
					for (let xi = 0; xi < N; xi++) {
						if (xi >= 19) {
							row.push(NaN);
							continue;
						}
						const y0 = yGrid[yi][xi];
						const y1 = yGrid[yi][xi + 1];
						const c0 = cost(S_AXIS[xi]);
						const c1 = cost(S_AXIS[xi + 1]);
						const dy = y0 > 0 ? (y1 - y0) / y0 : 0;
						const dc = c0 > 0 ? (c1 - c0) / c0 : 0;
						row.push(dc !== 0 ? dy / dc : NaN);
					}
					elas.push(row);
				}
				out.elas = elas;
			} },
			{ fn: () => {
				const meanByS = [];
				for (let xi = 0; xi < N; xi++) meanByS.push(efficiencyFor(rainYears, p.rc, p.area, p.demand, S_AXIS[xi]).mean);
				const rec = [];
				for (let yi = 0; yi < N; yi++) {
					const tariff = TARIFF_AXIS[yi];
					const row = [];
					for (let xi = 0; xi < N; xi++) {
						const saving = meanByS[xi] * p.demand * tariff;
						const investment = cost(S_AXIS[xi]) * p.exchange;
						row.push(saving > 0 ? investment / saving : Infinity);
					}
					rec.push(row);
				}
				out.rec = rec;
			} },
			{ fn: () => {
				out.calendar = representativeYear(p);
			} },
			{ fn: () => {
				out.yearMatrix = monthlyMatrix(rainYears.slice(0, 30), p.rc, p.area, p.demand, p.tank);
			} },
			{ fn: () => {
				const grid = [];
				for (let yi = 0; yi < N; yi++) {
					const rain = RAIN_AXIS[yi];
					const ry = generateRainYears(effectiveRain(rain, p.altitude), p.deviation, 40);
					const row = [];
					for (let xi = 0; xi < N; xi++) {
						const mean = efficiencyFor(ry, p.rc, p.area, p.demand, S_AXIS[xi]).mean;
						row.push(mean / cost(S_AXIS[xi]));
					}
					grid.push(row);
				}
				out.surfBenefit = grid;
			} },
			{ fn: () => {
				const grid = [];
				for (let yi = 0; yi < N; yi++) {
					const demand = p.demand * DEMAND_FRAC[yi];
					const row = [];
					for (let xi = 0; xi < N; xi++) {
						const mean = efficiencyFor(rainYears, p.rc, p.area, demand, S_AXIS[xi]).mean;
						row.push(mean * demand * p.tariff);
					}
					grid.push(row);
				}
				out.surfSaving = grid;
			} }
		];
		let i = 0;
		const tick = () => {
			if (cancelled) return;
			if (i >= steps.length) {
				setData(out);
				setProgress(100);
				return;
			}
			steps[i].fn();
			i++;
			setProgress(Math.round(i / steps.length * 100));
			setTimeout(tick, 0);
		};
		tick();
		return () => {
			cancelled = true;
		};
	}, [
		p.rain,
		p.deviation,
		p.rc,
		p.area,
		p.demand,
		p.tank,
		p.exchange,
		p.tariff,
		p.altitude
	]);
	const curS = S_AXIS.reduce((best, s, i) => Math.abs(s - p.tank) < Math.abs(S_AXIS[best] - p.tank) ? i : best, 0);
	const curArea = AREA_FRAC.reduce((best, f, i) => Math.abs(f - 1) < Math.abs(AREA_FRAC[best] - 1) ? i : best, 0);
	const curDemand = DEMAND_FRAC.reduce((best, f, i) => Math.abs(f - 1) < Math.abs(DEMAND_FRAC[best] - 1) ? i : best, 0);
	const curTariff = TARIFF_AXIS.reduce((best, t, i) => Math.abs(t - p.tariff) < Math.abs(TARIFF_AXIS[best] - p.tariff) ? i : best, 0);
	const curRain = RAIN_AXIS.reduce((best, t, i) => Math.abs(t - p.rain) < Math.abs(RAIN_AXIS[best] - p.rain) ? i : best, 0);
	const optS = r.optimum ? S_AXIS.reduce((best, s, i) => Math.abs(s - r.optimum) < Math.abs(S_AXIS[best] - r.optimum) ? i : best, 0) : null;
	const pick = (patch) => setP((prev) => ({
		...prev,
		...patch
	}));
	const calGrid = (() => {
		if (!data) return null;
		const days = data.calendar;
		const grid = [];
		for (let m = 0; m < 12; m++) {
			const row = [];
			for (let d = 0; d < 31; d++) {
				const day = days[[
					0,
					31,
					59,
					90,
					120,
					151,
					181,
					212,
					243,
					273,
					304,
					334
				][m] + d];
				if (!day) {
					row.push(NaN);
					continue;
				}
				if (calMetric === "tank") row.push(p.tank > 0 ? day.stored / p.tank : 0);
				else if (calMetric === "rain") row.push(Math.min(1, day.rain / 25));
				else row.push(Math.min(1, day.deficit / (p.demand / 365)));
			}
			grid.push(row);
		}
		return grid;
	})();
	const calMonth = (() => {
		const acc = [
			0,
			31,
			59,
			90,
			120,
			151,
			181,
			212,
			243,
			273,
			304,
			334
		];
		for (let m = 11; m >= 0; m--) if (calDay >= acc[m]) return m;
		return 0;
	})();
	const calDayOfMonth = calDay - [
		0,
		31,
		59,
		90,
		120,
		151,
		181,
		212,
		243,
		273,
		304,
		334
	][calMonth];
	return /* @__PURE__ */ jsxs("section", {
		id: "mapas",
		className: "section decision-maps",
		children: [
			/* @__PURE__ */ jsxs("div", {
				className: "section-heading",
				children: [
					/* @__PURE__ */ jsx("span", {
						className: "eyebrow",
						children: "07 / MAPAS DE DECISIÓN"
					}),
					/* @__PURE__ */ jsx("h2", { children: "Mapas de calor y superficies de respuesta" }),
					/* @__PURE__ */ jsx("p", { children: "Cada celda usa el mismo motor de balance diario y Monte Carlo del simulador, con 40 años simulados por celda. Mueve el cursor sobre un mapa para ver los valores y cargar ese escenario." })
				]
			}),
			/* @__PURE__ */ jsxs("div", {
				className: "maps-toolbar",
				children: [/* @__PURE__ */ jsxs("label", {
					className: "cb-toggle",
					children: [/* @__PURE__ */ jsx("input", {
						type: "checkbox",
						checked: colorblind,
						onChange: (e) => setColorblind(e.target.checked)
					}), /* @__PURE__ */ jsx("span", { children: "Paleta para daltónicos (azul–blanco–dorado)" })]
				}), progress < 100 && /* @__PURE__ */ jsxs("span", {
					className: "map-progress",
					children: [
						/* @__PURE__ */ jsx(Loader2, {
							size: 15,
							className: "spin"
						}),
						" Calculando tu mapa… ",
						progress,
						"%",
						/* @__PURE__ */ jsx("span", {
							className: "map-progress-bar",
							children: /* @__PURE__ */ jsx("span", { style: { width: `${progress}%` } })
						})
					]
				})]
			}),
			/* @__PURE__ */ jsxs("div", {
				className: "maps-sub",
				children: [/* @__PURE__ */ jsxs("span", {
					className: "maps-sub-title",
					children: [/* @__PURE__ */ jsx(Map, { size: 16 }), " Mapas de calor"]
				}), !easy && /* @__PURE__ */ jsx("div", {
					className: "map-tabs",
					children: [
						"Mapa de eficiencia",
						"Mapa de elasticidad",
						"Mapa de recuperación",
						"Calendario de lluvia y tanque",
						"Mapa de años"
					].map((t, i) => /* @__PURE__ */ jsx("button", {
						className: heatTab === i ? "map-tab active" : "map-tab",
						onClick: () => setTab(i),
						children: t
					}, t))
				})]
			}),
			/* @__PURE__ */ jsxs("div", {
				className: "maps-grid",
				children: [
					heatTab === 0 && /* @__PURE__ */ jsx(HeatmapGrid, {
						title: "Mapa de eficiencia",
						grid: data?.eff ?? null,
						xValues: S_AXIS,
						yValues: AREA_FRAC.map((f) => p.area * f),
						normalize: (v) => v,
						colorblind,
						xLabel: "Tanque (S)",
						yLabel: "Superficie (A)",
						valueLabel: "Eficiencia",
						formatX: fmtS,
						formatY: fmtArea,
						formatV: percent,
						legendLabels: [
							"0%",
							"50%",
							"100%"
						],
						marker: {
							xi: curS,
							yi: curArea
						},
						star: optS != null ? {
							xi: optS,
							yi: curArea
						} : null,
						onPick: (xi, yi) => pick({
							tank: S_AXIS[xi],
							area: p.area * AREA_FRAC[yi]
						}),
						howToRead: [
							"Mientras más verde, más agua de lluvia aprovechas.",
							"Busca la estrella dorada: es el tamaño de tanque más conveniente para tu techo.",
							"El punto pulsante \"Estás aquí\" es tu escenario actual."
						],
						interpretation: data ? `Con tu techo actual, pasar de ${fmtS(p.tank)} a ${fmtS(S_AXIS[Math.min(19, curS + 4)])} sube la eficiencia de ${percent(data.eff[curArea][curS])} a ${percent(data.eff[curArea][Math.min(19, curS + 4)])}.` : null
					}),
					heatTab === 1 && /* @__PURE__ */ jsx(HeatmapGrid, {
						title: "Mapa de elasticidad",
						grid: data?.elas ?? null,
						xValues: S_AXIS,
						yValues: DEMAND_FRAC.map((f) => p.demand * f),
						normalize: (v) => Math.max(0, Math.min(1, v / 2)),
						gray: (v) => !Number.isFinite(v),
						colorblind,
						xLabel: "Tanque (S)",
						yLabel: "Demanda",
						valueLabel: "Elasticidad e",
						formatX: fmtS,
						formatY: fmtDemand,
						formatV: (v) => Number.isFinite(v) ? v.toFixed(2) : "—",
						legendLabels: [
							"e<1 (sobredim.)",
							"e≈1",
							"e>1 (crecer)"
						],
						marker: {
							xi: curS,
							yi: curDemand
						},
						star: optS != null ? {
							xi: optS,
							yi: curDemand
						} : null,
						contourLevel: 1,
						onPick: (xi, yi) => pick({
							tank: S_AXIS[xi],
							demand: p.demand * DEMAND_FRAC[yi]
						}),
						howToRead: [
							"Zona verde (e > 1): conviene crecer el tanque, la eficiencia gana más que el costo.",
							"Zona roja (e < 1): el tanque está sobredimensionado.",
							"La línea dorada es la frontera óptima donde e = 1."
						],
						interpretation: data ? `Tu elasticidad actual es e ≈ ${Number.isFinite(data.elas[curDemand][curS]) ? data.elas[curDemand][curS].toFixed(2) : "—"}. ${data.elas[curDemand][curS] < 1 ? "Tanque sobredimensionado: aumentar tamaño cuesta más de lo que aporta." : "Aún conviene crecer el tanque."}` : null
					}),
					heatTab === 2 && /* @__PURE__ */ jsx(HeatmapGrid, {
						title: "Mapa de recuperación de la inversión",
						grid: data?.rec ?? null,
						xValues: S_AXIS,
						yValues: TARIFF_AXIS,
						normalize: (v) => v > 50 ? 0 : 1 - Math.min(1, v / 50),
						gray: (v) => v > 50,
						colorblind,
						xLabel: "Tanque (S)",
						yLabel: "Tarifa (MXN/m³)",
						valueLabel: "Recuperación",
						formatX: fmtS,
						formatY: fmtTariff,
						formatV: (v) => v > 50 ? "No recuperable" : `${v.toFixed(1)} años`,
						legendLabels: [
							">50 años",
							"25 años",
							"<5 años"
						],
						marker: {
							xi: curS,
							yi: curTariff
						},
						star: optS != null ? {
							xi: optS,
							yi: curTariff
						} : null,
						onPick: (xi, yi) => pick({
							tank: S_AXIS[xi],
							tariff: TARIFF_AXIS[yi]
						}),
						howToRead: [
							"Verde = se recupera rápido; rojo = tarda muchos años; gris = no recuperable.",
							"Cada celda combina un tamaño de tanque con una tarifa de agua.",
							"Toca \"Usar este escenario\" para cargar esos valores en el simulador."
						],
						interpretation: data ? `Con tu tarifa actual, la recuperación es ${data.rec[curTariff][curS] > 50 ? "mayor a 50 años (no recuperable en horizonte razonable)" : `${data.rec[curTariff][curS].toFixed(1)} años`}.` : null
					}),
					heatTab === 3 && /* @__PURE__ */ jsxs("article", {
						className: "map-card",
						children: [
							/* @__PURE__ */ jsx("header", {
								className: "map-card-head",
								children: /* @__PURE__ */ jsx("h3", { children: "Calendario de lluvia y tanque" })
							}),
							/* @__PURE__ */ jsx("div", {
								className: "cal-controls",
								children: [
									"tank",
									"rain",
									"deficit"
								].map((m) => /* @__PURE__ */ jsx("button", {
									className: calMetric === m ? "map-tab active" : "map-tab",
									onClick: () => setCalMetric(m),
									children: m === "tank" ? "Nivel del tanque" : m === "rain" ? "Lluvia diaria" : "Déficit"
								}, m))
							}),
							/* @__PURE__ */ jsx(HeatmapGrid, {
								title: "Calendario",
								grid: calGrid,
								xValues: Array.from({ length: 31 }, (_, i) => i + 1),
								yValues: Array.from({ length: 12 }, (_, i) => i + 1),
								normalize: (v) => v,
								colorblind,
								xLabel: "Día",
								yLabel: "Mes",
								valueLabel: calMetric === "tank" ? "Tanque" : calMetric === "rain" ? "Lluvia" : "Déficit",
								formatX: (v) => `${Math.round(v)}`,
								formatY: (v) => MONTHS[Math.round(v) - 1] ?? "",
								formatV: (v) => percent(v),
								legendLabels: [
									"vacío",
									"medio",
									"lleno"
								],
								marker: {
									xi: calDayOfMonth,
									yi: calMonth
								},
								howToRead: [
									"Cada celda es un día del año representativo (mismo que la escena animada).",
									"El punto dorado marca el día seleccionado; muévelo con el deslizador.",
									calMetric === "tank" ? "Verde = tanque lleno; rojo = tanque vacío." : ""
								],
								interpretation: null
							}),
							/* @__PURE__ */ jsx("input", {
								className: "cal-slider",
								type: "range",
								min: "0",
								max: "364",
								value: calDay,
								onChange: (e) => setCalDay(Number(e.target.value)),
								"aria-label": "Día del año"
							}),
							/* @__PURE__ */ jsxs("p", {
								className: "cal-day-label",
								children: [
									"Día ",
									calDay + 1,
									" · ",
									MONTHS[calMonth],
									" ",
									calDayOfMonth + 1,
									data && calMetric === "tank" && ` · Tanque ${data.calendar[calDay]?.stored.toFixed(1) ?? "—"} de ${p.tank} m³`
								]
							})
						]
					}),
					heatTab === 4 && /* @__PURE__ */ jsx(HeatmapGrid, {
						title: "Mapa de años",
						grid: data?.yearMatrix ?? null,
						xValues: Array.from({ length: 12 }, (_, i) => i + 1),
						yValues: Array.from({ length: 30 }, (_, i) => i + 1),
						normalize: (v) => v,
						colorblind,
						xLabel: "Mes",
						yLabel: "Año simulado",
						valueLabel: "Eficiencia mensual",
						formatX: (v) => MONTHS[Math.round(v) - 1] ?? "",
						formatY: (v) => `A${Math.round(v)}`,
						formatV: percent,
						legendLabels: [
							"0%",
							"50%",
							"100%"
						],
						howToRead: [
							"Cada fila es un año simulado; cada columna un mes.",
							"Los años secos muestran meses rojos; los húmedos, verdes.",
							"Sirve para ver la variabilidad entre años."
						],
						interpretation: null
					})
				]
			}),
			/* @__PURE__ */ jsxs("div", {
				className: "maps-sub",
				children: [/* @__PURE__ */ jsxs("span", {
					className: "maps-sub-title",
					children: [/* @__PURE__ */ jsx(Layers, { size: 16 }), " Superficies de respuesta 3D"]
				}), !easy && /* @__PURE__ */ jsx("div", {
					className: "map-tabs",
					children: [
						"Superficie de eficiencia",
						"Superficie de costo-beneficio",
						"Superficie de ahorro"
					].map((t, i) => /* @__PURE__ */ jsx("button", {
						className: sTab === i ? "map-tab active" : "map-tab",
						onClick: () => setSurfTab(i),
						children: t
					}, t))
				})]
			}),
			/* @__PURE__ */ jsxs("div", {
				className: "maps-grid",
				children: [
					sTab === 0 && /* @__PURE__ */ jsx(Surface3D, {
						title: "Superficie de eficiencia",
						grid: data?.surfEff ?? null,
						xValues: S_AXIS,
						yValues: AREA_FRAC.map((f) => p.area * f),
						xLabel: "Tanque (S)",
						yLabel: "Superficie (A)",
						zLabel: "Eficiencia Y",
						formatX: fmtS,
						formatY: fmtArea,
						colorblind,
						current: {
							xi: curS,
							yi: curArea
						},
						star: optS != null ? {
							xi: optS,
							yi: curArea
						} : null,
						howToRead: [
							"La altura representa la eficiencia volumétrica.",
							"El punto dorado es tu escenario actual; la estrella, el óptimo.",
							"Arrastra para girar y observa dónde se aplana la superficie."
						],
						interpretation: data ? `La eficiencia se estabiliza al crecer el tanque: la pendiente disminuye hacia la derecha.` : null
					}),
					sTab === 1 && /* @__PURE__ */ jsx(Surface3D, {
						title: "Superficie de costo-beneficio",
						grid: data?.surfBenefit ?? null,
						xValues: S_AXIS,
						yValues: RAIN_AXIS,
						xLabel: "Tanque (S)",
						yLabel: "Lluvia anual",
						zLabel: "Y / C(S) (eficiencia por dólar)",
						formatX: fmtS,
						formatY: fmtRain,
						colorblind,
						current: {
							xi: curS,
							yi: curRain
						},
						star: optS != null ? {
							xi: optS,
							yi: curRain
						} : null,
						howToRead: [
							"La altura es la eficiencia obtenida por cada dólar invertido.",
							"La estrella marca el máximo: el mejor retorno.",
							"La \"Vista desde arriba\" muestra curvas de nivel del beneficio."
						],
						interpretation: data ? `Mayor lluvia y tanques pequeños suelen dar mejor retorno por dólar, hasta que la eficiencia se satura.` : null
					}),
					sTab === 2 && /* @__PURE__ */ jsx(Surface3D, {
						title: "Superficie de ahorro",
						grid: data?.surfSaving ?? null,
						xValues: S_AXIS,
						yValues: DEMAND_FRAC.map((f) => p.demand * f),
						xLabel: "Tanque (S)",
						yLabel: "Demanda",
						zLabel: "Ahorro anual (MXN)",
						formatX: fmtS,
						formatY: fmtDemand,
						colorblind,
						current: {
							xi: curS,
							yi: curDemand
						},
						star: optS != null ? {
							xi: optS,
							yi: curDemand
						} : null,
						howToRead: [
							"La altura es el ahorro anual estimado en pesos.",
							"Mayor demanda y mayor tanque elevan el ahorro hasta saturarse.",
							"Compara con el costo para decidir si conviene invertir."
						],
						interpretation: null
					})
				]
			}),
			/* @__PURE__ */ jsx("p", {
				className: "disclaimer",
				children: "Resultados ilustrativos. Herramienta demostrativa; no sustituye un estudio hidrológico ni financiero específico del sitio. Cada celda se calcula con 40 años simulados para cargar rápido; los valores exactos del simulador usan 500 años."
			})
		]
	});
}
// src/components/home/states-section.tsx
/**
* Sección "Estados de México: la altitud y la lluvia" (sección 06.5).
* Muestra cómo la altitud sobre el nivel del mar cambia la lluvia efectiva por
* efecto orográfico, con fotografías de distintos paisajes del país. Cada tarjeta
* permite cargar su escenario (lluvia + altitud) en el simulador.
*
* No recalcula la física: usa `effectiveRain()` del motor para mostrar la lluvia
* efectiva de cada estado de forma transparente. Los valores de lluvia y altitud
* son referenciales e ilustrativos, no mediciones oficiales.
*/
var STATES = [
	{
		name: "Veracruz",
		region: "Costa tropical",
		altitude: 20,
		rain: 1500,
		img: "https://images.hostinger.com/d834a7ac-0133-441e-a91f-661a991b4c0f/91263875-a650-4380-9631-1cd5b80ec54a.png",
		srcset: "https://images.hostinger.com/d834a7ac-0133-441e-a91f-661a991b4c0f/91263875-a650-4380-9631-1cd5b80ec54a.png?width=375 375w, https://images.hostinger.com/d834a7ac-0133-441e-a91f-661a991b4c0f/91263875-a650-4380-9631-1cd5b80ec54a.png?width=768 768w, https://images.hostinger.com/d834a7ac-0133-441e-a91f-661a991b4c0f/91263875-a650-4380-9631-1cd5b80ec54a.png 1024w",
		alt: "Paisaje tropical costero de Veracruz con vegetación verde y un tinaco de captación pluvial junto a una palmera bajo lluvia intensa.",
		note: "Baja altitud y lluvia abundante: la captación es muy favorable casi todo el año."
	},
	{
		name: "Estado de México",
		region: "Valle alto (Toluca)",
		altitude: 2680,
		rain: 800,
		img: "https://images.hostinger.com/d834a7ac-0133-441e-a91f-661a991b4c0f/003faf90-bcff-4969-b685-64beb966c99b.png",
		srcset: "https://images.hostinger.com/d834a7ac-0133-441e-a91f-661a991b4c0f/003faf90-bcff-4969-b685-64beb966c99b.png?width=375 375w, https://images.hostinger.com/d834a7ac-0133-441e-a91f-661a991b4c0f/003faf90-bcff-4969-b685-64beb966c99b.png?width=768 768w, https://images.hostinger.com/d834a7ac-0133-441e-a91f-661a991b4c0f/003faf90-bcff-4969-b685-64beb966c99b.png 1024w",
		alt: "Valle alto cerca de Toluca con pinos, el Nevado de Toluca al fondo y un edificio universitario con tanque verde de captación pluvial.",
		note: "Gran altitud: el efecto orográfico aumenta la lluvia respecto a la costa, pese a menos precipitación base."
	},
	{
		name: "Sonora",
		region: "Desierto",
		altitude: 500,
		rain: 350,
		img: "https://images.hostinger.com/d834a7ac-0133-441e-a91f-661a991b4c0f/aa3442c7-d71c-42af-8a33-0c239c750c3d.png",
		srcset: "https://images.hostinger.com/d834a7ac-0133-441e-a91f-661a991b4c0f/aa3442c7-d71c-42af-8a33-0c239c750c3d.png?width=375 375w, https://images.hostinger.com/d834a7ac-0133-441e-a91f-661a991b4c0f/aa3442c7-d71c-42af-8a33-0c239c750c3d.png?width=768 768w, https://images.hostinger.com/d834a7ac-0133-441e-a91f-661a991b4c0f/aa3442c7-d71c-42af-8a33-0c239c750c3d.png 1024w",
		alt: "Paisaje desértico de Sonora con cactáceas, tierra seca y un tinaco de almacenamiento junto a una casa de adobe bajo sol intenso.",
		note: "Poca lluvia y baja altitud: la captación apenas cubre una fracción de la demanda."
	},
	{
		name: "Chiapas",
		region: "Sierra y bosque de niebla",
		altitude: 2200,
		rain: 2e3,
		img: "https://images.hostinger.com/d834a7ac-0133-441e-a91f-661a991b4c0f/2bb1b1fa-0390-419d-b91d-d5a94f77fc3b.png",
		srcset: "https://images.hostinger.com/d834a7ac-0133-441e-a91f-661a991b4c0f/2bb1b1fa-0390-419d-b91d-d5a94f77fc3b.png?width=375 375w, https://images.hostinger.com/d834a7ac-0133-441e-a91f-661a991b4c0f/2bb1b1fa-0390-419d-b91d-d5a94f77fc3b.png?width=768 768w, https://images.hostinger.com/d834a7ac-0133-441e-a91f-661a991b4c0f/2bb1b1fa-0390-419d-b91d-d5a94f77fc3b.png 1024w",
		alt: "Bosque de niebla montañoso en Chiapas con niebla sobre montañas verdes y un edificio comunitario con sistema de captación pluvial.",
		note: "Lluvia muy alta y sierra: la altitud multiplica aún más una precipitación ya abundante."
	},
	{
		name: "Baja California Sur",
		region: "Costa árida",
		altitude: 200,
		rain: 150,
		img: "https://images.hostinger.com/d834a7ac-0133-441e-a91f-661a991b4c0f/2e7bec50-a74d-4280-b3a3-b3abc01fff4f.png",
		srcset: "https://images.hostinger.com/d834a7ac-0133-441e-a91f-661a991b4c0f/2e7bec50-a74d-4280-b3a3-b3abc01fff4f.png?width=375 375w, https://images.hostinger.com/d834a7ac-0133-441e-a91f-661a991b4c0f/2e7bec50-a74d-4280-b3a3-b3abc01fff4f.png?width=768 768w, https://images.hostinger.com/d834a7ac-0133-441e-a91f-661a991b4c0f/2e7bec50-a74d-4280-b3a3-b3abc01fff4f.png 1024w",
		alt: "Paisaje costero árido de Baja California Sur con vegetación seca, cactáceas y una casa con tinaco cerca del mar.",
		note: "La región más seca del país: la captación pluvial requiere tanques grandes y demanda modesta."
	}
];
function StatesSection({ p, setP }) {
	const load = (s) => {
		setP((prev) => ({
			...prev,
			rain: s.rain,
			altitude: s.altitude
		}));
		document.getElementById("simulador")?.scrollIntoView({ behavior: "smooth" });
	};
	return /* @__PURE__ */ jsxs("section", {
		id: "estados",
		className: "section states-section",
		children: [
			/* @__PURE__ */ jsxs("div", {
				className: "section-heading",
				children: [
					/* @__PURE__ */ jsx("span", {
						className: "eyebrow",
						children: "06.5 / ALTITUD Y LLUVIA EN MÉXICO"
					}),
					/* @__PURE__ */ jsx("h2", { children: "No llueve igual en todo el país." }),
					/* @__PURE__ */ jsxs("p", { children: [
						"La ",
						/* @__PURE__ */ jsx("b", { children: "altitud sobre el nivel del mar" }),
						" es un factor clave: al elevarse el aire húmedo sobre las montañas se enfría y condensa, aumentando la lluvia (efecto orográfico). Por eso la costa y la sierra reciben precipitaciones muy distintas. El simulador ajusta la lluvia efectiva con un factor orográfico ilustrativo de ",
						/* @__PURE__ */ jsx("b", { children: "+8% por cada 1000 m" }),
						"."
					] })
				]
			}),
			/* @__PURE__ */ jsx("div", {
				className: "states-grid",
				children: STATES.map((s, i) => {
					const eff = effectiveRain(s.rain, s.altitude);
					const delta = eff - s.rain;
					return /* @__PURE__ */ jsx(Reveal, {
						className: "state-reveal",
						delay: i * 70,
						children: /* @__PURE__ */ jsx(TiltCard, {
							max: 8,
							scale: 1.02,
							className: "state-tilt",
							children: /* @__PURE__ */ jsxs("article", {
								className: "state-card",
								children: [/* @__PURE__ */ jsx("img", {
									src: s.img,
									srcSet: s.srcset,
									sizes: "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw",
									alt: s.alt,
									loading: "lazy",
									className: "state-photo"
								}), /* @__PURE__ */ jsxs("div", {
									className: "state-body",
									children: [
										/* @__PURE__ */ jsxs("header", { children: [/* @__PURE__ */ jsx("h3", { children: s.name }), /* @__PURE__ */ jsx("span", {
											className: "state-region",
											children: s.region
										})] }),
										/* @__PURE__ */ jsxs("div", {
											className: "state-facts",
											children: [/* @__PURE__ */ jsxs("span", { children: [
												/* @__PURE__ */ jsx(Mountain, { size: 14 }),
												" ",
												s.altitude.toLocaleString("es-MX"),
												" m"
											] }), /* @__PURE__ */ jsxs("span", { children: [
												/* @__PURE__ */ jsx(MapPin, { size: 14 }),
												" ",
												s.rain,
												" mm base"
											] })]
										}),
										/* @__PURE__ */ jsxs("p", {
											className: "state-eff",
											children: [
												"Lluvia efectiva: ",
												/* @__PURE__ */ jsxs("b", { children: [eff.toFixed(0), " mm"] }),
												delta > .5 && /* @__PURE__ */ jsxs("small", { children: [
													" (+",
													delta.toFixed(0),
													" por altitud)"
												] })
											]
										}),
										/* @__PURE__ */ jsx("p", {
											className: "state-note",
											children: s.note
										}),
										/* @__PURE__ */ jsxs("button", {
											className: "state-load",
											onClick: () => load(s),
											children: [/* @__PURE__ */ jsx(ArrowDownToLine, { size: 15 }), " Cargar en el simulador"]
										})
									]
								})]
							})
						})
					}, s.name);
				})
			}),
			/* @__PURE__ */ jsx("p", {
				className: "disclaimer",
				children: "Valores de lluvia y altitud ilustrativos y referenciales, no mediciones oficiales. El factor orográfico (+8% por 1000 m) es un supuesto simplificado para que la altitud influya de forma transparente en el resultado."
			})
		]
	});
}
// src/components/home/experiments-table.tsx
/**
* Sección "Laboratorio de experimentos" (sección 08.5).
* Tabla comparativa de experimentos virtuales con cálculos reales: cada
* experimento guarda un conjunto completo de entradas (incluida la altitud) y se
* recalcula con el MISMO motor `simulate()` del simulador, de modo que las
* cifras mostradas son coherentes con la herramienta.
*
* El usuario puede: guardar el escenario actual como experimento, cargar un
* experimento en el simulador, eliminarlo y limpiar la tabla. La tabla arranca
* con tres experimentos de ejemplo en distintos contextos del país.
*/
var nextId = 100;
var SEED = [
	{
		id: 1,
		name: "Caso base (Fonseca)",
		inputs: { ...defaults }
	},
	{
		id: 2,
		name: "Toluca — sierra alta",
		inputs: {
			...defaults,
			rain: 800,
			altitude: 2680,
			tank: 60,
			roofType: "metal",
			rc: .95
		}
	},
	{
		id: 3,
		name: "Veracruz — costa tropical",
		inputs: {
			...defaults,
			rain: 1500,
			altitude: 20,
			tank: 60,
			roofType: "clay",
			rc: .82
		}
	}
];
function Row({ exp, onLoad, onDelete }) {
	const r = useMemo(() => simulate(exp.inputs), [exp.inputs]);
	const i = exp.inputs;
	return /* @__PURE__ */ jsxs("tr", { children: [
		/* @__PURE__ */ jsx("td", {
			className: "exp-name",
			children: exp.name
		}),
		/* @__PURE__ */ jsxs("td", { children: [i.altitude.toLocaleString("es-MX"), " m"] }),
		/* @__PURE__ */ jsxs("td", { children: [i.rain, " mm"] }),
		/* @__PURE__ */ jsxs("td", { children: [r.effectiveRain.toFixed(0), " mm"] }),
		/* @__PURE__ */ jsxs("td", { children: [i.area.toLocaleString("es-MX"), " m²"] }),
		/* @__PURE__ */ jsxs("td", { children: [i.demand.toLocaleString("es-MX"), " m³"] }),
		/* @__PURE__ */ jsxs("td", { children: [i.tank, " m³"] }),
		/* @__PURE__ */ jsxs("td", {
			className: "exp-roof",
			children: [getRoofType(i.roofType).name, /* @__PURE__ */ jsxs("small", { children: [
				getRoofShape(i.roofShape).name,
				" · rc ",
				(i.rc * getRoofShape(i.roofShape).rcMult).toFixed(2)
			] })]
		}),
		/* @__PURE__ */ jsx("td", {
			className: "exp-key",
			children: percent(r.mean)
		}),
		/* @__PURE__ */ jsxs("td", { children: [
			percent(r.dry),
			" / ",
			percent(r.median),
			" / ",
			percent(r.wet)
		] }),
		/* @__PURE__ */ jsx("td", { children: money(r.investment) }),
		/* @__PURE__ */ jsx("td", { children: money(r.saving) }),
		/* @__PURE__ */ jsx("td", {
			className: "exp-key",
			children: r.payback > 50 ? ">50 años" : `${r.payback.toFixed(1)} a`
		}),
		/* @__PURE__ */ jsxs("td", {
			className: "exp-actions",
			children: [/* @__PURE__ */ jsx("button", {
				className: "exp-btn load",
				onClick: onLoad,
				"aria-label": `Cargar ${exp.name}`,
				children: /* @__PURE__ */ jsx(Upload, { size: 14 })
			}), /* @__PURE__ */ jsx("button", {
				className: "exp-btn del",
				onClick: onDelete,
				"aria-label": `Eliminar ${exp.name}`,
				children: /* @__PURE__ */ jsx(Trash2, { size: 14 })
			})]
		})
	] });
}
function ExperimentsTable({ p, setP }) {
	const [experiments, setExperiments] = useState(SEED);
	const [name, setName] = useState("");
	const save = () => {
		const label = name.trim() || `Experimento ${experiments.length + 1}`;
		setExperiments((prev) => [...prev, {
			id: nextId++,
			name: label,
			inputs: { ...p }
		}]);
		setName("");
	};
	const load = (exp) => {
		setP({ ...exp.inputs });
		document.getElementById("simulador")?.scrollIntoView({ behavior: "smooth" });
	};
	const remove = (id) => setExperiments((prev) => prev.filter((e) => e.id !== id));
	const clear = () => setExperiments([]);
	return /* @__PURE__ */ jsxs("section", {
		id: "experimentos",
		className: "section experiments-section",
		children: [
			/* @__PURE__ */ jsxs("div", {
				className: "section-heading",
				children: [
					/* @__PURE__ */ jsx("span", {
						className: "eyebrow",
						children: "08.5 / LABORATORIO DE EXPERIMENTOS"
					}),
					/* @__PURE__ */ jsx("h2", { children: "Compara experimentos virtuales con cálculos reales." }),
					/* @__PURE__ */ jsx("p", { children: "Guarda el escenario actual del simulador como un experimento y compáralo lado a lado con otros. Cada fila se recalcula con el mismo motor de 500 años del simulador, incluyendo el ajuste por altitud. Los supuestos se mantienen etiquetados y transparentes." })
				]
			}),
			/* @__PURE__ */ jsxs("div", {
				className: "exp-save-bar",
				children: [
					/* @__PURE__ */ jsx(FlaskConical, { size: 18 }),
					/* @__PURE__ */ jsx("input", {
						type: "text",
						placeholder: "Nombre del experimento (opcional)",
						value: name,
						onChange: (e) => setName(e.target.value),
						maxLength: 40
					}),
					/* @__PURE__ */ jsxs("button", {
						className: "gold-button",
						onClick: save,
						children: [/* @__PURE__ */ jsx(Save, { size: 16 }), " Guardar experimento actual"]
					}),
					/* @__PURE__ */ jsxs("button", {
						className: "reset",
						onClick: clear,
						children: [/* @__PURE__ */ jsx(Eraser, { size: 16 }), " Limpiar tabla"]
					})
				]
			}),
			/* @__PURE__ */ jsx("div", {
				className: "exp-table-wrap",
				children: /* @__PURE__ */ jsxs("table", {
					className: "exp-table",
					children: [/* @__PURE__ */ jsx("thead", { children: /* @__PURE__ */ jsxs("tr", { children: [
						/* @__PURE__ */ jsx("th", { children: "Experimento" }),
						/* @__PURE__ */ jsx("th", { children: "Altitud" }),
						/* @__PURE__ */ jsx("th", { children: "Lluvia base" }),
						/* @__PURE__ */ jsx("th", { children: "Lluvia efectiva" }),
						/* @__PURE__ */ jsx("th", { children: "Área" }),
						/* @__PURE__ */ jsx("th", { children: "Demanda" }),
						/* @__PURE__ */ jsx("th", { children: "Tanque" }),
						/* @__PURE__ */ jsx("th", { children: "Techo (rc)" }),
						/* @__PURE__ */ jsx("th", { children: "Eficiencia" }),
						/* @__PURE__ */ jsx("th", { children: "Seco / medio / húmedo" }),
						/* @__PURE__ */ jsx("th", { children: "Inversión" }),
						/* @__PURE__ */ jsx("th", { children: "Ahorro/año" }),
						/* @__PURE__ */ jsx("th", { children: "Recuperación" }),
						/* @__PURE__ */ jsx("th", { children: "Acciones" })
					] }) }), /* @__PURE__ */ jsxs("tbody", { children: [experiments.length === 0 && /* @__PURE__ */ jsx("tr", { children: /* @__PURE__ */ jsx("td", {
						colSpan: 14,
						className: "exp-empty",
						children: "Aún no hay experimentos. Ajusta el simulador y pulsa «Guardar experimento actual»."
					}) }), experiments.map((exp) => /* @__PURE__ */ jsx(Row, {
						exp,
						onLoad: () => load(exp),
						onDelete: () => remove(exp.id)
					}, exp.id))] })]
				})
			}),
			/* @__PURE__ */ jsx("p", {
				className: "disclaimer",
				children: "Cálculos reales con el motor Monte Carlo de 500 años del simulador. Los experimentos se guardan solo en esta sesión del navegador; no se envían ni almacenan en un servidor."
			})
		]
	});
}
// src/components/home/simulator.tsx
/**
* Simulador interactivo (sección 03 / Laboratorio interactivo).
* Componente central de la página: mantiene las entradas `p` (Inputs) en estado,
* ejecuta el motor `simulate(p)` con useMemo y muestra resultados, gráficas,
* comparación de escenarios, casos demo, modo fácil/experto y mapas de decisión.
* Todos los cálculos numéricos viven en `@/lib/simulation` y `@/lib/heatmap`.
*/
var fields = [
	{
		key: "rain",
		label: "Precipitación media anual",
		unit: "mm/año",
		min: 300,
		max: 3e3,
		step: 1
	},
	{
		key: "altitude",
		label: "Altitud sobre el nivel del mar",
		unit: "m",
		min: 0,
		max: 5e3,
		step: 10
	},
	{
		key: "deviation",
		label: "Variabilidad interanual (DE)",
		unit: "mm",
		min: 0,
		max: 1e3,
		step: 1
	},
	{
		key: "area",
		label: "Superficie de captación",
		unit: "m²",
		min: 10,
		max: 1e4,
		step: .1
	},
	{
		key: "rc",
		label: "Coeficiente de escurrimiento",
		unit: "rc",
		min: .1,
		max: 1,
		step: .01
	},
	{
		key: "demand",
		label: "Demanda anual no potable",
		unit: "m³/año",
		min: 1,
		max: 2e4,
		step: 1
	},
	{
		key: "tank",
		label: "Capacidad del tanque",
		unit: "m³",
		min: 5,
		max: 200,
		step: 1
	},
	{
		key: "exchange",
		label: "Tipo de cambio",
		unit: "MXN/USD",
		min: 1,
		max: 50,
		step: .1
	},
	{
		key: "tariff",
		label: "Tarifa evitada (hipotética, editable)",
		unit: "MXN/m³",
		min: 0,
		max: 200,
		step: 1
	}
];
var cases = [
	{
		area: 1989.2,
		demand: 5862,
		ref: [
			24.7,
			29.6,
			36.2
		]
	},
	{
		area: 1152.7,
		demand: 1727,
		ref: [
			48.8,
			57.9,
			68.6
		]
	},
	{
		area: 1556,
		demand: 3324,
		ref: [
			33.9,
			40.7,
			51.7
		]
	}
];
function InfoDot({ text }) {
	return /* @__PURE__ */ jsxs("span", {
		className: "info-dot",
		tabIndex: 0,
		role: "button",
		"aria-label": `Información: ${text}`,
		children: ["?", /* @__PURE__ */ jsx("span", {
			className: "info-tip",
			children: text
		})]
	});
}
function Summary({ r }) {
	return /* @__PURE__ */ jsxs("div", {
		className: "metrics",
		children: [
			/* @__PURE__ */ jsxs("article", { children: [
				/* @__PURE__ */ jsxs("span", { children: ["Eficiencia media ", /* @__PURE__ */ jsx(InfoDot, { text: "Fracción de la demanda anual de agua no potable que se logra cubrir con la lluvia captada." })] }),
				/* @__PURE__ */ jsx("strong", { children: /* @__PURE__ */ jsx(AnimatedNumber, {
					value: r.mean,
					format: "percent"
				}) }),
				/* @__PURE__ */ jsxs("small", { children: [
					"Seco ",
					percent(r.dry),
					" · medio ",
					percent(r.median),
					" · húmedo ",
					percent(r.wet)
				] })
			] }),
			/* @__PURE__ */ jsxs("article", { children: [
				/* @__PURE__ */ jsxs("span", { children: ["Inversión estimada ", /* @__PURE__ */ jsx(InfoDot, { text: "Costo inicial del tanque, calculado con la función de costo o ingresado a mano." })] }),
				/* @__PURE__ */ jsx("strong", { children: /* @__PURE__ */ jsx(AnimatedNumber, {
					value: r.investment,
					format: "money"
				}) }),
				/* @__PURE__ */ jsx("small", { children: "Pesos mexicanos · costo inicial" })
			] }),
			/* @__PURE__ */ jsxs("article", { children: [
				/* @__PURE__ */ jsxs("span", { children: ["Ahorro anual estimado ", /* @__PURE__ */ jsx(InfoDot, { text: "Ahorro anual: eficiencia media × demanda × tarifa evitada." })] }),
				/* @__PURE__ */ jsx("strong", { children: /* @__PURE__ */ jsx(AnimatedNumber, {
					value: r.saving,
					format: "money"
				}) }),
				/* @__PURE__ */ jsx("small", { children: r.payback > 50 ? "No recuperable en horizonte razonable" : `Recuperación simple: ${r.payback.toFixed(1)} años` })
			] }),
			/* @__PURE__ */ jsxs("article", { children: [
				/* @__PURE__ */ jsxs("span", { children: ["Óptimo por elasticidad ", /* @__PURE__ */ jsx(InfoDot, { text: "Primer tamaño de tanque donde aumentar capacidad cuesta proporcionalmente más que la eficiencia que aporta." })] }),
				/* @__PURE__ */ jsx("strong", { children: r.optimum ? `${r.optimum} m³` : "Sin cruce" }),
				/* @__PURE__ */ jsx("small", { children: "Primer tamaño con e ≤ 1 en el barrido" })
			] })
		]
	});
}
function Simulator() {
	const [p, setP] = useState(defaults);
	const [demo, setDemo] = useState(0);
	const [compare, setCompare] = useState(false);
	const [alt, setAlt] = useState({
		tank: 100,
		area: 1989.2
	});
	const [error, setError] = useState("");
	const [mode, setMode] = useState("expert");
	const r = useMemo(() => simulate(p), [p]);
	const alternative = useMemo(() => compare ? simulate({
		...p,
		...alt
	}) : null, [
		p,
		alt,
		compare
	]);
	const update = (key, value, min, max) => {
		const n = Number(value);
		if (value.trim() === "" || !Number.isFinite(n) || n < min || n > max) {
			setError(`Introduce un valor entre ${min} y ${max}.`);
			return;
		}
		setError("");
		setP((prev) => ({
			...prev,
			[key]: n,
			...key === "rc" ? { roofType: "custom" } : {}
		}));
	};
	return /* @__PURE__ */ jsxs(Fragment, { children: [
		/* @__PURE__ */ jsx(SceneSection, {
			p,
			setP
		}),
		/* @__PURE__ */ jsxs("section", {
			id: "simulador",
			className: "section simulator",
			children: [
				/* @__PURE__ */ jsxs("div", {
					className: "section-heading",
					children: [
						/* @__PURE__ */ jsx("span", {
							className: "eyebrow",
							children: "03 / LABORATORIO INTERACTIVO"
						}),
						/* @__PURE__ */ jsx("h2", { children: "Tu contexto. 500 años posibles." }),
						/* @__PURE__ */ jsx("p", { children: "Ajusta los datos y observa cómo cambia la viabilidad de captar lluvia." })
					]
				}),
				/* @__PURE__ */ jsxs("div", {
					className: "mode-toggle",
					children: [/* @__PURE__ */ jsxs("button", {
						className: mode === "expert" ? "mode-btn active" : "mode-btn",
						onClick: () => setMode("expert"),
						children: [/* @__PURE__ */ jsx(SlidersHorizontal, { size: 16 }), " Modo experto"]
					}), /* @__PURE__ */ jsx("button", {
						className: mode === "easy" ? "mode-btn active" : "mode-btn",
						onClick: () => setMode("easy"),
						children: "Modo fácil"
					})]
				}),
				mode === "easy" && /* @__PURE__ */ jsx(EasyMode, {
					p,
					setP
				}),
				/* @__PURE__ */ jsxs("div", {
					className: mode === "easy" ? "sim-layout easy-layout" : "sim-layout",
					children: [/* @__PURE__ */ jsxs("div", {
						className: mode === "easy" ? "controls hidden" : "controls",
						children: [
							/* @__PURE__ */ jsxs("h3", { children: [/* @__PURE__ */ jsx(SlidersHorizontal, { size: 20 }), " Configura el escenario"] }),
							/* @__PURE__ */ jsxs("div", {
								className: "roof-picker",
								children: [
									/* @__PURE__ */ jsxs("label", { children: [
										/* @__PURE__ */ jsx(Home, { size: 14 }),
										" Tipo de techo ",
										/* @__PURE__ */ jsx(InfoDot, { text: "El tipo de techo determina el coeficiente de escurrimiento (rc): la fracción de la lluvia que llega al tanque. Una lamina metalica aporta casi toda el agua; un techo verde, muy poca." })
									] }),
									/* @__PURE__ */ jsx("div", {
										className: "roof-chips",
										children: ROOF_TYPES.map((r) => /* @__PURE__ */ jsxs("button", {
											className: p.roofType === r.key ? "roof-chip active" : "roof-chip",
											onClick: () => setP((prev) => ({
												...prev,
												roofType: r.key,
												rc: r.rc
											})),
											title: r.note,
											children: [
												/* @__PURE__ */ jsx("i", { style: { background: r.color } }),
												r.name,
												/* @__PURE__ */ jsxs("small", { children: ["rc ", r.rc.toFixed(2)] })
											]
										}, r.key))
									}),
									/* @__PURE__ */ jsxs("div", {
										className: "roof-material",
										children: [/* @__PURE__ */ jsx("span", {
											className: "easy-sublabel",
											children: "Forma del techo"
										}), /* @__PURE__ */ jsx("div", {
											className: "roof-chips",
											children: ROOF_SHAPES.map((s) => /* @__PURE__ */ jsx("button", {
												className: p.roofShape === s.key ? "roof-chip active" : "roof-chip",
												onClick: () => setP((prev) => ({
													...prev,
													roofShape: s.key
												})),
												title: s.note,
												children: s.name
											}, s.key))
										})]
									})
								]
							}),
							/* @__PURE__ */ jsx("div", {
								className: "field-grid",
								children: fields.map((f) => /* @__PURE__ */ jsxs("label", {
									htmlFor: f.key,
									children: [
										/* @__PURE__ */ jsx("span", { children: f.label }),
										/* @__PURE__ */ jsxs("div", {
											className: "numeric",
											children: [/* @__PURE__ */ jsx("input", {
												id: f.key,
												type: "number",
												min: f.min,
												max: f.max,
												step: f.step,
												value: p[f.key],
												onChange: (e) => update(f.key, e.target.value, f.min, f.max)
											}), /* @__PURE__ */ jsx("small", { children: f.unit })]
										}),
										/* @__PURE__ */ jsx("input", {
											"aria-label": `${f.label}, deslizador`,
											type: "range",
											min: f.min,
											max: f.max,
											step: f.step,
											value: p[f.key],
											onChange: (e) => update(f.key, e.target.value, f.min, f.max)
										})
									]
								}, f.key))
							}),
							p.altitude > 0 && /* @__PURE__ */ jsxs("p", {
								className: "altitude-note",
								children: [
									/* @__PURE__ */ jsx("b", { children: "Altitud activa:" }),
									" la lluvia efectiva es ",
									/* @__PURE__ */ jsxs("b", { children: [r.effectiveRain.toFixed(0), " mm/año"] }),
									" (",
									((r.effectiveRain / p.rain - 1) * 100).toFixed(0),
									"% más por efecto orográfico). La altitud importa: no llueve igual en costa, valle o sierra."
								]
							}),
							/* @__PURE__ */ jsxs("label", {
								className: "manual",
								children: [
									"Sobrescribir inversión (MXN)",
									/* @__PURE__ */ jsx("input", {
										type: "number",
										min: "0",
										max: "100000000",
										value: p.manual,
										onChange: (e) => update("manual", e.target.value, 0, 1e8)
									}),
									/* @__PURE__ */ jsxs("small", { children: [
										"0 = cálculo automático por capacidad y tipo de cambio. C(S) = ",
										cost(p.tank).toFixed(2),
										" USD × ",
										p.exchange,
										" MXN/USD."
									] })
								]
							}),
							error && /* @__PURE__ */ jsx("p", {
								role: "alert",
								className: "error",
								children: error
							}),
							/* @__PURE__ */ jsxs("div", {
								className: "actions",
								children: [/* @__PURE__ */ jsx("button", {
									className: "gold-button",
									onClick: () => {
										setCompare(!compare);
										setAlt({
											tank: 100,
											area: p.area
										});
									},
									children: "Comparar escenarios"
								}), /* @__PURE__ */ jsxs("button", {
									className: "reset",
									onClick: () => {
										setP({ ...defaults });
										setDemo(0);
										setCompare(false);
										setError("");
									},
									children: [/* @__PURE__ */ jsx(RotateCcw, { size: 16 }), " Restablecer"]
								})]
							}),
							/* @__PURE__ */ jsx("p", {
								className: "tiny",
								children: "Semilla fija 2026 · actualización reproducible · sin enviar datos"
							})
						]
					}), /* @__PURE__ */ jsxs("div", {
						className: "summary",
						children: [
							/* @__PURE__ */ jsxs("div", {
								className: "live-label",
								children: [/* @__PURE__ */ jsx("span", {}), " RESULTADO DEL ESCENARIO"]
							}),
							/* @__PURE__ */ jsx(Summary, { r }),
							/* @__PURE__ */ jsxs("div", {
								className: "interpretation",
								children: [
									/* @__PURE__ */ jsx("h3", { children: "¿Qué significa para tu proyecto?" }),
									/* @__PURE__ */ jsxs("p", { children: [
										"Con ",
										/* @__PURE__ */ jsxs("b", { children: [p.tank, " m³"] }),
										" se cubre en promedio ",
										/* @__PURE__ */ jsx("b", { children: percent(r.mean) }),
										" de la demanda; en un año seco bajaría a ",
										/* @__PURE__ */ jsx("b", { children: percent(r.dry) }),
										"."
									] }),
									p.altitude > 0 && /* @__PURE__ */ jsxs("p", { children: [
										"Por estar a ",
										/* @__PURE__ */ jsxs("b", { children: [p.altitude.toLocaleString("es-MX"), " m"] }),
										" de altitud, la lluvia efectiva sube a ",
										/* @__PURE__ */ jsxs("b", { children: [r.effectiveRain.toFixed(0), " mm"] }),
										" (efecto orográfico)."
									] }),
									/* @__PURE__ */ jsxs("p", { children: [
										r.elasticity < 1 ? "Tanque sobredimensionado por elasticidad: aumentar capacidad aporta menos eficiencia relativa que costo." : r.elasticity > 1 ? "Tanque subdimensionado por elasticidad: el incremento relativo de eficiencia supera el de costo." : "El tanque se encuentra en el umbral de elasticidad.",
										" e ≈ ",
										r.elasticity.toFixed(3),
										"."
									] }),
									/* @__PURE__ */ jsx("small", { children: "Diagnóstico aproximado con el intervalo de 5 m³ más cercano; no es un óptimo financiero global." })
								]
							}),
							/* @__PURE__ */ jsxs("div", {
								className: "beta",
								children: [
									"Ajuste Beta por momentos: α = ",
									Number.isFinite(r.alpha) ? r.alpha.toFixed(2) : "no definido",
									" · β = ",
									Number.isFinite(r.beta) ? r.beta.toFixed(2) : "no definido",
									/* @__PURE__ */ jsx("br", {}),
									"DE de eficiencia: ",
									percent(r.sd)
								]
							}),
							/* @__PURE__ */ jsxs("div", {
								className: "reference",
								children: [
									/* @__PURE__ */ jsx("b", { children: "Valores del artículo (Fonseca et al., 2023)" }),
									/* @__PURE__ */ jsxs("p", { children: [
										"Caso ",
										demo + 1,
										", S = 60 m³: seco ",
										cases[demo].ref[0],
										"% · medio ",
										cases[demo].ref[1],
										"% · húmedo ",
										cases[demo].ref[2],
										"%."
									] }),
									/* @__PURE__ */ jsx("small", { children: "Referencia fija; no se recalcula al modificar entradas. El modelo sintético no reproduce la serie diaria del artículo." })
								]
							})
						]
					})]
				}),
				compare && alternative && /* @__PURE__ */ jsxs("div", {
					className: "comparison",
					children: [
						/* @__PURE__ */ jsx("h3", { children: "Comparación de escenarios" }),
						/* @__PURE__ */ jsxs("div", {
							className: "alt-controls",
							children: [/* @__PURE__ */ jsxs("label", { children: ["Tanque alternativo (m³)", /* @__PURE__ */ jsx("input", {
								type: "number",
								min: "5",
								max: "200",
								value: alt.tank,
								onChange: (e) => {
									const n = Number(e.target.value);
									if (n >= 5 && n <= 200) setAlt({
										...alt,
										tank: n
									});
								}
							})] }), /* @__PURE__ */ jsxs("label", { children: ["Superficie alternativa (m²)", /* @__PURE__ */ jsx("input", {
								type: "number",
								min: "10",
								max: "10000",
								value: alt.area,
								onChange: (e) => {
									const n = Number(e.target.value);
									if (n >= 10 && n <= 1e4) setAlt({
										...alt,
										area: n
									});
								}
							})] })]
						}),
						/* @__PURE__ */ jsx("div", {
							className: "comparison-columns",
							children: [{
								title: "Escenario Base",
								result: r
							}, {
								title: "Escenario Alternativo",
								result: alternative
							}].map((v) => /* @__PURE__ */ jsxs("article", { children: [
								/* @__PURE__ */ jsx("h4", { children: v.title }),
								/* @__PURE__ */ jsxs("p", { children: ["Eficiencia: ", /* @__PURE__ */ jsx("b", { children: percent(v.result.mean) })] }),
								/* @__PURE__ */ jsxs("p", { children: ["Inversión: ", money(v.result.investment)] }),
								/* @__PURE__ */ jsxs("p", { children: ["Ahorro anual: ", money(v.result.saving)] }),
								/* @__PURE__ */ jsxs("p", { children: ["Recuperación: ", v.result.payback > 50 ? "No recuperable en horizonte razonable" : `${v.result.payback.toFixed(1)} años`] })
							] }, v.title))
						}),
						/* @__PURE__ */ jsxs("p", {
							className: alternative.mean >= r.mean ? "positive" : "negative",
							children: [
								alternative.mean >= r.mean ? /* @__PURE__ */ jsx(ArrowUp, { size: 18 }) : /* @__PURE__ */ jsx(ArrowDown, { size: 18 }),
								" ",
								(100 * (alternative.mean - r.mean)).toFixed(2),
								" puntos porcentuales de eficiencia"
							]
						}),
						/* @__PURE__ */ jsxs("p", {
							className: alternative.investment <= r.investment ? "positive" : "negative",
							children: [
								alternative.investment <= r.investment ? /* @__PURE__ */ jsx(ArrowDown, { size: 18 }) : /* @__PURE__ */ jsx(ArrowUp, { size: 18 }),
								" Diferencia de inversión: ",
								money(alternative.investment - r.investment)
							]
						}),
						/* @__PURE__ */ jsx("small", { children: "Una inversión manual sobrescrita se aplica a ambos escenarios; usa 0 para comparar costos por capacidad." })
					]
				}),
				/* @__PURE__ */ jsx("p", {
					className: "disclaimer",
					children: "Resultados ilustrativos. Herramienta demostrativa; no sustituye un estudio hidrológico ni financiero específico del sitio."
				})
			]
		}),
		/* @__PURE__ */ jsx(Charts, {
			r,
			p
		}),
		/* @__PURE__ */ jsx(ExtraCharts, {
			r,
			p
		}),
		/* @__PURE__ */ jsx(DecisionMaps, {
			p,
			setP,
			mode,
			r
		}),
		/* @__PURE__ */ jsxs("section", {
			id: "calculo",
			className: "section calculation",
			children: [
				/* @__PURE__ */ jsx("span", {
					className: "eyebrow",
					children: "05 / MÉTODO AUDITABLE"
				}),
				/* @__PURE__ */ jsx("h2", { children: "Cómo se calcula" }),
				/* @__PURE__ */ jsx(Formulas, {})
			]
		}),
		/* @__PURE__ */ jsxs("section", {
			id: "casos",
			className: "section demos",
			children: [
				/* @__PURE__ */ jsx("span", {
					className: "eyebrow",
					children: "06 / CASOS DE EXPLORACIÓN"
				}),
				/* @__PURE__ */ jsx("h2", { children: "Un estudio publicado. Tres puntos de partida." }),
				/* @__PURE__ */ jsx("p", { children: "Casos inspirados en la Universidad de Santander (Fonseca et al., 2023, Urban Water Journal)." }),
				/* @__PURE__ */ jsx("div", {
					className: "demo-grid",
					children: cases.map((c, i) => /* @__PURE__ */ jsxs("button", {
						className: demo === i ? "demo active" : "demo",
						onClick: () => {
							setP({
								...defaults,
								area: c.area,
								demand: c.demand
							});
							setDemo(i);
							setError("");
							document.getElementById("simulador")?.scrollIntoView({ behavior: "smooth" });
						},
						children: [
							/* @__PURE__ */ jsxs("span", { children: ["CASO 0", i + 1] }),
							/* @__PURE__ */ jsxs("strong", { children: [c.area, " m²"] }),
							/* @__PURE__ */ jsxs("small", { children: [c.demand, " m³/año de demanda"] }),
							/* @__PURE__ */ jsx("span", { children: "Cargar escenario →" })
						]
					}, i))
				})
			]
		}),
		/* @__PURE__ */ jsx(StatesSection, {
			p,
			setP
		}),
		/* @__PURE__ */ jsx(ExperimentsTable, {
			p,
			setP
		})
	] });
}
function Formulas() {
	return /* @__PURE__ */ jsx("div", {
		className: "formula-list",
		children: [
			[
				"Captación diaria",
				"qᵢ = rc · máx(0, dᵢ − d꜀) · A / 1000 [m³/día]",
				"dᵢ: lluvia diaria (mm); d꜀ = 1 mm de primer desecho; A: captación (m²). rc = 0.90 para azotea de concreto y 0.85 para plaza empedrada."
			],
			[
				"Balance y eficiencia",
				"sᵢ = mín(S, máx(0, sᵢ₋₁ + qᵢ − Dᵢ))\nDefᵢ = máx(0, Dᵢ − (qᵢ + sᵢ₋₁))\nY = 1 − ΣDefᵢ / ΣDᵢ",
				"S: tanque (m³); s: almacenamiento (m³); D: demanda (m³/día). Tanque vacío al iniciar cada año."
			],
			[
				"Demanda por uso",
				"Vₛ = Vd · C · P · td\nVₚ = Q · L · A · f\nVⱼ = ΣQop · tᵢ",
				"Sanitarios: Vd = 4.85 L/descarga; C = 2 descargas/persona/día; P personas y td días/año. Pisos: Q caudal (L/min), L tiempo por m² (min/m²), A área (m²), f lavados/año. Riego: Qop (L/min), tᵢ (min/año). Dividir litros entre 1000 para m³. El motor utiliza la demanda anual ingresada."
			],
			[
				"Variabilidad y ajuste Beta",
				"α = ȳ · [ȳ(1 − ȳ)/var(y) − 1]\nβ = α · (1/ȳ − 1)",
				"Cuantiles empíricos 0.15, 0.50 y 0.85: seco, medio y húmedo. Beta ajustada por momentos, solo si los parámetros son positivos."
			],
			[
				"Elasticidad y costo",
				"e(S) = (ΔY/Y) / (ΔC/C)\nC(S) = 12,462 + 33.3 · S si S < 81\nC(S) = 23,157 + 27.3 · S si S ≥ 81",
				"Costo en USD, capacidad en m³. Umbral e = 1: e < 1 indica sobredimensionamiento. Barrido 5–200 m³, paso 5; salto de costo en 81 m³."
			],
			[
				"Motor Monte Carlo y recuperación",
				"Lluvia anual ∼ Normal(μ, σ), truncada en ≥ 300 mm\nAhorro = Ȳ · demanda · tarifa\nRecuperación = inversión / ahorro",
				"500 años; lluvia con probabilidad diaria 0.45 y profundidad exponencial reescalada al total anual. Demanda constante. Sin descuento, mantenimiento, inflación ni crecimiento de tarifa; recuperación simple."
			],
			[
				"Altitud y efecto orográfico",
				"rain_efectiva = rain · (1 + 0.08 · altitud / 1000)\naltitud en metros sobre el nivel del mar",
				"La lluvia no cae igual en todo el territorio: las zonas altas (sierras, mesetas) reciben más precipitación por el ascenso forzado del aire húmedo (efecto orográfico). El coeficiente +8% por cada 1000 m es un supuesto ilustrativo y transparente, NO una medición real. Con altitud = 0 m no hay ajuste y se conservan intactos los valores del caso de estudio (Fonseca et al., 2023)."
			]
		].map(([title, formula, description], i) => /* @__PURE__ */ jsxs("details", { children: [
			/* @__PURE__ */ jsxs("summary", { children: [
				/* @__PURE__ */ jsxs("span", { children: ["0", i + 1] }),
				title,
				/* @__PURE__ */ jsx("b", { children: "+" })
			] }),
			/* @__PURE__ */ jsx("pre", { children: formula }),
			/* @__PURE__ */ jsx("p", { children: description })
		] }, title))
	});
}
// src/components/home/science.tsx
function Science() {
	const nodes = [
		{
			x: 140,
			y: 50,
			t: "Precipitación"
		},
		{
			x: 460,
			y: 50,
			t: "Variabilidad climática"
		},
		{
			x: 780,
			y: 50,
			t: "Demanda"
		},
		{
			x: 140,
			y: 170,
			t: "Almacenamiento"
		},
		{
			x: 460,
			y: 170,
			t: "Eficiencia volumétrica"
		},
		{
			x: 780,
			y: 170,
			t: "Costo de inversión"
		},
		{
			x: 300,
			y: 290,
			t: "Periodo de recuperación"
		},
		{
			x: 650,
			y: 290,
			t: "Riesgo técnico-financiero"
		}
	];
	return /* @__PURE__ */ jsxs(Fragment, { children: [
		/* @__PURE__ */ jsxs("section", {
			id: "ruta",
			className: "section roadmap",
			children: [
				/* @__PURE__ */ jsx("span", {
					className: "eyebrow",
					children: "07 / RUTA CIENTÍFICA"
				}),
				/* @__PURE__ */ jsx("h2", { children: "Del prototipo a un modelo validado." }),
				/* @__PURE__ */ jsx("p", {
					className: "roadmap-label",
					children: "Hoja de ruta del proyecto completo (requiere calibración con datos reales)"
				}),
				/* @__PURE__ */ jsx("div", {
					className: "network",
					children: /* @__PURE__ */ jsxs("svg", {
						viewBox: "0 0 920 345",
						role: "img",
						"aria-label": "Red Bayesiana propuesta: relaciones entre precipitación, demanda, almacenamiento, costo, eficiencia y riesgo",
						children: [
							/* @__PURE__ */ jsx("defs", { children: /* @__PURE__ */ jsx("marker", {
								id: "arrow",
								markerWidth: "8",
								markerHeight: "8",
								refX: "7",
								refY: "4",
								orient: "auto",
								children: /* @__PURE__ */ jsx("path", {
									d: "M0 0L8 4L0 8",
									fill: "#12A5BB"
								})
							}) }),
							[
								[1, 0],
								[0, 4],
								[2, 4],
								[3, 4],
								[3, 5],
								[4, 6],
								[5, 6],
								[4, 7],
								[6, 7]
							].map(([a, b], i) => /* @__PURE__ */ jsx("path", {
								d: `M${nodes[a].x} ${nodes[a].y + 20}L${nodes[b].x} ${nodes[b].y - 22}`,
								stroke: "#12A5BB",
								fill: "none",
								strokeWidth: "2",
								markerEnd: "url(#arrow)"
							}, i)),
							nodes.map((n) => /* @__PURE__ */ jsxs("g", { children: [/* @__PURE__ */ jsx("rect", {
								x: n.x - 128,
								y: n.y - 22,
								width: "256",
								height: "44",
								rx: "7",
								fill: "white",
								stroke: "#0E5A8A"
							}), /* @__PURE__ */ jsx("text", {
								x: n.x,
								y: n.y + 5,
								textAnchor: "middle",
								fill: "#0E5A8A",
								fontSize: "15",
								children: n.t
							})] }, n.t))
						]
					})
				}),
				/* @__PURE__ */ jsx("div", {
					className: "timeline",
					children: [
						"Datos",
						"Red bayesiana",
						"Elasticidad costo–eficiencia",
						"Monte Carlo y validación"
					].map((s, i) => /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsxs("span", { children: ["FASE 0", i + 1] }), /* @__PURE__ */ jsx("h3", { children: s })] }, s))
				}),
				/* @__PURE__ */ jsx("p", {
					className: "tiny",
					children: "El simulador actual ejecuta Monte Carlo sintético, no inferencia en una red bayesiana calibrada."
				})
			]
		}),
		/* @__PURE__ */ jsxs("section", {
			id: "ciencia",
			className: "section open-science",
			children: [/* @__PURE__ */ jsxs("div", { children: [
				/* @__PURE__ */ jsx("span", {
					className: "eyebrow",
					children: "08 / MODELO UAEMéx"
				}),
				/* @__PURE__ */ jsx("h2", { children: "La ciencia es un bien público." }),
				/* @__PURE__ */ jsx("p", { children: "El conocimiento financiado con recursos públicos debe estar al alcance de todas las personas. Metodología, supuestos y código serán abiertos y documentados." })
			] }), /* @__PURE__ */ jsxs("div", {
				className: "principles",
				children: [
					/* @__PURE__ */ jsxs("p", { children: [/* @__PURE__ */ jsx(BookOpen, {}), " Acceso abierto y derecho a la ciencia"] }),
					/* @__PURE__ */ jsxs("p", { children: [/* @__PURE__ */ jsx(Globe, {}), " Multilingüismo: una interfaz en español"] }),
					/* @__PURE__ */ jsxs("p", { children: [/* @__PURE__ */ jsx(ShieldCheck, {}), " Calidad, impacto social, equidad e inclusión"] })
				]
			})]
		}),
		/* @__PURE__ */ jsxs("section", {
			className: "section transparency",
			children: [
				/* @__PURE__ */ jsx("span", {
					className: "eyebrow",
					children: "09 / TRANSPARENCIA Y LÍMITES"
				}),
				/* @__PURE__ */ jsx("h2", { children: "Una herramienta para explorar, no para dictaminar." }),
				/* @__PURE__ */ jsx("p", { children: "Herramienta demostrativa; no sustituye un estudio hidrológico ni financiero específico del sitio. Los valores precargados son ilustrativos y provienen de un caso publicado (Fonseca et al., 2023); el modelo bayesiano completo aún requiere validación." }),
				/* @__PURE__ */ jsxs("div", {
					className: "limits",
					children: [/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("h3", { children: "Supuestos explícitos" }), /* @__PURE__ */ jsx("p", { children: "Demanda diaria constante, días de lluvia independientes, 1 mm de primer desecho, tanque inicialmente vacío y sin pérdidas por evaporación. No incorpora estacionalidad, calidad del agua ni mantenimiento." })] }), /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("h3", { children: "Unidades y fuentes" }), /* @__PURE__ */ jsx("p", { children: "Lluvia en mm; área en m²; volumen en m³; costos en USD y MXN. Costo semicontinuo y referencias de eficiencia del caso de Fonseca et al. (2023). Tipo de cambio y tarifa hipotéticos editables." })] })]
				})
			]
		})
	] });
}
// src/components/home/gallery.tsx
/**
* Sección "Galería" — muestra fotografías reales de captación pluvial para
* hacer la página más visual y atractiva. No realiza cálculos; solo presenta
* imágenes con leyendas que refuerzan el propósito del proyecto.
* Cada tarjeta tiene efecto tilt 3D y entrada al hacer scroll.
*/
var SHOTS = [
	{
		src: "https://images.hostinger.com/d834a7ac-0133-441e-a91f-661a991b4c0f/ccce0c04-25fc-4713-8440-a317afd82d94.png",
		srcset: "https://images.hostinger.com/d834a7ac-0133-441e-a91f-661a991b4c0f/ccce0c04-25fc-4713-8440-a317afd82d94.png?width=375 375w, https://images.hostinger.com/d834a7ac-0133-441e-a91f-661a991b4c0f/ccce0c04-25fc-4713-8440-a317afd82d94.png?width=768 768w, https://images.hostinger.com/d834a7ac-0133-441e-a91f-661a991b4c0f/ccce0c04-25fc-4713-8440-a317afd82d94.png?width=1024 1024w, https://images.hostinger.com/d834a7ac-0133-441e-a91f-661a991b4c0f/ccce0c04-25fc-4713-8440-a317afd82d94.png 1280w",
		alt: "Gota de lluvia a punto de caer de una hoja verde con reflejos dorados.",
		caption: "Cada gota es un recurso. La lluvia que cae sobre tu techo puede convertirse en agua útil.",
		tag: "El recurso"
	},
	{
		src: "https://images.hostinger.com/d834a7ac-0133-441e-a91f-661a991b4c0f/aa7c31dd-c8c5-4a2a-aef2-3ec234794a69.png",
		srcset: "https://images.hostinger.com/d834a7ac-0133-441e-a91f-661a991b4c0f/aa7c31dd-c8c5-4a2a-aef2-3ec234794a69.png?width=375 375w, https://images.hostinger.com/d834a7ac-0133-441e-a91f-661a991b4c0f/aa7c31dd-c8c5-4a2a-aef2-3ec234794a69.png?width=768 768w, https://images.hostinger.com/d834a7ac-0133-441e-a91f-661a991b4c0f/aa7c31dd-c8c5-4a2a-aef2-3ec234794a69.png?width=1024 1024w, https://images.hostinger.com/d834a7ac-0133-441e-a91f-661a991b4c0f/aa7c31dd-c8c5-4a2a-aef2-3ec234794a69.png 1280w",
		alt: "Tanques de almacenamiento de agua verde y blanco instalados junto a un edificio escolar, conectados por bajantes.",
		caption: "El almacenamiento: tanques que guardan la lluvia para los días sin precipitación.",
		tag: "El almacenamiento"
	},
	{
		src: "https://images.hostinger.com/d834a7ac-0133-441e-a91f-661a991b4c0f/8758795a-a7d0-410d-8f82-5c95ad4afd0b.png",
		srcset: "https://images.hostinger.com/d834a7ac-0133-441e-a91f-661a991b4c0f/8758795a-a7d0-410d-8f82-5c95ad4afd0b.png?width=375 375w, https://images.hostinger.com/d834a7ac-0133-441e-a91f-661a991b4c0f/8758795a-a7d0-410d-8f82-5c95ad4afd0b.png?width=768 768w, https://images.hostinger.com/d834a7ac-0133-441e-a91f-661a991b4c0f/8758795a-a7d0-410d-8f82-5c95ad4afd0b.png?width=1024 1024w, https://images.hostinger.com/d834a7ac-0133-441e-a91f-661a991b4c0f/8758795a-a7d0-410d-8f82-5c95ad4afd0b.png 1280w",
		alt: "Huerto y jardineras regados con agua de lluvia mediante irrigación por goteo en un espacio comunitario.",
		caption: "El uso: riego de jardines y huertos, sanitarios y lavado, todo con agua no potable.",
		tag: "El uso"
	}
];
function Gallery() {
	return /* @__PURE__ */ jsxs("section", {
		id: "galeria",
		className: "section gallery-section",
		children: [/* @__PURE__ */ jsxs("div", {
			className: "section-heading",
			children: [
				/* @__PURE__ */ jsx("span", {
					className: "eyebrow",
					children: "11 / GALERÍA"
				}),
				/* @__PURE__ */ jsx("h2", { children: "De la lluvia al uso: el ciclo completo." }),
				/* @__PURE__ */ jsx("p", { children: "El recorrido del agua de lluvia, desde que cae hasta que se aprovecha. Imágenes ilustrativas de sistemas reales de captación pluvial." })
			]
		}), /* @__PURE__ */ jsx("div", {
			className: "gallery-grid",
			children: SHOTS.map((s, i) => /* @__PURE__ */ jsx(Reveal, {
				className: "gallery-reveal",
				delay: i * 90,
				children: /* @__PURE__ */ jsx(TiltCard, {
					max: 9,
					scale: 1.02,
					className: "gallery-tilt",
					children: /* @__PURE__ */ jsxs("figure", {
						className: "gallery-card",
						children: [/* @__PURE__ */ jsx("img", {
							src: s.src,
							srcSet: s.srcset,
							sizes: "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw",
							alt: s.alt,
							loading: "lazy",
							className: "gallery-photo"
						}), /* @__PURE__ */ jsxs("figcaption", { children: [/* @__PURE__ */ jsx("span", { children: s.tag }), /* @__PURE__ */ jsx("p", { children: s.caption })] })]
					})
				})
			}, s.tag))
		})]
	});
}
// src/components/home/faq.tsx
var FAQS = [
	{
		q: "¿El agua de lluvia es potable?",
		a: "No directamente. En este simulador el agua de lluvia se destina a usos no potables: sanitarios, riego y lavado de patios o autos. Para consumo humano requeriría un tratamiento y desinfección específica que aquí no se modela."
	},
	{
		q: "¿Cuánto cuesta un tanque?",
		a: "El simulador usa una función de costo semicontinua (en USD, convertida a MXN con un tipo de cambio editable): C(S) = 12,462 + 33.3·S para S < 81 m³, y C(S) = 23,157 + 27.3·S para S ≥ 81 m³. Puedes sobrescribir el monto con una cotización real."
	},
	{
		q: "¿Qué significa \"eficiencia volumétrica\"?",
		a: "Es la fracción de la demanda anual de agua no potable que se logra cubrir con lluvia captada. Un 80% significa que cuatro de cada cinco metros cúbicos demandados salieron del tanque en lugar de la red pública."
	},
	{
		q: "¿Por qué importa el año seco o el húmedo?",
		a: "La lluvia varía mucho de un año a otro. El percentil 15 (año seco) y el 85 (año húmedo) muestran los escenarios extremos: un tanque que basta en un año húmedo puede quedarse corto en uno seco. Decidir solo con el promedio oculta ese riesgo."
	},
	{
		q: "¿Esto reemplaza un estudio técnico?",
		a: "No. Es una herramienta demostrativa para explorar escenarios. Los valores precargados son ilustrativos y provienen de un caso publicado (Fonseca et al., 2023). Un proyecto real necesita un estudio hidrológico y financiero específico del sitio."
	}
];
function Faq() {
	return /* @__PURE__ */ jsxs("section", {
		id: "faq",
		className: "section faq-section",
		children: [/* @__PURE__ */ jsxs("div", {
			className: "section-heading",
			children: [/* @__PURE__ */ jsx("span", {
				className: "eyebrow",
				children: "10 / PREGUNTAS FRECUENTES"
			}), /* @__PURE__ */ jsx("h2", { children: "Dudas comunes, respuestas claras." })]
		}), /* @__PURE__ */ jsx("div", {
			className: "faq-list",
			children: FAQS.map((f) => /* @__PURE__ */ jsxs("details", { children: [/* @__PURE__ */ jsxs("summary", { children: [f.q, /* @__PURE__ */ jsx("b", { children: "+" })] }), /* @__PURE__ */ jsx("p", { children: f.a })] }, f.q))
		})]
	});
}
// src/components/home/mini-game.tsx
/**
* Minijuego didáctico "Reto Captación Pluvial" (sección 09).
*
* Un juego corto que enseña, mediante decisiones, el corazón del proyecto:
* elegir bien el TAMAÑO del tanque y el TECHO según el contexto climático.
*
* Cómo se juega:
*  1. Se elige un nivel (casa, escuela, edificio) con su clima, demanda y presupuesto.
*  2. En la fase de preparación se elige: material del techo, forma del techo y
*     tamaño del tanque (con costo real C(S) en MXN), sin pasarse del presupuesto.
*  3. Al pulsar «Simular el año» se ejecuta el MISMO motor `simulate()` de 500 años
*     y el año representativo `representativeYear()` para la animación mensual.
*  4. Se muestra eficiencia, agua captada, desperdiciada y faltante, con estrellas
*     y un mensaje educativo. Todo está etiquetado como ilustrativo.
*
* Los resultados son ILUSTRATIVOS: usan el mismo modelo sintético del simulador,
* no mediciones reales de campo. La idea es que el jugador entienda el trade-off
* entre tamaño de tanque, costo y aprovechamiento del agua.
*/
var EXCHANGE = 18;
var LEVELS = [
	{
		id: 0,
		name: "Casa familiar",
		icon: Home,
		rain: 1e3,
		deviation: 200,
		area: 80,
		demand: 60,
		altitude: 0,
		budget: 3e5,
		hint: "Una casa en clima medio. Poco techo, demanda modesta de sanitarios."
	},
	{
		id: 1,
		name: "Escuela primaria",
		icon: School,
		rain: 600,
		deviation: 150,
		area: 600,
		demand: 800,
		altitude: 0,
		budget: 3e5,
		hint: "Una escuela en zona semiárida. Poca lluvia y mucha demanda: ¡cuidado con quedarte corto!"
	},
	{
		id: 2,
		name: "Edificio urbano",
		icon: Building2,
		rain: 1500,
		deviation: 250,
		area: 1500,
		demand: 3e3,
		altitude: 0,
		budget: 52e4,
		hint: "Un edificio en la costa, con mucha lluvia. El reto es no desperdiciar agua."
	}
];
var TANK_OPTIONS = [
	{
		label: "Pequeño",
		size: 20
	},
	{
		label: "Mediano",
		size: 50
	},
	{
		label: "Grande",
		size: 100
	},
	{
		label: "Muy grande",
		size: 150
	}
];
/** Construye las entradas del motor a partir del nivel y las elecciones. */
function buildInputs(level, roofType, roofShape, tank) {
	const mat = getRoofType(roofType);
	return {
		rain: level.rain,
		deviation: level.deviation,
		area: level.area,
		rc: mat.rc,
		roofType,
		roofShape,
		demand: level.demand,
		tank,
		exchange: EXCHANGE,
		tariff: 25,
		manual: 0,
		altitude: level.altitude
	};
}
/** Costo MXN de un tanque de tamaño S (función C(S) del simulador). */
var tankCost = (s) => cost(s) * EXCHANGE;
/** Calcula estrellas (1–3) según eficiencia, desperdicio y presupuesto. */
function stars(r, overflow, captured, budget, spent) {
	const wasteRatio = captured > 0 ? overflow / captured : 0;
	const budgetRatio = budget > 0 ? spent / budget : 1;
	const score = Math.round(Math.max(0, r.mean) * 60 + (1 - Math.min(1, wasteRatio)) * 20 + (1 - Math.min(1, budgetRatio)) * 20);
	if (score >= 75) return {
		score,
		stars: 3
	};
	if (score >= 50) return {
		score,
		stars: 2
	};
	return {
		score,
		stars: 1
	};
}
/** Mensaje educativo según el resultado. */
function feedback(r, overflow, deficit, spent, budget) {
	if (r.mean < .3) return "El tanque es muy pequeño o el techo capta poco agua: faltó agua la mayor parte del año. Prueba un tanque más grande o un techo que escurra más (como la lámina metálica).";
	if (overflow > deficit * 2 && overflow > 0) return "¡Buen aprovechamiento, pero se desperdició agua! El tanque se llenó y el sobrante se fue. Un tanque más grande aprovecharía más lluvia… si cabe en tu presupuesto.";
	if (spent / budget > .9) return "Casi gastas todo tu presupuesto. A veces un tanque un poco más barato da una eficiencia parecida: revisa la elasticidad en el simulador.";
	return "¡Excelente equilibrio! Cubriste buena parte de la demanda sin desperdiciar agua ni gastar de más. Así se toman decisiones con evidencia.";
}
function MonthPlayback({ inputs }) {
	const year = useMemo(() => representativeYear(inputs), [inputs]);
	const months = useMemo(() => {
		const dim = [
			31,
			28,
			31,
			30,
			31,
			30,
			31,
			31,
			30,
			31,
			30,
			31
		];
		const out = [
			"Ene",
			"Feb",
			"Mar",
			"Abr",
			"May",
			"Jun",
			"Jul",
			"Ago",
			"Sep",
			"Oct",
			"Nov",
			"Dic"
		].map((n) => ({
			n,
			rain: 0,
			captured: 0,
			max: 0
		}));
		let mi = 0;
		let dc = 0;
		let peak = 0;
		for (const d of year) {
			out[mi].rain += d.rain;
			out[mi].captured += d.capture;
			peak = Math.max(peak, d.stored);
			dc++;
			if (dc >= dim[mi]) {
				out[mi].max = peak;
				peak = 0;
				dc = 0;
				mi++;
			}
		}
		return out;
	}, [year]);
	const [shown, setShown] = useState(0);
	const ref = useRef(0);
	useEffect(() => {
		ref.current = 0;
		setShown(0);
		const id = setInterval(() => {
			ref.current = Math.min(12, ref.current + 1);
			setShown(ref.current);
			if (ref.current >= 12) clearInterval(id);
		}, 220);
		return () => clearInterval(id);
	}, [year]);
	const maxRain = Math.max(1, ...months.map((m) => m.rain));
	const tankCap = inputs.tank;
	return /* @__PURE__ */ jsxs("div", {
		className: "mg-playback",
		children: [/* @__PURE__ */ jsx("div", {
			className: "mg-bars",
			children: months.map((m, i) => {
				const visible = i < shown;
				const h = visible ? m.rain / maxRain * 100 : 0;
				const capH = visible ? Math.min(100, m.captured / maxRain * 100) : 0;
				const lvl = visible ? Math.min(1, m.max / tankCap) : 0;
				return /* @__PURE__ */ jsxs("div", {
					className: "mg-bar-col",
					children: [/* @__PURE__ */ jsxs("div", {
						className: "mg-bar-track",
						children: [
							/* @__PURE__ */ jsx("div", {
								className: "mg-bar-rain",
								style: { height: `${h}%` }
							}),
							/* @__PURE__ */ jsx("div", {
								className: "mg-bar-cap",
								style: { height: `${capH}%` }
							}),
							/* @__PURE__ */ jsx("div", {
								className: "mg-bar-level",
								style: { bottom: `${lvl * 100}%` }
							})
						]
					}), /* @__PURE__ */ jsx("span", { children: m.n })]
				}, m.n);
			})
		}), /* @__PURE__ */ jsxs("div", {
			className: "mg-legend",
			children: [
				/* @__PURE__ */ jsxs("span", { children: [/* @__PURE__ */ jsx("i", { className: "dot rain" }), " Lluvia mensual"] }),
				/* @__PURE__ */ jsxs("span", { children: [/* @__PURE__ */ jsx("i", { className: "dot capture" }), " Captado"] }),
				/* @__PURE__ */ jsxs("span", { children: [/* @__PURE__ */ jsx("i", { className: "dot stored" }), " Nivel máx. del tanque"] })
			]
		})]
	});
}
function MiniGame() {
	const [levelIdx, setLevelIdx] = useState(0);
	const [phase, setPhase] = useState("intro");
	const [roofType, setRoofType] = useState("concrete");
	const [roofShape, setRoofShape] = useState("pitched");
	const [tank, setTank] = useState(50);
	const [unlocked, setUnlocked] = useState(0);
	const level = LEVELS[levelIdx];
	const inputs = useMemo(() => buildInputs(level, roofType, roofShape, tank), [
		level,
		roofType,
		roofShape,
		tank
	]);
	const spent = tankCost(tank);
	const overBudget = spent > level.budget;
	const result = useMemo(() => phase === "result" ? simulate(inputs) : null, [phase, inputs]);
	const yearStats = useMemo(() => {
		if (phase !== "result") return null;
		const y = representativeYear(inputs);
		return {
			overflow: y.reduce((a, d) => a + d.overflow, 0),
			deficit: y.reduce((a, d) => a + d.deficit, 0),
			captured: y.reduce((a, d) => a + d.capture, 0)
		};
	}, [phase, inputs]);
	const rating = useMemo(() => {
		if (!result || !yearStats) return null;
		return stars(result, yearStats.overflow, yearStats.captured, level.budget, spent);
	}, [
		result,
		yearStats,
		level.budget,
		spent
	]);
	const startLevel = (i) => {
		setLevelIdx(i);
		setRoofType("concrete");
		setRoofShape("pitched");
		setTank(50);
		setPhase("setup");
	};
	const finish = () => {
		if (overBudget) return;
		setPhase("result");
		if (rating && rating.stars >= 2 && levelIdx + 1 > unlocked) setUnlocked(levelIdx + 1);
	};
	const retry = () => setPhase("setup");
	const next = () => {
		if (levelIdx + 1 < LEVELS.length) startLevel(levelIdx + 1);
	};
	return /* @__PURE__ */ jsxs("section", {
		id: "juego",
		className: "section mini-game-section",
		children: [
			/* @__PURE__ */ jsxs("div", {
				className: "section-heading",
				children: [
					/* @__PURE__ */ jsx("span", {
						className: "eyebrow",
						children: "09 / MINIJUEGO DIDÁCTICO"
					}),
					/* @__PURE__ */ jsx("h2", { children: "Reto Captación Pluvial" }),
					/* @__PURE__ */ jsxs("p", { children: [
						"Aprende jugando: elige el techo y el tamaño del tanque que mejor se adapten a cada contexto, sin pasarte del presupuesto. El año se simula con el mismo motor de 500 años del simulador. ",
						/* @__PURE__ */ jsx("b", { children: "Resultados ilustrativos" }),
						", no mediciones reales."
					] })
				]
			}),
			phase === "intro" && /* @__PURE__ */ jsxs("div", {
				className: "mg-intro",
				children: [/* @__PURE__ */ jsx("div", {
					className: "mg-level-grid",
					children: LEVELS.map((l, i) => {
						const locked = i > unlocked;
						return /* @__PURE__ */ jsxs("button", {
							className: locked ? "mg-level-card locked" : "mg-level-card",
							disabled: locked,
							onClick: () => startLevel(i),
							children: [
								/* @__PURE__ */ jsxs("div", {
									className: "mg-level-head",
									children: [/* @__PURE__ */ jsx(l.icon, { size: 26 }), /* @__PURE__ */ jsxs("span", { children: ["Nivel ", i + 1] })]
								}),
								/* @__PURE__ */ jsx("strong", { children: l.name }),
								/* @__PURE__ */ jsx("small", { children: l.hint }),
								/* @__PURE__ */ jsxs("div", {
									className: "mg-level-meta",
									children: [/* @__PURE__ */ jsxs("span", { children: [
										/* @__PURE__ */ jsx(CloudRain, { size: 13 }),
										" ",
										l.rain,
										" mm"
									] }), /* @__PURE__ */ jsxs("span", { children: [
										/* @__PURE__ */ jsx(Wallet, { size: 13 }),
										" ",
										money(l.budget)
									] })]
								}),
								locked ? /* @__PURE__ */ jsx("span", {
									className: "mg-lock",
									children: "🔒 Completa el nivel anterior con 2★"
								}) : /* @__PURE__ */ jsxs("span", {
									className: "mg-go",
									children: ["Jugar ", /* @__PURE__ */ jsx(ChevronRight, { size: 14 })]
								})
							]
						}, l.id);
					})
				}), /* @__PURE__ */ jsxs("div", {
					className: "mg-howto",
					children: [/* @__PURE__ */ jsx("h3", { children: "¿Cómo se juega?" }), /* @__PURE__ */ jsxs("ol", { children: [
						/* @__PURE__ */ jsxs("li", { children: [
							"Elige el ",
							/* @__PURE__ */ jsx("b", { children: "material" }),
							" y la ",
							/* @__PURE__ */ jsx("b", { children: "forma" }),
							" del techo: cambian cuánta lluvia llega al tanque."
						] }),
						/* @__PURE__ */ jsxs("li", { children: [
							"Elige el ",
							/* @__PURE__ */ jsx("b", { children: "tamaño del tanque" }),
							". Más grande capta más, pero cuesta más."
						] }),
						/* @__PURE__ */ jsxs("li", { children: [
							"No te pases del ",
							/* @__PURE__ */ jsx("b", { children: "presupuesto" }),
							"."
						] }),
						/* @__PURE__ */ jsxs("li", { children: [
							"Pulsa ",
							/* @__PURE__ */ jsx("b", { children: "«Simular el año»" }),
							" y mira tu puntuación. ¡Busca 3 estrellas!"
						] })
					] })]
				})]
			}),
			phase !== "intro" && /* @__PURE__ */ jsxs("div", {
				className: "mg-board",
				children: [/* @__PURE__ */ jsxs("div", {
					className: "mg-setup",
					children: [
						/* @__PURE__ */ jsxs("div", {
							className: "mg-setup-head",
							children: [/* @__PURE__ */ jsxs("strong", { children: [
								/* @__PURE__ */ jsx(level.icon, { size: 20 }),
								" ",
								level.name
							] }), /* @__PURE__ */ jsxs("span", {
								className: "mg-budget",
								children: [
									/* @__PURE__ */ jsx(Wallet, { size: 15 }),
									" Presupuesto: ",
									/* @__PURE__ */ jsx("b", { children: money(level.budget) })
								]
							})]
						}),
						/* @__PURE__ */ jsx("p", {
							className: "mg-hint",
							children: level.hint
						}),
						/* @__PURE__ */ jsxs("div", {
							className: "mg-block",
							children: [/* @__PURE__ */ jsxs("span", {
								className: "mg-label",
								children: [/* @__PURE__ */ jsx(Home, { size: 14 }), " Material del techo"]
							}), /* @__PURE__ */ jsx("div", {
								className: "roof-chips",
								children: ROOF_TYPES.filter((r) => r.key !== "custom").map((r) => /* @__PURE__ */ jsxs("button", {
									className: roofType === r.key ? "roof-chip active" : "roof-chip",
									onClick: () => setRoofType(r.key),
									title: r.note,
									disabled: phase === "result",
									children: [
										/* @__PURE__ */ jsx("i", { style: { background: r.color } }),
										r.name,
										/* @__PURE__ */ jsxs("small", { children: ["rc ", r.rc.toFixed(2)] })
									]
								}, r.key))
							})]
						}),
						/* @__PURE__ */ jsxs("div", {
							className: "mg-block",
							children: [/* @__PURE__ */ jsxs("span", {
								className: "mg-label",
								children: [/* @__PURE__ */ jsx(Shapes, { size: 14 }), " Forma del techo"]
							}), /* @__PURE__ */ jsx("div", {
								className: "roof-chips",
								children: ROOF_SHAPES.map((s) => /* @__PURE__ */ jsx("button", {
									className: roofShape === s.key ? "roof-chip active" : "roof-chip",
									onClick: () => setRoofShape(s.key),
									title: s.note,
									disabled: phase === "result",
									children: s.name
								}, s.key))
							})]
						}),
						/* @__PURE__ */ jsxs("div", {
							className: "mg-block",
							children: [
								/* @__PURE__ */ jsxs("span", {
									className: "mg-label",
									children: [/* @__PURE__ */ jsx(Droplets, { size: 14 }), " Tamaño del tanque"]
								}),
								/* @__PURE__ */ jsx("div", {
									className: "mg-tank-grid",
									children: TANK_OPTIONS.map((t) => {
										const c = tankCost(t.size);
										const afford = c <= level.budget;
										return /* @__PURE__ */ jsxs("button", {
											className: tank === t.size ? "mg-tank-card active" : "mg-tank-card",
											onClick: () => setTank(t.size),
											disabled: phase === "result",
											children: [
												/* @__PURE__ */ jsx("strong", { children: t.label }),
												/* @__PURE__ */ jsxs("span", {
													className: "mg-tank-size",
													children: [t.size, " m³"]
												}),
												/* @__PURE__ */ jsx("small", {
													className: afford ? "" : "mg-unafford",
													children: money(c)
												})
											]
										}, t.size);
									})
								}),
								/* @__PURE__ */ jsxs("div", {
									className: "mg-budget-bar",
									children: [/* @__PURE__ */ jsx("div", {
										className: "mg-budget-track",
										children: /* @__PURE__ */ jsx("div", {
											className: overBudget ? "mg-budget-fill over" : "mg-budget-fill",
											style: { width: `${Math.min(100, spent / level.budget * 100)}%` }
										})
									}), /* @__PURE__ */ jsxs("span", {
										className: overBudget ? "mg-budget-text over" : "mg-budget-text",
										children: [
											money(spent),
											" / ",
											money(level.budget)
										]
									})]
								}),
								overBudget && /* @__PURE__ */ jsxs("p", {
									className: "mg-warn",
									children: [/* @__PURE__ */ jsx(AlertTriangle, { size: 14 }), " Ese tanque supera tu presupuesto. Elige uno más pequeño."]
								})
							]
						}),
						phase === "setup" && /* @__PURE__ */ jsxs("button", {
							className: "gold-button mg-play",
							onClick: finish,
							disabled: overBudget,
							children: [/* @__PURE__ */ jsx(Play, { size: 18 }), " Simular el año"]
						}),
						phase === "result" && /* @__PURE__ */ jsxs("div", {
							className: "mg-result-actions",
							children: [
								/* @__PURE__ */ jsxs("button", {
									className: "reset",
									onClick: retry,
									children: [/* @__PURE__ */ jsx(RotateCcw, { size: 16 }), " Reintentar"]
								}),
								levelIdx + 1 < LEVELS.length && /* @__PURE__ */ jsxs("button", {
									className: "gold-button",
									onClick: next,
									children: ["Siguiente nivel ", /* @__PURE__ */ jsx(ChevronRight, { size: 16 })]
								}),
								/* @__PURE__ */ jsx("button", {
									className: "reset",
									onClick: () => setPhase("intro"),
									children: "Cambiar nivel"
								})
							]
						})
					]
				}), phase === "result" && result && yearStats && rating && /* @__PURE__ */ jsxs("div", {
					className: "mg-result",
					children: [
						/* @__PURE__ */ jsxs("div", {
							className: "mg-stars",
							children: [[
								1,
								2,
								3
							].map((s) => /* @__PURE__ */ jsx(Star, {
								className: s <= rating.stars ? "star filled" : "star",
								size: 42
							}, s)), /* @__PURE__ */ jsxs("span", { children: [rating.score, "/100"] })]
						}),
						/* @__PURE__ */ jsxs("div", {
							className: "mg-metrics",
							children: [
								/* @__PURE__ */ jsxs("article", { children: [
									/* @__PURE__ */ jsxs("span", { children: [/* @__PURE__ */ jsx(CheckCircle2, { size: 15 }), " Eficiencia media"] }),
									/* @__PURE__ */ jsx("strong", { children: percent(result.mean) }),
									/* @__PURE__ */ jsxs("small", { children: [
										"Seco ",
										percent(result.dry),
										" · húmedo ",
										percent(result.wet)
									] })
								] }),
								/* @__PURE__ */ jsxs("article", { children: [
									/* @__PURE__ */ jsxs("span", { children: [/* @__PURE__ */ jsx(Droplets, { size: 15 }), " Agua captada"] }),
									/* @__PURE__ */ jsxs("strong", { children: [Math.round(yearStats.captured).toLocaleString("es-MX"), " m³"] }),
									/* @__PURE__ */ jsxs("small", { children: [(yearStats.captured * 1e3).toLocaleString("es-MX"), " litros al año"] })
								] }),
								/* @__PURE__ */ jsxs("article", { children: [
									/* @__PURE__ */ jsxs("span", { children: [/* @__PURE__ */ jsx(AlertTriangle, { size: 15 }), " Desperdiciada"] }),
									/* @__PURE__ */ jsxs("strong", {
										className: yearStats.overflow > 1 ? "mg-bad" : "",
										children: [Math.round(yearStats.overflow), " m³"]
									}),
									/* @__PURE__ */ jsx("small", { children: "Agua que se derramó del tanque lleno" })
								] }),
								/* @__PURE__ */ jsxs("article", { children: [
									/* @__PURE__ */ jsxs("span", { children: [/* @__PURE__ */ jsx(CloudRain, { size: 15 }), " Faltante"] }),
									/* @__PURE__ */ jsxs("strong", {
										className: yearStats.deficit > 1 ? "mg-bad" : "",
										children: [Math.round(yearStats.deficit), " m³"]
									}),
									/* @__PURE__ */ jsx("small", { children: "Demandas no cubiertas (se usaría red)" })
								] })
							]
						}),
						/* @__PURE__ */ jsx(MonthPlayback, { inputs }),
						/* @__PURE__ */ jsxs("div", {
							className: "mg-feedback",
							children: [/* @__PURE__ */ jsx(Trophy, { size: 20 }), /* @__PURE__ */ jsx("p", { children: feedback(result, yearStats.overflow, yearStats.deficit, spent, level.budget) })]
						})
					]
				})]
			}),
			/* @__PURE__ */ jsx("p", {
				className: "disclaimer",
				children: "Minijuego educativo. Los resultados usan el mismo modelo sintético e ilustrativo del simulador (semilla fija 2026, 500 años). No representan mediciones reales de un sitio específico ni sustituyen un estudio hidrológico."
			})
		]
	});
}
// src/routes/home.tsx
var home_exports = /* @__PURE__ */ __exportAll({
	default: () => home_default,
	meta: () => meta
});
function meta({ matches, location }) {
	return seo({
		matches,
		location
	}, {
		title: "PluviaDecide UAEMéx: simulador probabilístico de captación pluvial",
		description: "Explora la viabilidad técnico-económica de la captación de lluvia con 500 años simulados. Prototipo abierto de captación pluvial.",
		image: "/social.svg",
		jsonLd: [{
			"@type": "WebSite",
			name: "PluviaDecide UAEMéx"
		}, {
			"@type": "Organization",
			name: "PluviaDecide UAEMéx",
			description: "Prototipo de la Facultad de Ingeniería, UAEMéx. Responsable científico: Dr. David Joaquín Delgado Hernández."
		}]
	});
}
function FloatingButton() {
	const [show, setShow] = useState(false);
	useEffect(() => {
		const f = () => setShow(window.scrollY > 700);
		f();
		window.addEventListener("scroll", f, { passive: true });
		return () => window.removeEventListener("scroll", f);
	}, []);
	return show ? /* @__PURE__ */ jsx("a", {
		className: "floating-cta",
		href: "#simulador",
		children: "Ir al simulador ↑"
	}) : null;
}
var home_default = UNSAFE_withComponentProps(function HomePage() {
	return /* @__PURE__ */ jsxs("main", { children: [
		/* @__PURE__ */ jsx(Hero, {}),
		/* @__PURE__ */ jsx(Context, {}),
		/* @__PURE__ */ jsx(Simulator, {}),
		/* @__PURE__ */ jsx(Science, {}),
		/* @__PURE__ */ jsx(Gallery, {}),
		/* @__PURE__ */ jsx(MiniGame, {}),
		/* @__PURE__ */ jsx(Faq, {}),
		/* @__PURE__ */ jsx(FloatingButton, {})
	] });
});
// src/routes/sitemap.xml.ts
var sitemap_xml_exports = /* @__PURE__ */ __exportAll({ loader: () => loader$3 });
var STATIC_PATHS = ["/"];
function escapeXml(value) {
	return value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll("\"", "&quot;").replaceAll("'", "&apos;");
}
function toLoc(origin, path) {
	return `${origin}${path.startsWith("/") ? path : `/${path}`}`;
}
function serializeSitemap(origin, entries) {
	return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries.map((entry) => {
		return `\t<url>\n\t\t<loc>${escapeXml(toLoc(origin, entry.path))}</loc>${entry.lastmod ? `\n\t\t<lastmod>${escapeXml(entry.lastmod)}</lastmod>` : ""}\n\t</url>`;
	}).join("\n")}\n</urlset>\n`;
}
/**
* Public dynamic URLs (blog posts, PDPs, articles).
* Return `{ path, lastmod }` in the same change that adds a collection.
* Return `[]` only while the site has no public records; clear those URLs
* again in the same change that removes the collection.
*/
async function getDynamicEntries() {
	return [];
}
async function loader$3({ request }) {
	const origin = siteOrigin(request);
	const entries = [...STATIC_PATHS.map((path) => ({ path })), ...await getDynamicEntries()];
	return new Response(serializeSitemap(origin, entries), { headers: {
		"Content-Type": "application/xml; charset=utf-8",
		"Cache-Control": "public, max-age=3600"
	} });
}
// src/routes/robots.txt.ts
var robots_txt_exports = /* @__PURE__ */ __exportAll({ loader: () => loader$2 });
/**
* Hostinger-provided hosts: the editor sandbox preview, and the domain a site is
* published on before its owner connects one of their own. Neither should reach a
* search index — the site is not on its final URL yet.
*/
var UNPUBLISHED_HOST_SUFFIXES = [
	".app-preview.com",
	".app-preview.io",
	".hostingersite.com",
	".hostingersite.dev"
];
/**
* The assistants and answer engines that fetch a page to answer someone's
* question and cite the site back. They are listed by name, rather than left to
* the wildcard group, so the site's stance on AI access is explicit to anyone —
* or anything — reading the file.
*
* Each vendor splits the work the same way: one crawler builds the index the
* answers are drawn from, another fetches the single page a person just asked
* about. Meta and Amazon both document that second kind as free to skip
* robots.txt, since a human asked for the page — naming them records the site's
* answer, it does not enforce it.
*/
var AI_ANSWER_AGENTS = [
	"OAI-SearchBot",
	"ChatGPT-User",
	"Claude-SearchBot",
	"Claude-User",
	"PerplexityBot",
	"Perplexity-User",
	"DuckAssistBot",
	"MistralAI-User",
	"meta-webindexer",
	"meta-externalfetcher",
	"Amzn-SearchBot",
	"Amzn-User"
];
/**
* Tokens whose meaning is permission to train generative models on the content.
* `Google-Extended` and `Applebot-Extended` are not crawlers and never fetch
* anything — they read robots.txt as a usage licence, so `Disallow: /` is the
* only way to express `ai-train=no` to them. The rest are the crawlers that
* collect training corpora. Most have an answer-engine counterpart above that
* keeps the site citable in exchange; `Bytespider` is last because ByteDance
* runs no answer engine to trade the access for.
*
* Blocking `Google-Extended` also gives up grounding in the Gemini app. Google
* Search, and the AI Overviews built from its index, are unaffected, and
* `Applebot-Extended` works the same way for Siri and Spotlight. `Googlebot`
* and `Applebot` themselves keep their access through the wildcard group, which
* is why neither is named above.
*/
var AI_TRAINING_AGENTS = [
	"GPTBot",
	"ClaudeBot",
	"Google-Extended",
	"Applebot-Extended",
	"meta-externalagent",
	"Amazonbot",
	"Bytespider"
];
/**
* Content signals (contentsignals.org) state what crawlers may do with the
* content once fetched: appear in search results, ground an AI answer, or train
* a model. Search and AI answers are allowed because they bring readers back;
* training is not, which is the default every publisher starts from.
*
* A named group replaces the wildcard group for that agent rather than adding
* to it, so the signal is repeated inside each one — otherwise the agents it is
* aimed at are the only ones that never read it.
*/
var CONTENT_SIGNAL = "Content-Signal: search=yes, ai-input=yes, ai-train=no";
function publishedRules(origin) {
	return [
		"User-agent: *",
		CONTENT_SIGNAL,
		"Allow: /",
		"",
		...AI_ANSWER_AGENTS.flatMap((agent) => [
			`User-agent: ${agent}`,
			CONTENT_SIGNAL,
			"Allow: /",
			""
		]),
		...AI_TRAINING_AGENTS.flatMap((agent) => [
			`User-agent: ${agent}`,
			"Disallow: /",
			""
		]),
		`Sitemap: ${origin}/sitemap.xml`
	];
}
function loader$2({ request }) {
	const origin = siteOrigin(request);
	const { hostname } = new URL(origin);
	const lines = UNPUBLISHED_HOST_SUFFIXES.some((suffix) => hostname.endsWith(suffix)) ? ["User-agent: *", "Disallow: /"] : publishedRules(origin);
	return new Response(`${lines.join("\n")}\n`, { headers: {
		"Content-Type": "text/plain; charset=utf-8",
		"Cache-Control": "public, max-age=3600"
	} });
}
// src/lib/api.server.ts
/**
* Helpers for `/api/*` resource routes: JSON responses, security headers,
* rate limiting, body-size limits, and a single error shape.
*
* Wrap every resource route handler in `withApi`: there is no global middleware
* in this app, so the wrapper is what applies these concerns to a route.
*/
/**
* Applied to API responses only. Page responses must stay untouched, because
* framing and CSP headers break embedding the site in a preview iframe.
* Transport security (HSTS) belongs to the proxy in front of this server.
*
* `Cache-Control: no-store` is defence in depth, not a guarantee: the platform
* edge cache rewrites this header on published domains and caches `/api/*` GET
* responses by URL for all visitors. Per-user or authenticated endpoints must
* therefore be actions (POST) — never GET. Handlers returning public,
* cache-friendly data may override by setting their own Cache-Control
* (existing headers are never overwritten here).
*/
var SECURITY_HEADERS = {
	"Cache-Control": "no-store",
	"Content-Security-Policy": "default-src 'none'; frame-ancestors 'none'",
	"Cross-Origin-Resource-Policy": "same-origin",
	"Referrer-Policy": "no-referrer",
	"X-Content-Type-Options": "nosniff",
	"X-Frame-Options": "DENY",
	"X-Permitted-Cross-Domain-Policies": "none"
};
var withExtraHeaders = (response, extra) => {
	const headers = new Headers(response.headers);
	for (const [name, value] of Object.entries(extra)) if (!headers.has(name)) headers.set(name, value);
	return new Response(response.body, {
		status: response.status,
		statusText: response.statusText,
		headers
	});
};
/** JSON response carrying the API security headers. */
var json = (value, init = {}) => withExtraHeaders(Response.json(value, init), SECURITY_HEADERS);
/** Client-error response — use for input validation, never for server failures. */
var apiError = (status, message) => json({ error: message }, { status });
var serverError = (error) => {
	const isProduction = process.env.NODE_ENV === "production";
	const cause = error instanceof Error ? error : new Error(String(error));
	return json({
		message: "Something went wrong!",
		...!isProduction && { error: {
			name: cause.name,
			message: cause.message,
			stack: cause.stack
		} }
	}, { status: 500 });
};
var runHandler = async (handler, args) => {
	const verdict = await consumeRateLimit(clientIdentifier(args.request));
	if (verdict.isLimited) return withExtraHeaders(apiError(429, "Too many requests, please try again later"), rateLimitHeaders(verdict));
	const extraHeaders = rateLimitHeaders(verdict);
	try {
		const result = await handler(args);
		return withExtraHeaders(result instanceof Response ? withExtraHeaders(result, SECURITY_HEADERS) : json(result ?? null), extraHeaders);
	} catch (error) {
		if (error instanceof Response) return withExtraHeaders(error, extraHeaders);
		logger.error(error instanceof Error ? error.message : error, error instanceof Error ? error.stack : void 0);
		return withExtraHeaders(serverError(error), extraHeaders);
	}
};
/**
* Wraps a resource route `loader` / `action`. Rate limits the caller, adds
* security headers, logs the request, and turns any thrown error into the shared
* 500 shape — so handlers can `throw new Error(...)` instead of building error
* responses.
*/
var withApi = (handler) => {
	return async (args) => {
		const startedAt = Date.now();
		const response = await runHandler(handler, args);
		const { pathname } = new URL(args.request.url);
		logger.info(`${args.request.method} ${pathname} ${response.status} ${Date.now() - startedAt}ms`);
		return response;
	};
};
// src/routes/api.health.ts
var api_health_exports = /* @__PURE__ */ __exportAll({
	action: () => action$1,
	loader: () => loader$1
});
var health = withApi(async () => json({ ok: true }));
var loader$1 = health;
var action$1 = health;
// src/routes/api.$.ts
var api_$_exports = /* @__PURE__ */ __exportAll({
	action: () => action,
	loader: () => loader
});
/**
* Unmatched `/api/*` paths answer with JSON instead of React Router's HTML
* error document. More specific `/api/...` routes always win over this one.
*/
var notFound = withApi(async () => apiError(404, "Route not found"));
var loader = notFound;
var action = notFound;
// \0virtual:react-router/server-manifest
var server_manifest_default = {
	"entry": {
		"module": "/assets/entry.client-CeG2YvJS.js",
		"imports": [
			"/assets/rolldown-runtime-XKyaHtl9.js",
			"/assets/jsx-runtime-C8vfD7MK.js",
			"/assets/errorBoundaries-B5W4RR24.js",
			"/assets/_virtual_horizons-runtime-DS3T_2uP.js"
		],
		"css": []
	},
	"routes": {
		"root": {
			"id": "root",
			"parentId": void 0,
			"path": "",
			"index": void 0,
			"caseSensitive": void 0,
			"hasAction": false,
			"hasLoader": true,
			"hasClientAction": false,
			"hasClientLoader": false,
			"hasClientMiddleware": false,
			"hasDefaultExport": true,
			"hasErrorBoundary": true,
			"module": "/assets/root-CpHAuqeF.js",
			"imports": [
				"/assets/rolldown-runtime-XKyaHtl9.js",
				"/assets/jsx-runtime-C8vfD7MK.js",
				"/assets/errorBoundaries-B5W4RR24.js",
				"/assets/_virtual_horizons-runtime-DS3T_2uP.js",
				"/assets/createLucideIcon-O8UesoJ5.js"
			],
			"css": [],
			"clientActionModule": void 0,
			"clientLoaderModule": void 0,
			"clientMiddlewareModule": void 0,
			"hydrateFallbackModule": void 0
		},
		"routes/home": {
			"id": "routes/home",
			"parentId": "root",
			"path": void 0,
			"index": true,
			"caseSensitive": void 0,
			"hasAction": false,
			"hasLoader": false,
			"hasClientAction": false,
			"hasClientLoader": false,
			"hasClientMiddleware": false,
			"hasDefaultExport": true,
			"hasErrorBoundary": false,
			"module": "/assets/home-Dlk0xgiO.js",
			"imports": [
				"/assets/rolldown-runtime-XKyaHtl9.js",
				"/assets/jsx-runtime-C8vfD7MK.js",
				"/assets/createLucideIcon-O8UesoJ5.js"
			],
			"css": [],
			"clientActionModule": void 0,
			"clientLoaderModule": void 0,
			"clientMiddlewareModule": void 0,
			"hydrateFallbackModule": void 0
		},
		"routes/sitemap.xml": {
			"id": "routes/sitemap.xml",
			"parentId": "root",
			"path": "sitemap.xml",
			"index": void 0,
			"caseSensitive": void 0,
			"hasAction": false,
			"hasLoader": true,
			"hasClientAction": false,
			"hasClientLoader": false,
			"hasClientMiddleware": false,
			"hasDefaultExport": false,
			"hasErrorBoundary": false,
			"module": "/assets/sitemap.xml-BvRk9kiK.js",
			"imports": [],
			"css": [],
			"clientActionModule": void 0,
			"clientLoaderModule": void 0,
			"clientMiddlewareModule": void 0,
			"hydrateFallbackModule": void 0
		},
		"routes/robots.txt": {
			"id": "routes/robots.txt",
			"parentId": "root",
			"path": "robots.txt",
			"index": void 0,
			"caseSensitive": void 0,
			"hasAction": false,
			"hasLoader": true,
			"hasClientAction": false,
			"hasClientLoader": false,
			"hasClientMiddleware": false,
			"hasDefaultExport": false,
			"hasErrorBoundary": false,
			"module": "/assets/robots.txt-BvRk9kiK.js",
			"imports": [],
			"css": [],
			"clientActionModule": void 0,
			"clientLoaderModule": void 0,
			"clientMiddlewareModule": void 0,
			"hydrateFallbackModule": void 0
		},
		"routes/api.health": {
			"id": "routes/api.health",
			"parentId": "root",
			"path": "api/health",
			"index": void 0,
			"caseSensitive": void 0,
			"hasAction": true,
			"hasLoader": true,
			"hasClientAction": false,
			"hasClientLoader": false,
			"hasClientMiddleware": false,
			"hasDefaultExport": false,
			"hasErrorBoundary": false,
			"module": "/assets/api.health-BvRk9kiK.js",
			"imports": [],
			"css": [],
			"clientActionModule": void 0,
			"clientLoaderModule": void 0,
			"clientMiddlewareModule": void 0,
			"hydrateFallbackModule": void 0
		},
		"routes/api.$": {
			"id": "routes/api.$",
			"parentId": "root",
			"path": "api/*",
			"index": void 0,
			"caseSensitive": void 0,
			"hasAction": true,
			"hasLoader": true,
			"hasClientAction": false,
			"hasClientLoader": false,
			"hasClientMiddleware": false,
			"hasDefaultExport": false,
			"hasErrorBoundary": false,
			"module": "/assets/api._-BvRk9kiK.js",
			"imports": [],
			"css": [],
			"clientActionModule": void 0,
			"clientLoaderModule": void 0,
			"clientMiddlewareModule": void 0,
			"hydrateFallbackModule": void 0
		}
	},
	"url": "/assets/manifest-8c4ef6c9.js",
	"version": "8c4ef6c9",
	"sri": void 0
};
// \0virtual:react-router/server-build
var assetsBuildDirectory = "..\\..\\dist\\apps\\web\\client";
var basename = "/";
var future = {
	"unstable_enableNodeReadableStream": false,
	"unstable_optimizeDeps": false
};
var ssr = true;
var isSpaMode = false;
var prerender = [];
var routeDiscovery = {
	"mode": "lazy",
	"manifestPath": "/__manifest"
};
var publicPath = "/";
var entry = { module: entry_server_exports };
var routes = {
	"root": {
		id: "root",
		parentId: void 0,
		path: "",
		index: void 0,
		caseSensitive: void 0,
		module: root_exports
	},
	"routes/home": {
		id: "routes/home",
		parentId: "root",
		path: void 0,
		index: true,
		caseSensitive: void 0,
		module: home_exports
	},
	"routes/sitemap.xml": {
		id: "routes/sitemap.xml",
		parentId: "root",
		path: "sitemap.xml",
		index: void 0,
		caseSensitive: void 0,
		module: sitemap_xml_exports
	},
	"routes/robots.txt": {
		id: "routes/robots.txt",
		parentId: "root",
		path: "robots.txt",
		index: void 0,
		caseSensitive: void 0,
		module: robots_txt_exports
	},
	"routes/api.health": {
		id: "routes/api.health",
		parentId: "root",
		path: "api/health",
		index: void 0,
		caseSensitive: void 0,
		module: api_health_exports
	},
	"routes/api.$": {
		id: "routes/api.$",
		parentId: "root",
		path: "api/*",
		index: void 0,
		caseSensitive: void 0,
		module: api_$_exports
	}
};
var allowedActionOrigins = false;
export { allowedActionOrigins, server_manifest_default as assets, assetsBuildDirectory, basename, entry, future, isSpaMode, prerender, publicPath, routeDiscovery, routes, ssr };
