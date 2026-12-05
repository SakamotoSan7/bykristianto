import { useId, type FC, type ReactNode } from 'react';
import { useLanguage } from '../context/useLanguage';
import { useDesignVariant } from '../context/DesignVariantContext';
import type { LocalizedText } from '../data/portfolioData';

/**
 * Global decorative SVG defs for the handcrafted 2D collage aesthetic:
 * - Diagonal colored-pencil / crayon scribble patterns (homage to Shorts C3pZKF9TNjs)
 * Zero heavy runtime SVG displacement filters so scrolling stays silky-smooth.
 */
export const HandcraftSvgDefs: FC = () => (
	<svg
		width='0'
		height='0'
		aria-hidden='true'
		className='pointer-events-none fixed -top-96 -left-96 opacity-0'
	>
		<defs>
			<pattern
				id='ds-crayon-red'
				width='12'
				height='12'
				patternUnits='userSpaceOnUse'
				patternTransform='rotate(-32)'
			>
				<rect width='12' height='12' fill='#C94A34' fillOpacity='0.22' />
				<path
					d='M0 3 Q6 2.2 12 3.2 M0 7.5 Q5 8.2 12 7.2 M0 11.2 Q6 10.6 12 11.4'
					stroke='#C94A34'
					strokeWidth='2.1'
					strokeLinecap='round'
					fill='none'
				/>
			</pattern>

			<pattern
				id='ds-crayon-blue'
				width='12'
				height='12'
				patternUnits='userSpaceOnUse'
				patternTransform='rotate(-28)'
			>
				<rect width='12' height='12' fill='#346996' fillOpacity='0.2' />
				<path
					d='M0 2.8 Q6 3.5 12 2.6 M0 7.4 Q6 6.8 12 7.6 M0 11 Q5 11.7 12 10.8'
					stroke='#346996'
					strokeWidth='2.1'
					strokeLinecap='round'
					fill='none'
				/>
			</pattern>

			<pattern
				id='ds-crayon-yellow'
				width='12'
				height='12'
				patternUnits='userSpaceOnUse'
				patternTransform='rotate(-30)'
			>
				<rect width='12' height='12' fill='#E0AC3C' fillOpacity='0.28' />
				<path
					d='M0 3 Q6 2.3 12 3.2 M0 7.6 Q6 8.3 12 7.4 M0 11.2 Q5 10.5 12 11.3'
					stroke='#B88618'
					strokeWidth='2.1'
					strokeLinecap='round'
					fill='none'
				/>
			</pattern>
		</defs>
	</svg>
);

/**
 * Full-perimeter SVG beveled octagonal sticker badge.
 * Expanded viewBox (132x44) ensures zero edge clipping on strokes or ink shadows.
 */
export const HandCutOctaBadge: FC<{
	children: ReactNode;
	tone?: 'mustard' | 'coral' | 'cobalt' | 'cream' | 'mint';
	className?: string;
}> = ({ children, tone = 'mustard', className = '' }) => {
	const palette: Record<
		NonNullable<typeof tone>,
		{ fill: string; text: string }
	> = {
		mustard: { fill: '#E0AC3C', text: '#161718' },
		coral: { fill: '#C94A34', text: '#EFE8D8' },
		cobalt: { fill: '#346996', text: '#EFE8D8' },
		cream: { fill: '#EFE8D8', text: '#161718' },
		mint: { fill: '#A8DC7C', text: '#161718' },
	};
	const { fill, text } = palette[tone];

	return (
		<span
			className={`relative inline-flex items-center justify-center px-4 pt-1.5 pb-2 select-none ${className}`}
			style={{ color: text }}
		>
			<svg
				viewBox='0 0 132 44'
				preserveAspectRatio='none'
				aria-hidden='true'
				className='pointer-events-none absolute inset-0 w-full h-full overflow-visible'
			>
				{/* Hard ink offset shadow polygon */}
				<polygon
					points='8,5 130,5 134,11 134,35 130,41 8,41 4,35 4,11'
					fill='#141312'
				/>
				{/* Primary beveled octagonal sticker with full-perimeter ink stroke */}
				<polygon
					points='5,2 127,2 131,8 131,32 127,38 5,38 1,32 1,8'
					fill={fill}
					stroke='#141312'
					strokeWidth='2'
					strokeLinejoin='round'
					vectorEffect='non-scaling-stroke'
				/>
			</svg>
			{/* Un-stretched 1:1 grain overlay inside octagon perimeter */}
			<span
				aria-hidden='true'
				className='pointer-events-none absolute inset-0'
				style={{
					backgroundImage: "url('/textures/paper-grain-1a-art.png')",
					backgroundSize: '256px 256px',
					backgroundRepeat: 'repeat',
					clipPath: 'polygon(3.8% 4.5%, 96.2% 4.5%, 99.2% 18.2%, 99.2% 72.7%, 96.2% 86.4%, 3.8% 86.4%, 0.8% 72.7%, 0.8% 18.2%)',
				}}
			/>
			<span className='relative z-10 inline-flex items-center gap-1.5 leading-none'>
				{children}
			</span>
		</span>
	);
};

/**
 * Full-perimeter SVG uneven scissor-cut paper strip tag (availability, #01, sub badges).
 * Expanded viewBox (192x46) ensures zero clipped stroke corners.
 */
export const HandCutPaperTag: FC<{
	children: ReactNode;
	tone?: 'cream' | 'mustard' | 'kraft' | 'sky';
	rotate?: string;
	className?: string;
}> = ({ children, tone = 'cream', rotate = '-rotate-1', className = '' }) => {
	const palette: Record<NonNullable<typeof tone>, { fill: string; text: string }> = {
		cream: { fill: '#EFE8D8', text: '#161718' },
		mustard: { fill: '#E0AC3C', text: '#161718' },
		kraft: { fill: '#C7B89B', text: '#161718' },
		sky: { fill: '#D4E0EA', text: '#161718' },
	};
	const { fill, text } = palette[tone];

	return (
		<span
			className={`relative inline-flex items-center justify-center max-w-full px-4 pt-1.5 pb-2 ${rotate} ${className}`}
			style={{ color: text }}
		>
			<svg
				viewBox='0 0 200 46'
				preserveAspectRatio='none'
				aria-hidden='true'
				className='pointer-events-none absolute inset-0 w-full h-full overflow-visible'
			>
				<polygon
					points='4,5 202,3 202,45 3,46'
					fill='#141312'
				/>
				<polygon
					points='1,2 199,0 199,42 0,43'
					fill={fill}
					stroke='#141312'
					strokeWidth='2'
					strokeLinejoin='round'
					vectorEffect='non-scaling-stroke'
				/>
			</svg>
			{/* Un-stretched 1:1 grain overlay inside paper tag */}
			<span
				aria-hidden='true'
				className='pointer-events-none absolute inset-0'
				style={{
					backgroundImage: "url('/textures/paper-grain-1a-light.png')",
					backgroundSize: '256px 256px',
					backgroundRepeat: 'repeat',
					clipPath: 'polygon(0.5% 4.3%, 99.5% 0%, 99.5% 91.3%, 0% 93.5%)',
				}}
			/>
			<span className='relative z-10 inline-flex items-center gap-2 leading-snug'>
				{children}
			</span>
		</span>
	);
};

/**
 * Tilted hand-cut construction paper backing placed behind un-rotated razor-sharp hero H1 words.
 */
export const HandCutHeroHighlightBacking: FC<{
	fill?: string;
	className?: string;
}> = ({ fill = '#E0AC3C', className = '' }) => (
	<>
		<svg
			viewBox='0 0 236 78'
			preserveAspectRatio='none'
			aria-hidden='true'
			className={`pointer-events-none absolute -inset-x-2 -inset-y-1 w-[calc(100%+1rem)] h-[calc(100%+0.5rem)] overflow-visible -rotate-[1.1deg] ${className}`}
		>
			<polygon
				points='10,11 229,8 230,68 8,70'
				fill='#141312'
			/>
			<polygon
				points='6,7 225,4 226,64 4,66'
				fill={fill}
				stroke='#141312'
				strokeWidth='2.5'
				strokeLinejoin='round'
				vectorEffect='non-scaling-stroke'
			/>
		</svg>
		{/* Un-stretched 1:1 grain overlay matching sitewide Variant 1A calibration */}
		<span
			aria-hidden='true'
			className={`pointer-events-none absolute -inset-x-1 inset-y-0 -rotate-[1.1deg] rounded-[2px] ${className}`}
			style={{
				backgroundImage: "url('/textures/paper-grain-1a-art.png')",
				backgroundSize: '256px 256px',
				backgroundRepeat: 'repeat',
			}}
		/>
	</>
);

/**
 * 1. Hero Patch Bay Prop: Glossy round red Studio Push-Pin / Thumbtack
 */
export const StudioPushPin: FC<{
	className?: string;
	color?: string;
}> = ({ className = 'w-9 h-8', color = '#C94A34' }) => (
	<svg
		viewBox='0 0 48 38'
		fill='none'
		xmlns='http://www.w3.org/2000/svg'
		className={`pointer-events-none select-none overflow-visible ${className}`}
		aria-hidden='true'
	>
		{/* Contact shadow right under the pushed-in collar */}
		<ellipse cx='26' cy='28.5' rx='13' ry='6' fill='#070809' opacity='0.38' />
		{/* Lower pin collar disc + hard ink offset shadow */}
		<ellipse cx='25.5' cy='26.5' rx='13' ry='6.5' fill='#141312' />
		<ellipse cx='24' cy='24.5' rx='13' ry='6.5' fill={color} stroke='#141312' strokeWidth='2.3' />
		{/* Tapered pin neck seated cleanly into collar */}
		<path
			d='M17.5 12.5 H30.5 V23 C30.5 25, 17.5 25, 17.5 23 Z'
			fill={color}
			stroke='#141312'
			strokeWidth='2.2'
			strokeLinejoin='round'
		/>
		{/* Domed pin top */}
		<ellipse cx='24' cy='12' rx='11.5' ry='6' fill={color} stroke='#141312' strokeWidth='2.3' />
		{/* Specular gloss arc */}
		<path d='M18 10.5 C20 8.8, 25 8.6, 28.2 9.8' stroke='#F5EFE2' strokeWidth='1.8' strokeLinecap='round' />
	</svg>
);

/**
 * 2. Studio Desk Prop: Bent silver/chrome oval Paperclip overlapping card top edge
 */
export const PaperClipProp: FC<{
	className?: string;
}> = ({ className = 'w-9 h-12' }) => (
	<svg
		viewBox='0 0 48 64'
		fill='none'
		xmlns='http://www.w3.org/2000/svg'
		className={`pointer-events-none select-none overflow-visible ${className}`}
		aria-hidden='true'
	>
		<path
			d='M17 44 V18 C17 10, 31 10, 31 18 V47 C31 54, 19 54, 19 47 V24 C19 19, 27 19, 27 24 V42'
			stroke='#141312'
			strokeWidth='5.4'
			strokeLinecap='round'
			strokeLinejoin='round'
		/>
		<path
			d='M17 44 V18 C17 10, 31 10, 31 18 V47 C31 54, 19 54, 19 47 V24 C19 19, 27 19, 27 24 V42'
			stroke='#EAE4D6'
			strokeWidth='2.6'
			strokeLinecap='round'
			strokeLinejoin='round'
		/>
	</svg>
);

/**
 * 3. Craft Lab Prop: Craft / Editing Scissors with crossed blades & ochre finger handles
 */
export const EditingScissorsProp: FC<{
	className?: string;
}> = ({ className = 'w-14 h-12' }) => (
	<svg
		viewBox='0 0 84 72'
		fill='none'
		xmlns='http://www.w3.org/2000/svg'
		className={`pointer-events-none select-none overflow-visible ${className}`}
		aria-hidden='true'
	>
		{/* Twin steel scissor blades */}
		<polygon points='38,34 76,16 74,23 41,40' fill='#D7CEBC' stroke='#141312' strokeWidth='2.3' strokeLinejoin='round' />
		<polygon points='38,38 75,54 77,47 42,33' fill='#EAE4D6' stroke='#141312' strokeWidth='2.3' strokeLinejoin='round' />
		{/* Finger handle arms + ochre loops */}
		<path d='M39 36 L25 22' stroke='#141312' strokeWidth='4.2' strokeLinecap='round' />
		<path d='M39 36 L25 50' stroke='#141312' strokeWidth='4.2' strokeLinecap='round' />
		<circle cx='18' cy='18' r='10' fill='none' stroke='#141312' strokeWidth='6.2' />
		<circle cx='18' cy='18' r='10' fill='none' stroke='#E0AC3C' strokeWidth='3.2' />
		<circle cx='18' cy='54' r='10' fill='none' stroke='#141312' strokeWidth='6.2' />
		<circle cx='18' cy='54' r='10' fill='none' stroke='#E0AC3C' strokeWidth='3.2' />
		{/* Pivot screw rivet */}
		<circle cx='41' cy='36' r='3.2' fill='#E0AC3C' stroke='#141312' strokeWidth='2' />
	</svg>
);

/**
 * 4. Field Archive Prop: Black archival triangular Photo-Album Corner Mount
 */
export const PhotoCornerMount: FC<{
	className?: string;
	corner?: 'top-left' | 'top-right';
}> = ({ className = 'w-8 h-8', corner = 'top-left' }) => {
	const pts = corner === 'top-right' ? '4,4 40,4 40,40' : '4,4 40,4 4,40';
	const stitch =
		corner === 'top-right' ? 'M14 9 L35 30' : 'M30 9 L9 30';

	return (
		<svg
			viewBox='0 0 44 44'
			fill='none'
			xmlns='http://www.w3.org/2000/svg'
			className={`pointer-events-none select-none overflow-visible ${className}`}
			aria-hidden='true'
		>
			<polygon points={pts} fill='#1C1E22' stroke='#141312' strokeWidth='2.3' strokeLinejoin='round' />
			<path d={stitch} stroke='#E0AC3C' strokeWidth='1.7' strokeDasharray='3 3' strokeLinecap='round' />
		</svg>
	);
};

/**
 * 5. Contact Brief Prop: Perforated Postage Stamp with paper-plane ink emblem
 */
export const PostageStampProp: FC<{
	className?: string;
}> = ({ className = 'w-14 h-14' }) => (
	<svg
		viewBox='0 0 72 72'
		fill='none'
		xmlns='http://www.w3.org/2000/svg'
		className={`pointer-events-none select-none overflow-visible ${className}`}
		aria-hidden='true'
	>
		{/* Solid shadow */}
		<rect x='9' y='9' width='56' height='56' rx='2' fill='#141312' />
		{/* Serrated stamp outer card */}
		<rect
			x='6'
			y='6'
			width='56'
			height='56'
			rx='2'
			fill='#EFE8D8'
			stroke='#141312'
			strokeWidth='2.4'
			strokeDasharray='5 3'
		/>
		<rect x='13' y='13' width='42' height='42' fill='#C94A34' stroke='#141312' strokeWidth='2' />
		{/* Paper-plane dispatch glyph */}
		<polygon points='21,34 48,22 39,46 32,37' fill='#EFE8D8' stroke='#141312' strokeWidth='2' strokeLinejoin='round' />
		<line x1='32' y1='37' x2='48' y2='22' stroke='#141312' strokeWidth='1.8' />
		<rect x='6' y='6' width='56' height='56' fill='url(#ds-crayon-chalk)' />
	</svg>
);

/**
 * Sketchy double-pass marker underline for handwritten emphasis.
 */
export const HandDrawnUnderline: FC<{
	className?: string;
	stroke?: string;
}> = ({ className = 'w-full h-3', stroke = '#E0AC3C' }) => (
	<svg
		viewBox='0 0 140 16'
		preserveAspectRatio='none'
		fill='none'
		xmlns='http://www.w3.org/2000/svg'
		className={`pointer-events-none select-none ${className}`}
		aria-hidden='true'
	>
		<path
			d='M3 10 Q42 5 74 8 T137 7'
			stroke={stroke}
			strokeWidth='2.8'
			strokeLinecap='round'
			vectorEffect='non-scaling-stroke'
		/>
		<path
			d='M10 13 Q56 9 130 11'
			stroke={stroke}
			strokeWidth='1.8'
			strokeLinecap='round'
			opacity='0.72'
			vectorEffect='non-scaling-stroke'
		/>
	</svg>
);

/**
 * Asymmetric jagged paper starburst tucked behind focal frames (static for crisp 60fps scroll)
 */
export const PeekingStarburst: FC<{
	className?: string;
	fill?: string;
	stroke?: string;
}> = ({ className = 'w-24 h-24', fill = '#EFE8D8', stroke = '#141312' }) => (
	<svg
		viewBox='0 0 120 120'
		fill='none'
		xmlns='http://www.w3.org/2000/svg'
		className={`pointer-events-none select-none ${className}`}
		aria-hidden='true'
	>
		<path
			d='M62 6 L72 34 L102 18 L86 46 L116 58 L87 72 L106 99 L75 87 L66 115 L52 87 L22 103 L35 74 L6 63 L35 48 L18 20 L48 35 Z'
			fill={fill}
		/>
		<path
			d='M62 6 L72 34 L102 18 L86 46 L116 58 L87 72 L106 99 L75 87 L66 115 L52 87 L22 103 L35 74 L6 63 L35 48 L18 20 L48 35 Z'
			fill='url(#ds-crayon-chalk)'
		/>
		<path
			d='M62 6 L72 34 L102 18 L86 46 L116 58 L87 72 L106 99 L75 87 L66 115 L52 87 L22 103 L35 74 L6 63 L35 48 L18 20 L48 35 Z'
			fill='none'
			stroke={stroke}
			strokeWidth='2.8'
			strokeLinejoin='round'
		/>
	</svg>
);

/**
 * Hand-inked 4-point sparkle cluster (static for smooth 60fps scroll)
 */
export const HandInkedSparkles: FC<{
	className?: string;
	fill?: string;
	stroke?: string;
}> = ({ className = 'w-14 h-12', fill = '#EFE8D8', stroke = '#141312' }) => (
	<svg
		viewBox='0 0 68 56'
		fill='none'
		xmlns='http://www.w3.org/2000/svg'
		className={`pointer-events-none select-none ${className}`}
		aria-hidden='true'
	>
		<path
			d='M24 4 L28 19 L43 23 L28 27 L24 42 L20 27 L5 23 L20 19 Z'
			fill={fill}
		/>
		<path
			d='M24 4 L28 19 L43 23 L28 27 L24 42 L20 27 L5 23 L20 19 Z'
			fill='url(#ds-crayon-chalk)'
		/>
		<path
			d='M24 4 L28 19 L43 23 L28 27 L24 42 L20 27 L5 23 L20 19 Z'
			fill='none'
			stroke={stroke}
			strokeWidth='2.3'
			strokeLinejoin='round'
		/>
		<path
			d='M52 24 L54.5 34 L64 36.5 L54.5 39 L52 49 L49.5 39 L40 36.5 L49.5 34 Z'
			fill={fill}
		/>
		<path
			d='M52 24 L54.5 34 L64 36.5 L54.5 39 L52 49 L49.5 39 L40 36.5 L49.5 34 Z'
			fill='url(#ds-crayon-chalk)'
		/>
		<path
			d='M52 24 L54.5 34 L64 36.5 L54.5 39 L52 49 L49.5 39 L40 36.5 L49.5 34 Z'
			fill='none'
			stroke={stroke}
			strokeWidth='2'
			strokeLinejoin='round'
		/>
	</svg>
);

/**
 * Organic hand-drawn curved marker arrow (zero runtime SVG filters for fast rendering)
 */
export const HandDrawnArrow: FC<{
	className?: string;
	variant?: 'curved-right' | 'down-right' | 'down-left' | 'up-right' | 'curved-left';
	stroke?: string;
}> = ({ className = 'w-16 h-12', variant = 'curved-right', stroke = '#141312' }) => {
	const paths: Record<NonNullable<typeof variant>, { stem: string; head: string }> = {
		'curved-right': {
			stem: 'M8 28 C24 22, 42 22, 60 28',
			head: 'M50 20 L62 28 L50 36',
		},
		'down-right': {
			stem: 'M10 10 C32 10, 46 22, 50 44',
			head: 'M41 37 L50 46 L58 35',
		},
		'down-left': {
			stem: 'M62 10 C40 10, 26 22, 22 44',
			head: 'M14 35 L22 46 L31 37',
		},
		'up-right': {
			stem: 'M10 46 C26 44, 44 32, 54 12',
			head: 'M42 15 L55 10 L58 23',
		},
		'curved-left': {
			stem: 'M64 28 C48 22, 30 22, 12 28',
			head: 'M22 20 L10 28 L22 36',
		},
	};
	const chosen = paths[variant];

	return (
		<svg
			viewBox='0 0 72 56'
			fill='none'
			xmlns='http://www.w3.org/2000/svg'
			className={`pointer-events-none select-none ${className}`}
			aria-hidden='true'
		>
			<path
				d={chosen.stem}
				stroke={stroke}
				strokeWidth='3'
				strokeLinecap='round'
			/>
			<path
				d={chosen.head}
				stroke={stroke}
				strokeWidth='3'
				strokeLinecap='round'
				strokeLinejoin='round'
			/>
		</svg>
	);
};

/**
 * Purposeful handwritten margin annotation + curved arrow pointing toward a specific UI element.
 */
export const MarginCallout: FC<{
	label: string;
	direction?: 'down-left' | 'down-right' | 'up-right' | 'right' | 'left';
	onDarkMat?: boolean;
	className?: string;
}> = ({ label, direction = 'down-left', onDarkMat = false, className = '' }) => {
	const ink = onDarkMat ? '#F2E9D4' : '#161718';
	const textCls = onDarkMat
		? 'text-[#F2E9D4] drop-shadow-[1px_1px_0_#0A0B0C]'
		: 'text-[#161718]';

	if (direction === 'left') {
		return (
			<div
				className={`pointer-events-none select-none inline-flex items-center gap-1.5 ${className}`}
			>
				<HandDrawnArrow variant='curved-left' className='w-10 h-7 shrink-0' stroke={ink} />
				<span className={`ds-hand-note text-[13.5px] sm:text-[14.5px] font-bold leading-tight whitespace-nowrap ${textCls}`}>
					{label}
				</span>
			</div>
		);
	}

	if (direction === 'right') {
		return (
			<div
				className={`pointer-events-none select-none inline-flex items-center gap-1.5 ${className}`}
			>
				<span className={`ds-hand-note text-[13.5px] sm:text-[14.5px] font-bold leading-tight whitespace-nowrap ${textCls}`}>
					{label}
				</span>
				<HandDrawnArrow variant='curved-right' className='w-10 h-7 shrink-0' stroke={ink} />
			</div>
		);
	}

	if (direction === 'up-right') {
		return (
			<div
				className={`pointer-events-none select-none inline-flex items-start gap-1.5 ${className}`}
			>
				<span className={`ds-hand-note text-[14px] sm:text-[15px] font-bold leading-tight -rotate-2 pt-2.5 ${textCls}`}>
					{label}
				</span>
				<HandDrawnArrow variant='up-right' className='w-10 h-8 shrink-0 -translate-y-1' stroke={ink} />
			</div>
		);
	}

	if (direction === 'down-right') {
		return (
			<div
				className={`pointer-events-none select-none inline-flex items-end gap-1.5 ${className}`}
			>
				<span className={`ds-hand-note text-[14px] sm:text-[15px] font-bold leading-tight -rotate-2 pb-2 ${textCls}`}>
					{label}
				</span>
				<HandDrawnArrow variant='down-right' className='w-9 h-8 shrink-0 translate-y-1' stroke={ink} />
			</div>
		);
	}

	return (
		<div
			className={`pointer-events-none select-none inline-flex items-end gap-1.5 ${className}`}
		>
			<HandDrawnArrow variant='down-left' className='w-9 h-8 shrink-0 translate-y-1' stroke={ink} />
			<span className={`ds-hand-note text-[14px] sm:text-[15px] font-bold leading-tight rotate-1 pb-2 ${textCls}`}>
				{label}
			</span>
		</div>
	);
};

/**
 * Playful hand-inked spaghetti ribbon loop doodle for Digital Spaghetti motif accents
 */
export const SpaghettiLoopRibbon: FC<{
	className?: string;
}> = ({ className = 'w-28 h-16' }) => (
	<svg
		viewBox='0 0 140 72'
		fill='none'
		xmlns='http://www.w3.org/2000/svg'
		className={`pointer-events-none select-none ${className}`}
		aria-hidden='true'
	>
		<path
			d='M8 52 C26 12, 62 12, 58 38 C54 62, 26 56, 36 34 C48 10, 102 12, 130 42'
			stroke='#141312'
			strokeWidth='10'
			strokeLinecap='round'
		/>
		<path
			d='M8 52 C26 12, 62 12, 58 38 C54 62, 26 56, 36 34 C48 10, 102 12, 130 42'
			stroke='#E0AC3C'
			strokeWidth='5.5'
			strokeLinecap='round'
		/>
		<path
			d='M20 34 C30 22, 44 21, 50 26 M82 22 C96 20, 110 24, 118 32'
			stroke='#EFE8D8'
			strokeWidth='1.7'
			strokeLinecap='round'
		/>
	</svg>
);

/**
 * Retro Super-8 / camcorder 2D comic ink spot illustration (VideoPortfolioSection decoration)
 */
export const HandDrawnCameraRig: FC<{
	className?: string;
}> = ({ className = 'w-20 h-16' }) => (
	<svg
		viewBox='0 0 110 86'
		fill='none'
		xmlns='http://www.w3.org/2000/svg'
		className={`pointer-events-none select-none ${className}`}
		aria-hidden='true'
	>
		<circle cx='34' cy='22' r='14' fill='#E0AC3C' stroke='#141312' strokeWidth='2.8' />
		<line x1='34' y1='10' x2='34' y2='34' stroke='#141312' strokeWidth='1.8' />
		<line x1='22' y1='22' x2='46' y2='22' stroke='#141312' strokeWidth='1.8' />
		<circle cx='34' cy='22' r='4.5' fill='#EFE8D8' stroke='#141312' strokeWidth='2.2' />
		<circle cx='66' cy='20' r='15' fill='#346996' stroke='#141312' strokeWidth='2.8' />
		<line x1='57' y1='11' x2='75' y2='29' stroke='#141312' strokeWidth='1.8' />
		<circle cx='66' cy='20' r='4.5' fill='#EFE8D8' stroke='#141312' strokeWidth='2.2' />
		<path d='M23 39 L81 38 L82 75 L22 76 Z' fill='#141312' />
		<path
			d='M20 36 L78 35 L79 72 L19 73 Z'
			fill='#EFE8D8'
			stroke='#141312'
			strokeWidth='2.8'
			strokeLinejoin='round'
		/>
		<rect x='25' y='42' width='36' height='14' rx='2' fill='#C7B89B' stroke='#141312' strokeWidth='2' />
		<path d='M29 46 L35 52 M37 46 L43 52 M45 46 L51 52' stroke='#141312' strokeWidth='1.6' strokeLinecap='round' />
		<circle cx='69' cy='46' r='4' fill='#C94A34' stroke='#141312' strokeWidth='2' />
		<path
			d='M78 44 L103 36 L104 68 L78 60 Z'
			fill='#E0AC3C'
			stroke='#141312'
			strokeWidth='2.8'
			strokeLinejoin='round'
		/>
		<line x1='86' y1='42' x2='86' y2='62' stroke='#141312' strokeWidth='2' />
		<line x1='92' y1='43' x2='96' y2='41' stroke='#EFE8D8' strokeWidth='2' strokeLinecap='round' />
		<rect x='18' y='6' width='88' height='70' fill='url(#ds-crayon-chalk)' />
	</svg>
);

/**
 * Hand-drawn NLE timeline monitor (StudioDeskSection decoration)
 */
export const HandDrawnTimelineMonitor: FC<{
	className?: string;
}> = ({ className = 'w-20 h-16' }) => (
	<svg
		viewBox='0 0 112 84'
		fill='none'
		xmlns='http://www.w3.org/2000/svg'
		className={`pointer-events-none select-none ${className}`}
		aria-hidden='true'
	>
		<rect x='6' y='8' width='96' height='66' rx='5' fill='#141312' />
		<rect x='3' y='5' width='96' height='66' rx='5' fill='#EFE8D8' stroke='#141312' strokeWidth='2.8' />
		<rect x='11' y='13' width='80' height='26' rx='2' fill='#346996' stroke='#141312' strokeWidth='2.2' />
		<path d='M16 18 L24 18 M16 22 L21 22' stroke='#EFE8D8' strokeWidth='1.8' strokeLinecap='round' opacity='0.7' />
		<polygon points='45,19 59,26 45,33' fill='#E0AC3C' stroke='#141312' strokeWidth='2' strokeLinejoin='round' />
		<rect x='11' y='45' width='26' height='8' fill='#C94A34' stroke='#141312' strokeWidth='1.8' />
		<rect x='40' y='45' width='34' height='8' fill='#E0AC3C' stroke='#141312' strokeWidth='1.8' />
		<rect x='11' y='56' width='48' height='7' fill='#A8DC7C' stroke='#141312' strokeWidth='1.8' />
		<line x1='48' y1='41' x2='48' y2='66' stroke='#C94A34' strokeWidth='2.4' />
		<rect x='3' y='5' width='96' height='66' rx='5' fill='url(#ds-crayon-chalk)' />
	</svg>
);

/**
 * Hand-drawn notepad card + red marker check & pencil (BlueprintProcessSection decoration)
 */
export const HandDrawnScriptDoodle: FC<{
	className?: string;
}> = ({ className = 'w-20 h-16' }) => (
	<svg
		viewBox='0 0 110 88'
		fill='none'
		xmlns='http://www.w3.org/2000/svg'
		className={`pointer-events-none select-none ${className}`}
		aria-hidden='true'
	>
		<polygon points='12,12 80,8 84,80 16,82' fill='#141312' />
		<polygon points='9,9 77,5 81,77 13,79' fill='#EFE8D8' stroke='#141312' strokeWidth='2.6' strokeLinejoin='round' />
		<circle cx='22' cy='8' r='3' fill='#E0AC3C' stroke='#141312' strokeWidth='1.8' />
		<circle cx='38' cy='7' r='3' fill='#E0AC3C' stroke='#141312' strokeWidth='1.8' />
		<circle cx='54' cy='6' r='3' fill='#E0AC3C' stroke='#141312' strokeWidth='1.8' />
		<path d='M22 25 L64 23 M23 36 L58 34 M24 47 L66 45' stroke='#141312' strokeWidth='2.4' strokeLinecap='round' />
		<path d='M24 60 L31 67 L46 53' stroke='#C94A34' strokeWidth='3.2' strokeLinecap='round' strokeLinejoin='round' />
		<polygon points='76,20 96,42 90,48 70,26' fill='#E0AC3C' stroke='#141312' strokeWidth='2.2' strokeLinejoin='round' />
		<polygon points='96,42 103,49 90,48' fill='#C94A34' stroke='#141312' strokeWidth='2' strokeLinejoin='round' />
		<line x1='74' y1='25' x2='90' y2='42' stroke='#141312' strokeWidth='1.4' />
		<polygon points='9,9 77,5 81,77 13,79' fill='url(#ds-crayon-chalk)' />
	</svg>
);

/**
 * Hand-inked director clapperboard spot illustration (ServicesSection decoration)
 */
export const HandDrawnClapperboard: FC<{
	className?: string;
}> = ({ className = 'w-24 h-20' }) => (
	<svg
		viewBox='0 0 116 92'
		fill='none'
		xmlns='http://www.w3.org/2000/svg'
		className={`pointer-events-none select-none ${className}`}
		aria-hidden='true'
	>
		<rect x='14' y='35' width='86' height='50' rx='4' fill='#141312' />
		<polygon
			points='10,27 94,10 98,24 13,40'
			fill='#EFE8D8'
			stroke='#141312'
			strokeWidth='2.6'
			strokeLinejoin='round'
		/>
		<polygon points='26,24 38,21 43,34 31,37' fill='#141312' />
		<polygon points='52,19 64,16 69,29 57,32' fill='#141312' />
		<polygon points='78,13 90,11 94,24 83,26' fill='#141312' />
		<rect
			x='11'
			y='32'
			width='86'
			height='50'
			rx='4'
			fill='#EFE8D8'
			stroke='#141312'
			strokeWidth='2.8'
		/>
		<rect x='11' y='32' width='86' height='14' fill='#E0AC3C' stroke='#141312' strokeWidth='2.4' />
		<circle cx='21' cy='39' r='2.8' fill='#141312' />
		<path d='M22 57 L64 57 M22 68 L84 68 M68 57 L84 57' stroke='#141312' strokeWidth='2.4' strokeLinecap='round' />
		<rect x='70' y='52' width='16' height='10' rx='1.5' fill='#C94A34' stroke='#141312' strokeWidth='1.8' />
		<rect x='11' y='32' width='86' height='50' rx='4' fill='url(#ds-crayon-chalk)' />
	</svg>
);

/**
 * Hand-drawn browser window + code tag & cursor doodle (ShowcaseSection decoration)
 */
export const HandDrawnBrowserSketch: FC<{
	className?: string;
}> = ({ className = 'w-24 h-20' }) => (
	<svg
		viewBox='0 0 116 90'
		fill='none'
		xmlns='http://www.w3.org/2000/svg'
		className={`pointer-events-none select-none ${className}`}
		aria-hidden='true'
	>
		<rect x='12' y='14' width='92' height='68' rx='5' fill='#141312' />
		<rect x='8' y='10' width='92' height='68' rx='5' fill='#EFE8D8' stroke='#141312' strokeWidth='2.8' />
		<rect x='8' y='10' width='92' height='16' rx='4' fill='#E0AC3C' stroke='#141312' strokeWidth='2.4' />
		<circle cx='18' cy='18' r='2.5' fill='#C94A34' stroke='#141312' strokeWidth='1.4' />
		<circle cx='27' cy='18' r='2.5' fill='#346996' stroke='#141312' strokeWidth='1.4' />
		<rect x='16' y='34' width='44' height='26' rx='2' fill='#346996' stroke='#141312' strokeWidth='2.2' />
		<path d='M28 43 L22 47 L28 51 M46 43 L52 47 L46 51 M39 41 L35 53' stroke='#EFE8D8' strokeWidth='2.2' strokeLinecap='round' strokeLinejoin='round' />
		<path d='M67 37 L90 37 M67 47 L86 47 M67 57 L91 57 M16 68 L74 68' stroke='#141312' strokeWidth='2.4' strokeLinecap='round' />
		<polygon points='84,56 105,65 95,69 92,80' fill='#C94A34' stroke='#141312' strokeWidth='2.2' strokeLinejoin='round' />
		<rect x='8' y='10' width='92' height='68' rx='5' fill='url(#ds-crayon-chalk)' />
	</svg>
);

/**
 * Hand-drawn open envelope + brief sheet & seal doodle (Contact section decoration)
 */
export const HandDrawnEnvelopeDoodle: FC<{
	className?: string;
}> = ({ className = 'w-24 h-20' }) => (
	<svg
		viewBox='0 0 116 90'
		fill='none'
		xmlns='http://www.w3.org/2000/svg'
		className={`pointer-events-none select-none ${className}`}
		aria-hidden='true'
	>
		<polygon points='24,10 92,8 90,56 22,58' fill='#EFE8D8' stroke='#141312' strokeWidth='2.6' strokeLinejoin='round' />
		<path d='M34 22 L76 21 M34 31 L68 30' stroke='#141312' strokeWidth='2.2' strokeLinecap='round' />
		<rect x='16' y='35' width='86' height='48' rx='4' fill='#141312' />
		<rect x='12' y='31' width='86' height='48' rx='4' fill='#C7B89B' stroke='#141312' strokeWidth='2.8' />
		<path d='M13 33 L55 59 L97 33' stroke='#141312' strokeWidth='2.6' strokeLinejoin='round' fill='#EFE8D8' />
		<circle cx='55' cy='58' r='8' fill='#C94A34' stroke='#141312' strokeWidth='2.2' />
		<path d='M52 58 L54.5 60.5 L59 55.5' stroke='#EFE8D8' strokeWidth='2' strokeLinecap='round' strokeLinejoin='round' />
		<rect x='12' y='8' width='86' height='72' rx='4' fill='url(#ds-crayon-chalk)' />
	</svg>
);

/**
 * Imperfect hand-inked oval marker loop to circle callouts
 */
export const HandDrawnMarkerCircle: FC<{
	className?: string;
	stroke?: string;
}> = ({ className = 'w-full h-full', stroke = '#C94A34' }) => (
	<svg
		viewBox='0 0 120 50'
		preserveAspectRatio='none'
		fill='none'
		xmlns='http://www.w3.org/2000/svg'
		className={`pointer-events-none select-none ${className}`}
		aria-hidden='true'
	>
		<path
			d='M14 28 C10 10, 52 3, 98 11 C116 14, 118 35, 92 43 C54 50, 12 43, 8 24 C6 15, 22 9, 44 8'
			stroke={stroke}
			strokeWidth='2.6'
			strokeLinecap='round'
			vectorEffect='non-scaling-stroke'
		/>
	</svg>
);

/**
 * Repeating 35mm perforated filmstrip bar (homage to Shorts SBt0ISitIeI)
 */
export const FilmstripStrip: FC<{
	className?: string;
}> = ({ className = 'w-full h-5' }) => {
	const uid = useId().replace(/:/g, '');
	const patternId = `ds-film-holes-${uid}`;

	return (
		<svg
			className={`pointer-events-none select-none block ${className}`}
			viewBox='0 0 1200 24'
			preserveAspectRatio='none'
			xmlns='http://www.w3.org/2000/svg'
			aria-hidden='true'
		>
			<defs>
				<pattern id={patternId} width='32' height='24' patternUnits='userSpaceOnUse'>
					<rect width='32' height='24' fill='#201814' />
					<rect x='6' y='5' width='12' height='14' rx='2.5' fill='#EFE8D8' />
					<line x1='0' y1='1' x2='32' y2='1' stroke='#141312' strokeWidth='2' />
					<line x1='0' y1='23' x2='32' y2='23' stroke='#141312' strokeWidth='2' />
				</pattern>
			</defs>
			<rect width='1200' height='24' fill={`url(#${patternId})`} />
		</svg>
	);
};

export type StudioDividerVariant =
	| 'ruler'
	| 'perforation'
	| 'clapper-ticks'
	| 'timecode'
	| 'crop-marks'
	| 'airmail';

/**
 * Six distinct handcrafted section dividers (never plain borders, distinct from FilmstripStrip).
 */
export const StudioSectionDivider: FC<{
	variant: StudioDividerVariant;
	label: LocalizedText;
}> = ({ variant, label }) => {
	const { t } = useLanguage();
	const { isDark } = useDesignVariant();
	const textLabel = t(label);

	const lineInk = isDark ? 'rgba(242, 233, 212, 0.22)' : 'rgba(20, 19, 18, 0.24)';
	const tickInk = isDark ? 'rgba(242, 233, 212, 0.34)' : 'rgba(20, 19, 18, 0.35)';
	const badgeCls = isDark
		? 'border-[#141312] bg-[#EFE8D8] text-[#161718] shadow-[3px_3px_0_#070809]'
		: 'border-[#141312] bg-[#F5EFE2] text-[#161718] shadow-[3px_3px_0_#141312]';

	if (variant === 'ruler') {
		return (
			<div aria-hidden='true' className='ds-studio-divider relative w-full py-2 overflow-hidden select-none'>
				<div className='max-w-7xl mx-auto px-5 md:px-10 flex items-center gap-3'>
					<div
						className='flex-1 h-4 border-t border-b'
						style={{
							borderColor: lineInk,
							backgroundImage: `repeating-linear-gradient(to right, ${tickInk} 0 1px, transparent 1px 11px), repeating-linear-gradient(to right, ${tickInk} 0 1.5px, transparent 1.5px 44px)`,
							backgroundSize: '100% 7px, 100% 13px',
							backgroundPosition: 'top left',
							backgroundRepeat: 'repeat-x',
						}}
					/>
					<span className={`px-3 py-1 rounded-[4px] border-[1.8px] font-mono text-[10px] font-black uppercase tracking-wider shrink-0 ${badgeCls}`}>
						+ {textLabel} +
					</span>
					<div
						className='flex-1 h-4 border-t border-b'
						style={{
							borderColor: lineInk,
							backgroundImage: `repeating-linear-gradient(to right, ${tickInk} 0 1px, transparent 1px 11px), repeating-linear-gradient(to right, ${tickInk} 0 1.5px, transparent 1.5px 44px)`,
							backgroundSize: '100% 7px, 100% 13px',
							backgroundPosition: 'top left',
							backgroundRepeat: 'repeat-x',
						}}
					/>
				</div>
			</div>
		);
	}

	if (variant === 'perforation') {
		return (
			<div aria-hidden='true' className='ds-studio-divider relative w-full py-2.5 overflow-hidden select-none'>
				<div className='max-w-7xl mx-auto px-5 md:px-10 flex items-center gap-3'>
					<svg viewBox='0 0 28 24' fill='none' className='w-6 h-5 shrink-0'>
						<circle cx='7' cy='7' r='4' stroke={isDark ? '#E0AC3C' : '#141312'} strokeWidth='2.2' />
						<circle cx='7' cy='17' r='4' stroke={isDark ? '#E0AC3C' : '#141312'} strokeWidth='2.2' />
						<path d='M11 9 L26 16 M11 15 L26 8' stroke={isDark ? '#EFE8D8' : '#141312'} strokeWidth='2.2' strokeLinecap='round' />
					</svg>
					<div className='flex-1 border-t-2 border-dashed' style={{ borderColor: lineInk }} />
					<span className={`px-3 py-1 rounded-[4px] border-[1.8px] font-mono text-[10px] font-black uppercase tracking-wider -rotate-1 shrink-0 ${badgeCls}`}>
						{textLabel}
					</span>
					<div className='flex-1 border-t-2 border-dashed' style={{ borderColor: lineInk }} />
				</div>
			</div>
		);
	}

	if (variant === 'clapper-ticks') {
		return (
			<div aria-hidden='true' className='ds-studio-divider relative w-full py-2 overflow-hidden select-none'>
				<div className='relative max-w-7xl mx-auto px-5 md:px-10 flex items-center justify-center'>
					<div
						className='w-full h-3 rounded-[2px] border-[1.8px] border-[#141312]'
						style={{
							backgroundImage:
								'repeating-linear-gradient(-55deg, #E0AC3C 0 12px, #24262A 12px 24px)',
						}}
					/>
					<span className={`absolute px-3.5 py-1 rounded-[4px] border-[1.8px] font-mono text-[10px] font-black uppercase tracking-wider ${badgeCls}`}>
						{textLabel}
					</span>
				</div>
			</div>
		);
	}

	if (variant === 'timecode') {
		return (
			<div aria-hidden='true' className='ds-studio-divider relative w-full py-2.5 overflow-hidden select-none'>
				<div className='max-w-7xl mx-auto px-5 md:px-10 flex items-center gap-2.5'>
					<div
						className='flex-1 h-2 border-b'
						style={{
							borderColor: lineInk,
							backgroundImage: `repeating-linear-gradient(to right, ${tickInk} 0 1px, transparent 1px 16px)`,
						}}
					/>
					<div className='inline-flex flex-col items-center shrink-0'>
						<svg viewBox='0 0 14 9' className='w-3 h-2 mb-0.5'>
							<polygon points='0,0 14,0 7,9' fill='#C94A34' />
						</svg>
						<span className={`px-3 py-1 rounded-[4px] border-[1.8px] font-mono text-[10px] font-black uppercase tracking-wider ds-tabular ${badgeCls}`}>
							00:02:14:00 · {textLabel}
						</span>
					</div>
					<div
						className='flex-1 h-2 border-b'
						style={{
							borderColor: lineInk,
							backgroundImage: `repeating-linear-gradient(to right, ${tickInk} 0 1px, transparent 1px 16px)`,
						}}
					/>
				</div>
			</div>
		);
	}

	if (variant === 'crop-marks') {
		const markStroke = isDark ? '#E0AC3C' : '#141312';
		return (
			<div aria-hidden='true' className='ds-studio-divider relative w-full py-2.5 overflow-hidden select-none'>
				<div className='max-w-7xl mx-auto px-5 md:px-10 flex items-center gap-3'>
					<svg viewBox='0 0 24 24' fill='none' className='w-5 h-5 shrink-0'>
						<circle cx='12' cy='12' r='6' stroke={markStroke} strokeWidth='1.8' />
						<path d='M12 2 V22 M2 12 H22' stroke={markStroke} strokeWidth='1.6' />
					</svg>
					<div className='flex-1 h-[3px] border-t border-b' style={{ borderColor: lineInk }} />
					<span className={`px-3 py-1 rounded-[4px] border-[1.8px] font-mono text-[10px] font-black uppercase tracking-wider shrink-0 ${badgeCls}`}>
						{textLabel}
					</span>
					<div className='flex-1 h-[3px] border-t border-b' style={{ borderColor: lineInk }} />
					<svg viewBox='0 0 24 24' fill='none' className='w-5 h-5 shrink-0'>
						<circle cx='12' cy='12' r='6' stroke={markStroke} strokeWidth='1.8' />
						<path d='M12 2 V22 M2 12 H22' stroke={markStroke} strokeWidth='1.6' />
					</svg>
				</div>
			</div>
		);
	}

	// 'airmail'
	return (
		<div aria-hidden='true' className='ds-studio-divider relative w-full py-2 overflow-hidden select-none'>
			<div className='relative max-w-7xl mx-auto px-5 md:px-10 flex items-center justify-center'>
				<div
					className='w-full h-2.5 rounded-[2px] border-[1.8px] border-[#141312]'
					style={{
						backgroundImage:
							'repeating-linear-gradient(-45deg, #C94A34 0 10px, #EFE8D8 10px 18px, #346996 18px 28px, #EFE8D8 28px 36px)',
					}}
				/>
				<span className={`absolute px-3.5 py-1 rounded-[4px] border-[1.8px] font-mono text-[10px] font-black uppercase tracking-wider ${badgeCls}`}>
					{textLabel}
				</span>
			</div>
		</div>
	);
};

/**
 * Colored-pencil / crayon bar inside hand-drawn vertical black brackets (homage to Shorts C3pZKF9TNjs)
 */
export const CrayonBracketBar: FC<{
	tone?: 'red' | 'blue' | 'yellow';
	className?: string;
}> = ({ tone = 'red', className = 'w-14 h-5' }) => {
	const fillUrl =
		tone === 'blue'
			? 'url(#ds-crayon-blue)'
			: tone === 'yellow'
				? 'url(#ds-crayon-yellow)'
				: 'url(#ds-crayon-red)';

	return (
		<svg
			viewBox='0 0 72 24'
			fill='none'
			xmlns='http://www.w3.org/2000/svg'
			className={`pointer-events-none select-none shrink-0 ${className}`}
			aria-hidden='true'
		>
			<rect x='4' y='5' width='64' height='14' fill={fillUrl} />
			<path
				d='M4 3 L4 21 M68 3 L68 21 M4 5.5 Q36 4.5 68 5.5 M4 18.5 Q36 19.5 68 18.5'
				stroke='#141312'
				strokeWidth='2.3'
				strokeLinecap='round'
			/>
		</svg>
	);
};
