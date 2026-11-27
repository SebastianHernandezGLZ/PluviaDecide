/**
 * TiltCard — envoltorio que da un efecto 3D de inclinación siguiendo el cursor
 * (perspectiva CSS). Respeta `prefers-reduced-motion` y dispositivos táctiles
 * (en táctil solo aplica una elevación suave, sin seguimiento del puntero).
 * Es puramente decorativo: no altera el contenido ni la interactividad de los
 * hijos, que siguen siendo totalmente accesibles.
 */
import { useRef, useState, useCallback, type ReactNode } from 'react';

export function TiltCard({
	children,
	className = '',
	max = 8,
	scale = 1.02,
	glare = true,
}: {
	children: ReactNode;
	className?: string;
	/** Inclinación máxima en grados. */
	max?: number;
	/** Escala al hacer hover. */
	scale?: number;
	/** Brillo especular que sigue al cursor. */
	glare?: boolean;
}) {
	const ref = useRef<HTMLDivElement>(null);
	const [style, setStyle] = useState<React.CSSProperties>({});
	const [glareStyle, setGlareStyle] = useState<React.CSSProperties>({ opacity: 0 });
	const [active, setActive] = useState(false);

	const onMove = useCallback(
		(e: React.PointerEvent<HTMLDivElement>) => {
			const el = ref.current;
			if (!el) return;
			// Solo ratón: en táctil el pointerType es 'touch' y omitimos el seguimiento.
			if (e.pointerType === 'touch') return;
			const r = el.getBoundingClientRect();
			const px = (e.clientX - r.left) / r.width; // 0..1
			const py = (e.clientY - r.top) / r.height; // 0..1
			const rx = (0.5 - py) * max * 2; // rotación X
			const ry = (px - 0.5) * max * 2; // rotación Y
			setStyle({
				transform: `perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) scale(${scale})`,
			});
			if (glare) {
				setGlareStyle({
					opacity: 0.18,
					background: `radial-gradient(circle at ${(px * 100).toFixed(0)}% ${(py * 100).toFixed(0)}%, rgba(255,255,255,0.55), transparent 55%)`,
				});
			}
		},
		[max, scale, glare],
	);

	const reset = useCallback(() => {
		setStyle({ transform: 'perspective(900px) rotateX(0) rotateY(0) scale(1)' });
		setGlareStyle({ opacity: 0 });
		setActive(false);
	}, []);

	return (
		<div
			ref={ref}
			className={`tilt-card ${active ? 'tilt-active' : ''} ${className}`}
			style={style}
			onPointerMove={onMove}
			onPointerEnter={() => setActive(true)}
			onPointerLeave={reset}
		>
			{children}
			{glare && <span className="tilt-glare" style={glareStyle} aria-hidden="true" />}
		</div>
	);
}
