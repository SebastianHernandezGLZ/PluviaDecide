/**
 * Reveal — envoltorio que añade una entrada 3D al hacer scroll usando
 * IntersectionObserver. Añade la clase `in` cuando el elemento entra en viewport.
 * Respeta prefers-reduced-motion (la CSS ya lo neutraliza).
 */
import { useEffect, useRef, useState, type ReactNode } from 'react';

export function Reveal({
	children,
	className = '',
	delay = 0,
}: {
	children: ReactNode;
	className?: string;
	/** Retardo en ms para escalonar entradas. */
	delay?: number;
}) {
	const ref = useRef<HTMLDivElement>(null);
	const [shown, setShown] = useState(false);

	useEffect(() => {
		const el = ref.current;
		if (!el) return;
		const io = new IntersectionObserver(
			(entries) => {
				if (entries[0]?.isIntersecting) {
					setShown(true);
					io.disconnect();
				}
			},
			{ threshold: 0.12, rootMargin: '0px 0px -8% 0px' },
		);
		io.observe(el);
		return () => io.disconnect();
	}, []);

	return (
		<div
			ref={ref}
			className={`reveal-3d ${shown ? 'in' : ''} ${className}`}
			style={delay ? { transitionDelay: `${delay}ms` } : undefined}
		>
			{children}
		</div>
	);
}
