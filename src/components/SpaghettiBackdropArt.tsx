import { memo, type FC } from 'react';
import { useDesignVariant } from '../context/DesignVariantContext';

export type BackdropSectionKey =
	| 'hero'
	| 'videos'
	| 'studio-desk'
	| 'blueprint'
	| 'services'
	| 'experience'
	| 'web-builds'
	| 'contact';

const HalftoneCloud: FC<{
	dotColor: string;
	className?: string;
}> = ({ dotColor, className = '' }) => (
	<svg
		viewBox='0 0 120 96'
		fill='none'
		className={`pointer-events-none select-none ${className}`}
		aria-hidden='true'
	>
		{[0, 1, 2, 3, 4].map((row) =>
			[0, 1, 2, 3, 4, 5].map((col) => {
				const r = Math.max(1.2, 4.2 - (row + col) * 0.32);
				const cx = 12 + col * 19 + (row % 2 === 1 ? 9 : 0);
				const cy = 12 + row * 18;
				return <circle key={`${row}-${col}`} cx={cx} cy={cy} r={r} fill={dotColor} />;
			}),
		)}
	</svg>
);

const StarburstPatch: FC<{
	fill?: string;
	className?: string;
}> = ({ fill = '#E5AF32', className = 'w-16 h-16' }) => (
	<svg
		viewBox='0 0 88 88'
		fill='none'
		className={`pointer-events-none select-none ${className}`}
		aria-hidden='true'
	>
		<polygon
			points='47,8 56,28 77,20 67,41 85,55 62,59 68,81 46,67 30,83 31,61 9,60 25,43 11,23 34,29'
			fill='#141312'
		/>
		<polygon
			points='43,4 52,24 73,16 63,37 81,51 58,55 64,77 42,63 26,79 27,57 5,56 21,39 7,19 30,25'
			fill={fill}
		/>
		<polygon
			points='43,4 52,24 73,16 63,37 81,51 58,55 64,77 42,63 26,79 27,57 5,56 21,39 7,19 30,25'
			fill='url(#ds-crayon-chalk)'
		/>
		<polygon
			points='43,4 52,24 73,16 63,37 81,51 58,55 64,77 42,63 26,79 27,57 5,56 21,39 7,19 30,25'
			fill='none'
			stroke='#141312'
			strokeWidth='2.4'
			strokeLinejoin='round'
		/>
	</svg>
);

const SparkleCluster: FC<{
	fill?: string;
	className?: string;
}> = ({ fill = '#EFE8D8', className = 'w-14 h-14' }) => (
	<svg
		viewBox='0 0 68 64'
		fill='none'
		className={`pointer-events-none select-none ${className}`}
		aria-hidden='true'
	>
		<path
			d='M22 6 C23 18 26 21 38 22 C26 23 23 26 22 38 C21 26 18 23 6 22 C18 21 21 18 22 6 Z'
			fill={fill}
		/>
		<path
			d='M22 6 C23 18 26 21 38 22 C26 23 23 26 22 38 C21 26 18 23 6 22 C18 21 21 18 22 6 Z'
			fill='url(#ds-crayon-chalk)'
		/>
		<path
			d='M22 6 C23 18 26 21 38 22 C26 23 23 26 22 38 C21 26 18 23 6 22 C18 21 21 18 22 6 Z'
			fill='none'
			stroke='#141312'
			strokeWidth='2.2'
			strokeLinejoin='round'
		/>
		<path
			d='M50 30 C50.5 38 52.5 40 60 41 C52.5 42 50.5 44 50 52 C49.5 44 47.5 42 40 41 C47.5 40 49.5 38 50 30 Z'
			fill='#E5AF32'
		/>
		<path
			d='M50 30 C50.5 38 52.5 40 60 41 C52.5 42 50.5 44 50 52 C49.5 44 47.5 42 40 41 C47.5 40 49.5 38 50 30 Z'
			fill='url(#ds-crayon-chalk)'
		/>
		<path
			d='M50 30 C50.5 38 52.5 40 60 41 C52.5 42 50.5 44 50 52 C49.5 44 47.5 42 40 41 C47.5 40 49.5 38 50 30 Z'
			fill='none'
			stroke='#141312'
			strokeWidth='2'
			strokeLinejoin='round'
		/>
	</svg>
);

const TapeScrap: FC<{
	className?: string;
}> = ({ className = 'w-20 h-7' }) => (
	<svg
		viewBox='0 0 96 34'
		fill='none'
		className={`pointer-events-none select-none ${className}`}
		aria-hidden='true'
	>
		<polygon
			points='5,6 90,4 86,12 92,20 87,28 4,30 9,22 3,14'
			fill='#E3CB96'
			fillOpacity='0.92'
			stroke='#141312'
			strokeWidth='2'
			strokeLinejoin='round'
		/>
		<line x1='22' y1='11' x2='54' y2='10' stroke='#B39458' strokeWidth='1.5' strokeLinecap='round' />
		<line x1='38' y1='21' x2='72' y2='20' stroke='#B39458' strokeWidth='1.5' strokeLinecap='round' />
	</svg>
);

const CORNER_CROP_PATHS: Record<
	'top-left' | 'top-right' | 'bottom-left' | 'bottom-right',
	{ d: string; cx: number; cy: number; isRight: boolean }
> = {
	'top-left': { d: 'M3 16 V3 H16', cx: 8, cy: 8, isRight: false },
	'top-right': { d: 'M6 3 H19 V16', cx: 14, cy: 8, isRight: true },
	'bottom-left': { d: 'M3 6 V19 H16', cx: 8, cy: 14, isRight: false },
	'bottom-right': { d: 'M6 19 H19 V6', cx: 14, cy: 14, isRight: true },
};

const CornerCropBracket: FC<{
	label: string;
	inkColor: string;
	corner?: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';
	className?: string;
}> = ({ label, inkColor, corner = 'top-left', className = '' }) => {
	const spec = CORNER_CROP_PATHS[corner];
	const bracketSvg = (
		<svg viewBox='0 0 22 22' fill='none' className='size-4 shrink-0'>
			<path d={spec.d} stroke={inkColor} strokeWidth='2.2' strokeLinecap='square' />
			<circle cx={spec.cx} cy={spec.cy} r='1.5' fill={inkColor} />
		</svg>
	);

	return (
		<div
			aria-hidden='true'
			className={`pointer-events-none select-none inline-flex items-center gap-2 font-mono text-[9px] font-black tracking-[0.18em] uppercase ${className}`}
			style={{ color: inkColor }}
		>
			{!spec.isRight && bracketSvg}
			<span>{label}</span>
			{spec.isRight && bracketSvg}
		</div>
	);
};

const CrayonZigzag: FC<{
	stroke: string;
	className?: string;
}> = ({ stroke, className = 'w-28 h-8' }) => (
	<svg
		viewBox='0 0 130 34'
		fill='none'
		className={`pointer-events-none select-none ${className}`}
		aria-hidden='true'
	>
		<path
			d='M6 22 L18 8 L28 24 L42 7 L54 25 L68 9 L80 24 L95 8 L108 24 L123 10'
			stroke={stroke}
			strokeWidth='4.2'
			strokeLinecap='round'
			strokeLinejoin='round'
		/>
	</svg>
);

const DoodleLoop: FC<{
	stroke: string;
	className?: string;
}> = ({ stroke, className = 'w-32 h-24' }) => (
	<svg
		viewBox='0 0 140 104'
		fill='none'
		className={`pointer-events-none select-none ${className}`}
		aria-hidden='true'
	>
		<path
			d='M8 86 C36 86 58 64 56 42 C54 24 38 22 36 38 C34 56 64 68 92 48 C110 36 122 20 132 10'
			stroke={stroke}
			strokeWidth='2.4'
			strokeDasharray='5 6'
			strokeLinecap='round'
		/>
		<path
			d='M121 11 L133 9 L130 21'
			stroke={stroke}
			strokeWidth='2.4'
			strokeLinecap='round'
			strokeLinejoin='round'
		/>
	</svg>
);

const ClapperCutout: FC<{
	className?: string;
}> = ({ className = 'w-16 h-14' }) => (
	<svg
		viewBox='0 0 96 86'
		fill='none'
		className={`pointer-events-none select-none ${className}`}
		aria-hidden='true'
	>
		<rect x='14' y='30' width='72' height='48' rx='4' fill='#141312' />
		<polygon points='12,24 78,8 83,22 17,38' fill='#141312' />
		<rect
			x='10'
			y='26'
			width='72'
			height='48'
			rx='4'
			fill='#EFE8D8'
			stroke='#141312'
			strokeWidth='2.4'
		/>
		<line x1='22' y1='42' x2='68' y2='42' stroke='#141312' strokeWidth='2.2' strokeLinecap='round' />
		<line x1='22' y1='56' x2='54' y2='56' stroke='#D65A3E' strokeWidth='3' strokeLinecap='round' />
		<polygon
			points='8,20 74,4 79,18 13,34'
			fill='#E5AF32'
			stroke='#141312'
			strokeWidth='2.2'
			strokeLinejoin='round'
		/>
		<line x1='25' y1='17' x2='22' y2='31' stroke='#141312' strokeWidth='3.2' />
		<line x1='45' y1='12' x2='42' y2='26' stroke='#141312' strokeWidth='3.2' />
		<line x1='64' y1='7' x2='61' y2='21' stroke='#141312' strokeWidth='3.2' />
		<rect x='10' y='26' width='72' height='48' rx='4' fill='url(#ds-crayon-chalk)' />
	</svg>
);

const PlayheadMarker: FC<{
	className?: string;
}> = ({ className = 'w-12 h-14' }) => (
	<svg
		viewBox='0 0 72 88'
		fill='none'
		className={`pointer-events-none select-none ${className}`}
		aria-hidden='true'
	>
		<line x1='38' y1='32' x2='38' y2='82' stroke='#141312' strokeWidth='4' strokeLinecap='round' />
		<polygon points='20,12 56,12 56,30 38,44 20,30' fill='#141312' />
		<line x1='34' y1='28' x2='34' y2='78' stroke='#D65A3E' strokeWidth='2.6' strokeLinecap='round' />
		<polygon
			points='16,8 52,8 52,26 34,40 16,26'
			fill='#E5AF32'
			stroke='#141312'
			strokeWidth='2.3'
			strokeLinejoin='round'
		/>
		<circle cx='34' cy='21' r='3.5' fill='#EFE8D8' stroke='#141312' strokeWidth='1.8' />
		<polygon points='16,8 52,8 52,26 34,40 16,26' fill='url(#ds-crayon-chalk)' />
	</svg>
);

const KeyframeTrack: FC<{
	stroke: string;
	className?: string;
}> = ({ stroke, className = 'w-32 h-9' }) => (
	<svg
		viewBox='0 0 148 40'
		fill='none'
		className={`pointer-events-none select-none ${className}`}
		aria-hidden='true'
	>
		<path
			d='M16 20 Q 74 8 132 20'
			stroke={stroke}
			strokeWidth='2.2'
			strokeDasharray='5 5'
			strokeLinecap='round'
		/>
		<polygon points='19,12 29,21 19,30 9,21' fill='#141312' />
		<polygon
			points='16,9 26,18 16,27 6,18'
			fill='#E5AF32'
			stroke='#141312'
			strokeWidth='2'
			strokeLinejoin='round'
		/>
		<polygon points='135,12 145,21 135,30 125,21' fill='#141312' />
		<polygon
			points='132,9 142,18 132,27 122,18'
			fill='#4D9DE0'
			stroke='#141312'
			strokeWidth='2'
			strokeLinejoin='round'
		/>
		<circle cx='74' cy='14' r='3.2' fill='#D65A3E' stroke='#141312' strokeWidth='1.8' />
	</svg>
);

const PencilCutout: FC<{
	className?: string;
	direction?: 'left' | 'right';
}> = ({ className = 'w-24 h-8', direction = 'left' }) => (
	<svg
		viewBox='0 0 122 38'
		fill='none'
		className={`pointer-events-none select-none ${className}`}
		aria-hidden='true'
	>
		{direction === 'left' ? (
			<>
				<polygon points='16,22 36,13 118,13 118,31 36,31' fill='#141312' />
				<rect x='100' y='9' width='14' height='18' rx='3' fill='#D65A3E' stroke='#141312' strokeWidth='2.2' />
				<rect x='32' y='9' width='68' height='18' fill='#E5AF32' stroke='#141312' strokeWidth='2.2' />
				<polygon points='32,9 12,18 32,27' fill='#EFE8D8' stroke='#141312' strokeWidth='2.2' strokeLinejoin='round' />
				<polygon points='20,14.5 12,18 20,21.5' fill='#141312' />
				<rect x='12' y='9' width='102' height='18' fill='url(#ds-crayon-chalk)' />
			</>
		) : (
			<>
				<polygon points='12,13 94,13 114,22 94,31 12,31' fill='#141312' />
				<rect x='8' y='9' width='14' height='18' rx='3' fill='#D65A3E' stroke='#141312' strokeWidth='2.2' />
				<rect x='22' y='9' width='68' height='18' fill='#E5AF32' stroke='#141312' strokeWidth='2.2' />
				<polygon points='90,9 110,18 90,27' fill='#EFE8D8' stroke='#141312' strokeWidth='2.2' strokeLinejoin='round' />
				<polygon points='102,14.5 110,18 102,21.5' fill='#141312' />
				<rect x='8' y='9' width='102' height='18' fill='url(#ds-crayon-chalk)' />
			</>
		)}
	</svg>
);

const CassetteWheel: FC<{
	className?: string;
}> = ({ className = 'w-14 h-14' }) => (
	<svg
		viewBox='0 0 88 88'
		fill='none'
		className={`pointer-events-none select-none ${className}`}
		aria-hidden='true'
	>
		<circle cx='47' cy='47' r='31' fill='#141312' />
		<circle cx='43' cy='43' r='31' fill='#EFE8D8' stroke='#141312' strokeWidth='2.4' />
		<circle cx='43' cy='43' r='16' fill='#4D9DE0' stroke='#141312' strokeWidth='2.2' />
		<circle cx='43' cy='43' r='6.5' fill='#141312' />
		<rect x='40.5' y='21' width='5' height='8' rx='1' fill='#141312' />
		<rect x='40.5' y='57' width='5' height='8' rx='1' fill='#141312' />
		<rect x='21' y='40.5' width='8' height='5' rx='1' fill='#141312' />
		<rect x='57' y='40.5' width='8' height='5' rx='1' fill='#141312' />
		<circle cx='43' cy='43' r='31' fill='url(#ds-crayon-chalk)' />
	</svg>
);

/**
 * Rich, lightweight 2D Digital Spaghetti zine & studio desk artwork mounted per section.
 * Pure static vector props + halftone print patches on z-0 so foreground cards at z-10 stay crisp at 60fps.
 */
export const SpaghettiBackdropArt: FC<{ section: BackdropSectionKey }> = memo(({ section }) => {
	const { isDark } = useDesignVariant();

	const ghostInk = isDark ? 'rgba(242, 233, 212, 0.22)' : 'rgba(20, 19, 18, 0.22)';
	const softHalftone = isDark ? 'rgba(242, 233, 212, 0.14)' : 'rgba(20, 19, 18, 0.14)';
	const pastelCard = '#EFE8D8';
	const mustard = '#E5AF32';
	const coral = '#D65A3E';
	const cobalt = '#4D9DE0';
	const mint = '#58C480';

	if (section === 'hero') {
		return (
			<div aria-hidden='true' className='pointer-events-none select-none absolute inset-0 overflow-hidden z-0'>
				<CornerCropBracket
					label='STUDIO // 30FPS'
					inkColor={ghostInk}
					className='hidden sm:inline-flex absolute top-24 left-6 lg:left-10'
				/>
				<HalftoneCloud
					dotColor={softHalftone}
					className='hidden md:block absolute top-24 right-[44%] w-28 h-24 opacity-80'
				/>
				<StarburstPatch
					fill={mustard}
					className='hidden min-[1400px]:block absolute top-40 left-3 w-14 h-14 -rotate-12 opacity-90'
				/>
				<SparkleCluster
					fill={pastelCard}
					className='hidden min-[1400px]:block absolute bottom-24 left-3 w-12 h-12 opacity-90'
				/>
				<KeyframeTrack
					stroke={ghostInk}
					className='hidden min-[1400px]:block absolute bottom-6 right-8 w-28 h-8 opacity-85'
				/>
				<CrayonZigzag
					stroke={isDark ? 'rgba(229, 175, 50, 0.34)' : 'rgba(201, 74, 52, 0.30)'}
					className='hidden lg:block absolute bottom-6 left-10 w-24 h-6 -rotate-3'
				/>
			</div>
		);
	}

	if (section === 'videos') {
		return (
			<div aria-hidden='true' className='pointer-events-none select-none absolute inset-0 overflow-hidden z-0'>
				<HalftoneCloud
					dotColor={isDark ? 'rgba(229, 175, 50, 0.18)' : 'rgba(20, 19, 18, 0.14)'}
					className='hidden sm:block absolute top-12 left-6 w-28 h-24'
				/>
				<CornerCropBracket
					label='SCREENING ROOM // CH.01'
					inkColor={ghostInk}
					corner='top-right'
					className='hidden sm:inline-flex absolute top-12 right-6'
				/>
				{/* Vintage 35mm Film Reel Cutout (Right Margin) */}
				<svg
					viewBox='0 0 96 96'
					fill='none'
					className='hidden min-[1400px]:block absolute top-32 right-3 w-16 h-16 rotate-12 opacity-90'
				>
					<circle cx='50' cy='50' r='36' fill='#141312' />
					<circle cx='46' cy='46' r='36' fill={pastelCard} stroke='#141312' strokeWidth='2.6' />
					<circle cx='46' cy='46' r='10' fill={mustard} stroke='#141312' strokeWidth='2.2' />
					<circle cx='46' cy='23' r='6.5' fill='#141312' />
					<circle cx='46' cy='69' r='6.5' fill='#141312' />
					<circle cx='23' cy='46' r='6.5' fill='#141312' />
					<circle cx='69' cy='46' r='6.5' fill='#141312' />
					<circle cx='46' cy='46' r='36' fill='url(#ds-crayon-chalk)' />
				</svg>
				{/* Vertical Sprocket Strip Doodle (Left Margin) */}
				<svg
					viewBox='0 0 36 160'
					fill='none'
					className='hidden min-[1400px]:block absolute top-[40%] left-4 w-8 h-36 -rotate-3 opacity-85'
				>
					<rect x='6' y='6' width='26' height='148' rx='3' fill='#141312' />
					<rect x='3' y='3' width='26' height='148' rx='3' fill='#282A2E' stroke='#141312' strokeWidth='2.2' />
					{[14, 38, 62, 86, 110, 134].map((y) => (
						<rect key={y} x='9' y={y} width='14' height='10' rx='1.5' fill={pastelCard} />
					))}
				</svg>
				<ClapperCutout className='hidden min-[1400px]:block absolute top-[66%] right-3 w-16 h-14 -rotate-6 opacity-90' />
				<StarburstPatch
					fill={coral}
					className='hidden min-[1400px]:block absolute bottom-24 left-3 w-14 h-14 rotate-6 opacity-90'
				/>
				{/* Hand-Inked Audio Waveform Scrap (Bottom Right) */}
				<svg
					viewBox='0 0 124 64'
					fill='none'
					className='hidden lg:block absolute bottom-6 right-8 w-28 h-14 -rotate-3 opacity-90'
				>
					<rect x='8' y='10' width='110' height='46' rx='4' fill='#141312' />
					<rect x='4' y='6' width='110' height='46' rx='4' fill={pastelCard} stroke='#141312' strokeWidth='2.4' />
					{[18, 28, 38, 48, 58, 68, 78, 88, 98].map((x, i) => {
						const h = [12, 24, 18, 30, 14, 26, 20, 10, 16][i];
						return (
							<rect
								key={x}
								x={x}
								y={29 - h / 2}
								width='5'
								height={h}
								rx='2'
								fill={i % 2 === 0 ? cobalt : coral}
								stroke='#141312'
								strokeWidth='1.3'
							/>
						);
					})}
					<rect x='4' y='6' width='110' height='46' rx='4' fill='url(#ds-crayon-chalk)' />
				</svg>
				<SparkleCluster
					fill={mustard}
					className='hidden md:block absolute bottom-6 left-10 w-12 h-12'
				/>
			</div>
		);
	}

	if (section === 'studio-desk') {
		return (
			<div aria-hidden='true' className='pointer-events-none select-none absolute inset-0 overflow-hidden z-0'>
				<CornerCropBracket
					label='WORKBENCH // TOOLS'
					inkColor={ghostInk}
					className='hidden sm:inline-flex absolute top-5 left-6'
				/>
				<HalftoneCloud
					dotColor={softHalftone}
					className='hidden md:block absolute top-4 right-8 w-28 h-24'
				/>
				{/* Hand-Drawn Drafting Set-Square Cutout (Left Gutter) */}
				<svg
					viewBox='0 0 100 100'
					fill='none'
					className='hidden min-[1400px]:block absolute top-[44%] left-3 w-16 h-16 -rotate-12 opacity-90'
				>
					<polygon points='18,86 18,16 88,86' fill='#141312' />
					<polygon
						points='14,82 14,12 84,82'
						fill={mustard}
						stroke='#141312'
						strokeWidth='2.4'
						strokeLinejoin='round'
					/>
					<polygon
						points='28,68 28,42 54,68'
						fill={pastelCard}
						stroke='#141312'
						strokeWidth='2'
						strokeLinejoin='round'
					/>
					<polygon points='14,82 14,12 84,82' fill='url(#ds-crayon-chalk)' />
				</svg>
				<PencilCutout className='hidden min-[1400px]:block absolute top-[34%] right-3 w-16 h-6 rotate-12 opacity-90' />
				<StarburstPatch
					fill={cobalt}
					className='hidden min-[1400px]:block absolute bottom-20 right-3 w-14 h-14 rotate-12 opacity-90'
				/>
				<TapeScrap className='hidden lg:block absolute bottom-5 left-8 w-20 h-7 rotate-3' />
				<SparkleCluster
					fill={mustard}
					className='hidden xl:block absolute bottom-5 left-[44%] w-10 h-10 opacity-90'
				/>
				<DoodleLoop stroke={ghostInk} className='hidden lg:block absolute bottom-4 right-24 w-28 h-16' />
			</div>
		);
	}

	if (section === 'blueprint') {
		return (
			<div aria-hidden='true' className='pointer-events-none select-none absolute inset-0 overflow-hidden z-0'>
				<HalftoneCloud
					dotColor={isDark ? 'rgba(130, 190, 255, 0.16)' : 'rgba(20, 19, 18, 0.13)'}
					className='hidden sm:block absolute top-10 left-6 w-28 h-24'
				/>
				{/* Hand-Inked Bezier Curve with Tangent Handles */}
				<svg
					viewBox='0 0 210 92'
					fill='none'
					className='hidden lg:block absolute top-8 right-[20%] w-44 h-20 opacity-85'
				>
					<path
						d='M16 70 C54 14 140 78 190 22'
						stroke={ghostInk}
						strokeWidth='2.4'
						strokeDasharray='5 5'
						strokeLinecap='round'
					/>
					<rect x='11' y='65' width='10' height='10' fill={pastelCard} stroke='#141312' strokeWidth='2' />
					<rect x='185' y='17' width='10' height='10' fill={pastelCard} stroke='#141312' strokeWidth='2' />
				</svg>
				<PlayheadMarker className='hidden min-[1400px]:block absolute top-[28%] left-3.5 w-12 h-14 -rotate-6 opacity-90' />
				{/* Taped Storyboard Sketch Frame (Right Gutter) */}
				<svg
					viewBox='0 0 96 86'
					fill='none'
					className='hidden min-[1400px]:block absolute top-[44%] right-3 w-16 h-16 rotate-6 opacity-90'
				>
					<rect x='10' y='18' width='78' height='58' rx='4' fill='#141312' />
					<rect x='6' y='14' width='78' height='58' rx='4' fill={pastelCard} stroke='#141312' strokeWidth='2.3' />
					<rect x='14' y='24' width='62' height='28' rx='2' fill={cobalt} stroke='#141312' strokeWidth='2' />
					<circle cx='32' cy='38' r='6' fill={mustard} stroke='#141312' strokeWidth='1.8' />
					<polygon points='48,46 60,30 70,46' fill={mint} stroke='#141312' strokeWidth='1.8' />
					<rect x='26' y='4' width='38' height='13' rx='1.5' fill='#E3CB96' stroke='#141312' strokeWidth='1.8' />
					<rect x='6' y='14' width='78' height='58' rx='4' fill='url(#ds-crayon-chalk)' />
				</svg>
				<SparkleCluster fill={pastelCard} className='hidden min-[1400px]:block absolute top-[56%] left-3.5 w-12 h-12' />
				<StarburstPatch
					fill={mustard}
					className='hidden min-[1400px]:block absolute bottom-24 left-3 w-14 h-14 -rotate-6 opacity-90'
				/>
				<KeyframeTrack
					stroke={ghostInk}
					className='hidden lg:block absolute bottom-6 left-10 w-32 h-9 opacity-85'
				/>
				<CornerCropBracket
					label='C1 // MOTION GRAPH'
					inkColor={ghostInk}
					corner='bottom-right'
					className='hidden sm:inline-flex absolute bottom-6 right-6'
				/>
			</div>
		);
	}

	if (section === 'services') {
		return (
			<div aria-hidden='true' className='pointer-events-none select-none absolute inset-0 overflow-hidden z-0'>
				<CornerCropBracket
					label='PRODUCTION PACKAGES // 03'
					inkColor={ghostInk}
					className='hidden sm:inline-flex absolute top-8 left-6'
				/>
				<HalftoneCloud
					dotColor={softHalftone}
					className='hidden md:block absolute top-10 right-6 w-28 h-24'
				/>
				<TapeScrap className='hidden min-[1400px]:block absolute top-[30%] left-3 w-16 h-6 -rotate-6 opacity-85' />
				{/* Hand-Cut Spec Ticket Cutout (Strictly Outside Left Gutter, Lower Mid) */}
				<svg
					viewBox='0 0 92 104'
					fill='none'
					className='hidden min-[1400px]:block absolute top-[56%] left-3 w-16 h-18 -rotate-12 opacity-90'
				>
					<polygon points='22,12 78,12 84,30 84,96 14,96 14,30' fill='#141312' />
					<polygon
						points='18,8 74,8 80,26 80,92 10,92 10,26'
						fill={pastelCard}
						stroke='#141312'
						strokeWidth='2.4'
						strokeLinejoin='round'
					/>
					<circle cx='46' cy='21' r='5' fill={mustard} stroke='#141312' strokeWidth='2' />
					<line x1='22' y1='44' x2='68' y2='44' stroke='#141312' strokeWidth='2.5' strokeLinecap='round' />
					<line x1='22' y1='58' x2='58' y2='58' stroke={coral} strokeWidth='3.5' strokeLinecap='round' />
					<line x1='22' y1='72' x2='64' y2='72' stroke='#141312' strokeWidth='2.2' strokeLinecap='round' strokeDasharray='4 4' />
					<polygon points='18,8 74,8 80,26 80,92 10,92 10,26' fill='url(#ds-crayon-chalk)' />
				</svg>
				<SparkleCluster fill={mint} className='hidden min-[1400px]:block absolute top-[40%] right-3 w-12 h-12' />
				<StarburstPatch
					fill={mustard}
					className='hidden min-[1400px]:block absolute bottom-24 right-3 w-14 h-14 rotate-12 opacity-90'
				/>
				<CrayonZigzag
					stroke={isDark ? 'rgba(239, 232, 216, 0.25)' : 'rgba(20, 19, 18, 0.22)'}
					className='hidden lg:block absolute bottom-6 left-10 w-28 h-7 rotate-3'
				/>
				<PencilCutout className='hidden lg:block absolute bottom-6 right-12 w-24 h-8 -rotate-6 opacity-90' />
			</div>
		);
	}

	if (section === 'experience') {
		return (
			<div aria-hidden='true' className='pointer-events-none select-none absolute inset-0 overflow-hidden z-0'>
				<HalftoneCloud
					dotColor={softHalftone}
					className='hidden sm:block absolute top-10 left-8 w-28 h-24'
				/>
				<CornerCropBracket
					label='ARCHIVE // CREDITS'
					inkColor={ghostInk}
					corner='top-right'
					className='hidden sm:inline-flex absolute top-10 right-8'
				/>
				<SparkleCluster fill={pastelCard} className='hidden min-[1400px]:block absolute top-[32%] left-3.5 w-12 h-12' />
				{/* Vintage Wax / Studio Seal Cutout (Right Gutter) */}
				<svg
					viewBox='0 0 92 92'
					fill='none'
					className='hidden min-[1400px]:block absolute top-[46%] right-3 w-16 h-16 rotate-12 opacity-90'
				>
					<circle cx='49' cy='49' r='34' fill='#141312' />
					<circle cx='45' cy='45' r='34' fill={coral} stroke='#141312' strokeWidth='2.4' />
					<circle cx='45' cy='45' r='24' fill={pastelCard} stroke='#141312' strokeWidth='2' strokeDasharray='4 3' />
					<polygon
						points='45,27 50,38 62,39 53,47 55,59 45,53 35,59 37,47 28,39 40,38'
						fill={mustard}
						stroke='#141312'
						strokeWidth='2'
						strokeLinejoin='round'
					/>
					<circle cx='45' cy='45' r='34' fill='url(#ds-crayon-chalk)' />
				</svg>
				<CassetteWheel className='hidden min-[1400px]:block absolute top-[58%] left-3 w-14 h-14 -rotate-12 opacity-90' />
				<StarburstPatch
					fill={cobalt}
					className='hidden min-[1400px]:block absolute bottom-20 left-3 w-14 h-14 -rotate-12 opacity-90'
				/>
				<DoodleLoop stroke={ghostInk} className='hidden lg:block absolute bottom-4 left-12 w-24 h-14 opacity-80' />
				<TapeScrap className='hidden lg:block absolute bottom-6 right-12 w-20 h-7 -rotate-6' />
			</div>
		);
	}

	if (section === 'web-builds') {
		return (
			<div aria-hidden='true' className='pointer-events-none select-none absolute inset-0 overflow-hidden z-0'>
				<CornerCropBracket
					label='CREATIVE TECH // DOM'
					inkColor={ghostInk}
					className='hidden sm:inline-flex absolute top-9 left-6'
				/>
				<HalftoneCloud
					dotColor={softHalftone}
					className='hidden md:block absolute top-10 right-8 w-28 h-24'
				/>
				<SparkleCluster fill={mint} className='hidden min-[1400px]:block absolute top-[34%] right-3 w-12 h-12' />
				{/* Hand-Drawn Isometric Paper Cube (Strictly Outside Left Gutter, Mid) */}
				<svg
					viewBox='0 0 90 94'
					fill='none'
					className='hidden min-[1400px]:block absolute top-[50%] left-3 w-16 h-16 -rotate-6 opacity-90'
				>
					<polygon points='46,10 80,28 80,68 46,86 12,68 12,28' fill='#141312' />
					<polygon points='42,6 76,24 42,42 8,24' fill={mustard} stroke='#141312' strokeWidth='2.3' strokeLinejoin='round' />
					<polygon points='8,24 42,42 42,82 8,64' fill={pastelCard} stroke='#141312' strokeWidth='2.3' strokeLinejoin='round' />
					<polygon points='76,24 42,42 42,82 76,64' fill={cobalt} stroke='#141312' strokeWidth='2.3' strokeLinejoin='round' />
					<polygon points='42,6 76,24 76,64 42,82 8,64 8,24' fill='url(#ds-crayon-chalk)' />
				</svg>
				{/* Pixel Pointer + < /> Card Cutout (Right Gutter) */}
				<svg
					viewBox='0 0 96 86'
					fill='none'
					className='hidden min-[1400px]:block absolute bottom-20 right-3 w-16 h-14 rotate-6 opacity-90'
				>
					<rect x='10' y='14' width='76' height='56' rx='5' fill='#141312' />
					<rect x='6' y='10' width='76' height='56' rx='5' fill={pastelCard} stroke='#141312' strokeWidth='2.4' />
					<path d='M28 32 L18 39 L28 46 M46 30 L38 48 M56 32 L66 39 L56 46' stroke='#141312' strokeWidth='2.5' strokeLinecap='round' strokeLinejoin='round' />
					<polygon points='68,48 86,58 76,62 72,72' fill={coral} stroke='#141312' strokeWidth='2' strokeLinejoin='round' />
					<rect x='6' y='10' width='76' height='56' rx='5' fill='url(#ds-crayon-chalk)' />
				</svg>
				<StarburstPatch fill={mint} className='hidden min-[1400px]:block absolute bottom-16 left-3 w-14 h-14 rotate-12 opacity-90' />
				<DoodleLoop stroke={ghostInk} className='hidden lg:block absolute bottom-6 left-24 w-28 h-16' />
				<KeyframeTrack stroke={ghostInk} className='hidden lg:block absolute bottom-6 right-12 w-32 h-9 opacity-85' />
			</div>
		);
	}

	// 'contact'
	return (
		<div aria-hidden='true' className='pointer-events-none select-none absolute inset-0 overflow-hidden z-0'>
			<HalftoneCloud
				dotColor={softHalftone}
				className='hidden sm:block absolute top-12 right-8 w-28 h-24'
			/>
			<CornerCropBracket
				label='DISPATCH // BRIEF'
				inkColor={ghostInk}
				className='hidden sm:inline-flex absolute top-10 left-6'
			/>
			<SparkleCluster fill={pastelCard} className='hidden min-[1400px]:block absolute top-[42%] right-3.5 w-12 h-12' />
			{/* Folded Paper Airplane + Flight Loop (Strictly Outside Left Gutter, Lower Mid) */}
			<svg
				viewBox='0 0 116 92'
				fill='none'
				className='hidden min-[1400px]:block absolute top-[54%] left-3 w-16 h-14 -rotate-6 opacity-90'
			>
				<path
					d='M6 76 C24 62 36 74 44 58'
					stroke={ghostInk}
					strokeWidth='2.2'
					strokeDasharray='4 5'
					strokeLinecap='round'
				/>
				<polygon points='34,34 102,16 68,66 56,48' fill='#141312' />
				<polygon points='30,30 98,12 64,62 52,44' fill={pastelCard} stroke='#141312' strokeWidth='2.4' strokeLinejoin='round' />
				<polygon points='52,44 98,12 58,52' fill={mustard} stroke='#141312' strokeWidth='2' strokeLinejoin='round' />
				<polygon points='30,30 98,12 64,62 52,44' fill='url(#ds-crayon-chalk)' />
			</svg>
			<StarburstPatch fill={coral} className='hidden min-[1400px]:block absolute bottom-22 right-3 w-14 h-14 rotate-6 opacity-90' />
			<TapeScrap className='hidden lg:block absolute bottom-6 left-12 w-20 h-7 -rotate-3' />
			<PencilCutout className='hidden lg:block absolute bottom-6 right-14 w-24 h-8 rotate-3 opacity-90' />
		</div>
	);
});
