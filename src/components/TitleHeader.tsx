import { type ReactNode } from 'react';
import { HandCutPaperTag } from './HandcraftArt';

export interface TitleHeaderProps {
	title: string;
	sub: string;
	figCode?: string;
	description?: string;
	bullets?: string[];
	align?: 'left' | 'center';
	badgeColor?: 'red' | 'blue' | 'yellow' | 'green' | 'cream';
	onDarkMat?: boolean;
	handcraftItalic?: boolean;
	rightSlot?: ReactNode;
}

const TitleHeader = ({
	title,
	sub,
	figCode,
	description,
	bullets,
	align = 'left',
	onDarkMat = false,
	handcraftItalic = false,
	rightSlot,
}: TitleHeaderProps) => {
	const alignCls =
		align === 'center'
			? 'items-center text-center mx-auto'
			: 'items-start text-left';

	const cleanIndex = figCode ? figCode.replace(/^FIG\./i, '') : null;

	return (
		<div className='flex flex-col lg:flex-row lg:items-end justify-between gap-6'>
			<div className={`flex flex-col gap-3 max-w-2xl ${alignCls}`}>
				<div className='inline-flex flex-wrap items-center gap-3 select-none'>
					{cleanIndex && (
						<HandCutPaperTag
							tone='cream'
							rotate='-rotate-2'
							className='font-mono text-[11px] font-black ds-tabular'
						>
							#{cleanIndex}
						</HandCutPaperTag>
					)}
					<HandCutPaperTag
						tone={onDarkMat ? 'mustard' : 'sky'}
						rotate='rotate-[0.6deg]'
						className='ds-hand-note text-[14px] sm:text-[15px] font-bold tracking-wide uppercase'
					>
						{sub}
					</HandCutPaperTag>
				</div>

				<h2
					className={`${
						handcraftItalic
							? 'ds-italic-editorial font-semibold'
							: 'ds-heading-editorial'
					} text-3xl sm:text-4xl md:text-[44px] leading-[1.07] tracking-tight ${
						onDarkMat
							? 'text-[#F7F1D5] drop-shadow-[3px_3px_0_#141312]'
							: 'text-[var(--ink-primary)]'
					}`}
				>
					{title}
				</h2>

				{bullets && bullets.length > 0 && (
					<div
						className={`flex flex-wrap items-center gap-x-4 gap-y-1.5 pt-0.5 font-mono text-xs font-bold select-none ${
							align === 'center' ? 'justify-center' : ''
						} ${onDarkMat ? 'text-[var(--ink-on-dark-muted)]' : 'text-[var(--ink-muted)]'}`}
					>
						{bullets.map((bullet, idx) => (
							<span key={bullet} className='inline-flex items-center gap-2'>
								{idx > 0 && (
									<span
										className={
											onDarkMat
												? 'text-[var(--accent-highlight)]/65'
												: 'text-[var(--ink-primary)]/30'
										}
										aria-hidden='true'
									>
										·
									</span>
								)}
								<span>{bullet}</span>
							</span>
						))}
					</div>
				)}

				{description && (
					<p
						className={`text-sm md:text-base leading-relaxed max-w-xl font-medium ${
							onDarkMat ? 'text-[var(--ink-on-dark-muted)]' : 'text-[var(--ink-secondary)]'
						}`}
					>
						{description}
					</p>
				)}
			</div>

			{rightSlot && <div className='shrink-0'>{rightSlot}</div>}
		</div>
	);
};

export default TitleHeader;
