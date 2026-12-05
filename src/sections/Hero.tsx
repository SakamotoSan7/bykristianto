import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';
import { useLanguage } from '../context/useLanguage';
import { useSound } from '../context/useSound';
import { useDesignVariant } from '../context/DesignVariantContext';
import { AudioIcon, AudioMutedIcon } from '../components/Icons';
import {
	HandCutHeroHighlightBacking,
	HandCutPaperTag,
	HandInkedSparkles,
	MarginCallout,
	PeekingStarburst,
	SpaghettiLoopRibbon,
	StudioPushPin,
} from '../components/HandcraftArt';
import SpaghettiCablesCanvas from '../components/SpaghettiCablesCanvas';
import { SpaghettiBackdropArt } from '../components/SpaghettiBackdropArt';

const HERO_WORDS_EN = ['Motion', 'Explainers', '9:16 Reels', 'Websites'];
const HERO_WORDS_ID = ['Motion', 'Explainer', 'Reels 9:16', 'Website'];

const Hero = () => {
	const { lang, t } = useLanguage();
	const { sfxLevel, soundEnabled, toggleSound } = useSound();
	const { isDark, isHandcraft } = useDesignVariant();
	const heroRef = useRef<HTMLElement | null>(null);
	const [lastPlucked, setLastPlucked] = useState<string>('');

	// Atomic rotating word ticker: active index always modulo words.length (never blank/out-of-bounds)
	const [ticker, setTicker] = useState<{
		tick: number;
		activeIdx: number;
		prevIdx: number | null;
	}>({ tick: 0, activeIdx: 0, prevIdx: null });

	const words = lang === 'id' ? HERO_WORDS_ID : HERO_WORDS_EN;

	useEffect(() => {
		if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

		const intervalId = window.setInterval(() => {
			setTicker((prev) => ({
				tick: prev.tick + 1,
				prevIdx: prev.activeIdx,
				activeIdx: (prev.activeIdx + 1) % words.length,
			}));
		}, 3400);

		return () => window.clearInterval(intervalId);
	}, [words.length]);

	useGSAP(
		() => {
			if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
			// Motion weight hierarchy (Lesson 02): heavy headline -> mid cards -> snappy pills
			gsap.fromTo(
				'.ds-hero-heavy',
				{ y: 18, opacity: 0 },
				{ y: 0, opacity: 1, duration: 0.54, ease: 'expo.out' }
			);
			gsap.fromTo(
				'.ds-hero-mid',
				{ y: 12, opacity: 0 },
				{ y: 0, opacity: 1, stagger: 0.06, duration: 0.42, delay: 0.08, ease: 'expo.out' }
			);
			gsap.fromTo(
				'.ds-hero-light',
				{ y: 8, opacity: 0 },
				{ y: 0, opacity: 1, stagger: 0.04, duration: 0.3, delay: 0.14, ease: 'expo.out' }
			);
		},
		{ scope: heroRef }
	);

	const scrollTo = (id: string) => {
		const el = document.getElementById(id);
		if (el) {
			const top = el.getBoundingClientRect().top + window.pageYOffset - 84;
			window.scrollTo({ top, behavior: 'smooth' });
		}
	};

	return (
		<section
			id='hero'
			ref={heroRef}
			data-hero-stage
			className='substrate-newsprint relative overflow-hidden min-h-screen min-h-[100dvh] flex flex-col justify-center pt-[84px] sm:pt-[96px] lg:pt-[104px] pb-10 sm:pb-12 lg:pb-14'
		>
			<SpaghettiBackdropArt section='hero' />

			{/* Live Verlet Physics Studio Patch Cords Canvas */}
			<SpaghettiCablesCanvas onPluck={setLastPlucked} />

			<div className='relative z-20 w-full max-w-7xl mx-auto px-5 md:px-10'>
				<div className='grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-end'>
					{/* Left 7 Cols: Editorial Positioning & Metrics */}
					<div data-hero-copy className='lg:col-span-7 min-w-0 flex flex-col gap-5 relative'>
						{isHandcraft && (
							<HandInkedSparkles
								className='hidden xl:block absolute -top-7 -left-10 w-12 h-10 -rotate-12'
								fill='#F2C044'
							/>
						)}

						{/* Availability Line (Full-perimeter SVG scissor-cut strip in Handcraft) */}
						{isHandcraft ? (
							<HandCutPaperTag
								tone='cream'
								rotate='-rotate-[0.6deg]'
								className='ds-hero-light self-start text-[11px] sm:text-xs font-mono font-black select-none'
							>
								<span className='size-2 shrink-0 rounded-full bg-[#4EB837] border border-[#141312]' />
								<span className='leading-snug'>
									{t({
										en: 'AVAILABLE FOR PROJECTS & FULL-TIME ROLES',
										id: 'TERBUKA UNTUK PROYEK & KERJA PENUH WAKTU',
									})}
								</span>
							</HandCutPaperTag>
						) : (
							<div className='ds-hero-light self-start inline-flex items-center gap-2.5 text-[11px] sm:text-xs font-mono font-bold tracking-wider text-[var(--ink-muted)] select-none'>
								<span className='size-2 shrink-0 rounded-full bg-[var(--accent-tertiary)] border border-[var(--border-color)]' />
								<span className='h-px w-4 bg-[var(--ink-primary)]/25' aria-hidden='true' />
								<span className='leading-snug'>
									{t({
										en: 'AVAILABLE FOR PROJECTS & FULL-TIME ROLES',
										id: 'TERBUKA UNTUK PROYEK & KERJA PENUH WAKTU',
									})}
								</span>
							</div>
						)}

						{/* Display Headline + Layout-Locked Editorial Word Highlight */}
						<h1 className='ds-hero-heavy ds-heading-editorial text-[32px] sm:text-[44px] lg:text-[48px] xl:text-[54px] leading-[1.08] text-[var(--ink-primary)]'>
							<span className='flex flex-wrap sm:flex-nowrap items-baseline gap-x-3 gap-y-1.5 mb-1'>
								<span className='whitespace-nowrap'>
									{t({ en: 'Creating', id: 'Merancang' })}
								</span>
								<span
									className='ds-hero-highlight relative select-none max-w-full'
									style={{ lineHeight: '1.12' }}
								>
									{isHandcraft && <HandCutHeroHighlightBacking fill='#E5AF32' />}
									{/* Inner clip box ONLY for the animating words so tilted paper backing & border never clip */}
									<span className='relative z-10 inline-grid place-items-center overflow-hidden'>
										{/* Invisible width-locking sizers: keeps highlight & H1 geometry 100% constant across all words */}
										{words.map((w) => (
											<span
												key={`sizer-${w}`}
												aria-hidden='true'
												className='col-start-1 row-start-1 invisible h-0 overflow-hidden whitespace-nowrap pointer-events-none'
											>
												{w}
											</span>
										))}
										{ticker.prevIdx !== null && (
											<span
												key={`out-${ticker.tick}`}
												aria-hidden='true'
												onAnimationEnd={() =>
													setTicker((s) =>
														s.tick === ticker.tick ? { ...s, prevIdx: null } : s
													)
												}
												className='col-start-1 row-start-1 pointer-events-none whitespace-nowrap ds-pill-out'
											>
												{words[ticker.prevIdx % words.length]}
											</span>
										)}
										<span
											key={`in-${ticker.tick}`}
											className={`col-start-1 row-start-1 whitespace-nowrap ${
												ticker.tick > 0 ? 'ds-pill-in' : ''
											}`}
										>
											{words[ticker.activeIdx % words.length]}
										</span>
									</span>
								</span>
							</span>
							<span className='block'>
								{t({
									en: 'With Film Craft & Code.',
									id: 'Lewat Teknik Film & Kode.',
								})}
							</span>
						</h1>

						{/* Concise Positioning Copy */}
						<p className='ds-hero-mid text-base sm:text-lg text-[var(--ink-secondary)] leading-relaxed max-w-xl font-medium'>
							{t({
								en: 'Cum Laude TV & Film graduate producing story-driven explainers, 9:16 reels, code-driven motion graphics, and interactive web builds.',
								id: 'Lulusan Cum Laude Televisi & Film yang memproduksi video explainer, reels 9:16, motion berbasis kode, serta website interaktif.',
							})}
						</p>

						{/* Clear CTA Hierarchy: 1 Primary Action + 1 Calm Secondary Action */}
						<div className='ds-hero-light flex flex-wrap items-center gap-3.5 pt-1 relative'>
							<button
								type='button'
								data-sfx='keycap'
								onClick={() => scrollTo('videos')}
								className='ds-btn-primary px-6 py-3 text-sm sm:text-base font-display font-black cursor-pointer'
							>
								{t({
									en: 'Watch 14 Video Works ↓',
									id: 'Tonton 14 Karya Video ↓',
								})}
							</button>

							<button
								type='button'
								data-sfx='paper'
								onClick={() => scrollTo('studio-desk')}
								className='ds-btn-secondary px-5 py-3 text-sm sm:text-base font-display font-bold cursor-pointer'
							>
								{t({
									en: 'Profile & Service Guide →',
									id: 'Profil & Panduan Jasa →',
								})}
							</button>
						</div>

						{/* Clean Architectural Spec Strip (crisp solid divider line) */}
						<div
							className={`ds-hero-light pt-5 mt-1 border-t-2 ${
								isDark ? 'border-[#F2E9D4]/20' : 'border-[#141312]/20'
							} grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-5 max-w-2xl select-none`}
						>
							{[
								{
									val: t({ en: '14 Videos', id: '14 Video' }),
									lbl: { en: '9:16 · 16:9 Formats', id: 'Format 9:16 · 16:9' },
								},
								{
									val: t({ en: '3.76 GPA', id: 'IPK 3,76' }),
									lbl: { en: 'Cum Laude Film & TV', id: 'Cum Laude TV & Film' },
								},
								{
									val: '610 TOEFL',
									lbl: { en: 'EN / ID Bilingual', id: 'Dwibahasa EN / ID' },
								},
								{
									val: 'Video & Web',
									lbl: { en: 'Motion & Custom Sites', id: 'Motion & Web Kustom' },
								},
							].map((ticket) => (
								<div key={ticket.val} className='min-w-0'>
									<p className='ds-hero-spec-val font-display font-black text-base sm:text-lg text-[var(--ink-primary)] ds-tabular leading-tight'>
										{ticket.val}
									</p>
									<p className='ds-hero-spec-lbl font-mono text-[11px] font-bold text-[var(--ink-muted)] mt-0.5'>
										{t(ticket.lbl)}
									</p>
								</div>
							))}
						</div>
					</div>

					{/* Right 5 Cols: Interactive Patch-Bay Stage & Cable Monitor */}
					<div className='lg:col-span-5 min-w-0 lg:self-stretch flex flex-col justify-between items-start lg:items-end'>
						{isHandcraft && (
							<MarginCallout
								label={t({ en: 'Pull any studio cord!', id: 'Tarik kabel studio!' })}
								direction='down-right'
								onDarkMat={isDark}
								className='mb-1.5 ml-1 sm:ml-2 lg:-mt-7 lg:mb-0 lg:self-start lg:ml-4 relative z-20'
							/>
						)}
						{/* Dedicated open interactive cable stage on mobile & tablet so all 4 cords & tags stay clear above PATCH_CORDS.PHYSICS */}
						<div
							data-hero-bay
							aria-hidden='true'
							className='w-full h-[232px] sm:h-[268px] lg:hidden pointer-events-none select-none'
						/>
						<div className='relative w-full max-w-sm lg:mt-auto lg:mb-14 xl:mb-10'>
							{isHandcraft && (
								<>
									<PeekingStarburst
										className='absolute -top-9 -left-9 w-20 h-20 z-0'
										fill='#EFE8D8'
									/>
									<StudioPushPin
										color='#C94A34'
										className='hidden sm:block absolute -top-3.5 left-1/2 -translate-x-1/2 w-9 h-8 z-20'
									/>
									<SpaghettiLoopRibbon className='hidden xl:block absolute -top-9 -right-6 w-24 h-14 z-20 rotate-6' />
									<HandInkedSparkles
										className='hidden sm:block absolute -bottom-7 -right-6 w-12 h-10 z-20'
										fill='#EFE8D8'
									/>
								</>
							)}
							<div
								data-hero-card
								className={`ds-hero-mid relative z-10 w-full overflow-hidden ${
									isHandcraft ? 'ds-handcraft-frame-mustard' : 'ds-editorial-surface'
								}`}
							>
								<div
									className={
										isHandcraft
											? 'ds-handcraft-inner-paper overflow-hidden'
											: ''
									}
								>
									<div className='flex items-center justify-between gap-2 px-3.5 py-2 bg-[var(--bg-card-subtle)] border-b border-[var(--border-subtle)]'>
										<div className='flex items-center gap-2 min-w-0 flex-1'>
											<span className='size-2 rounded-full bg-[var(--accent-primary)] shrink-0' />
											<span className='font-mono text-[10.5px] font-black text-[var(--ink-muted)] tracking-wider uppercase truncate'>
												STUDIO PATCH BAY
											</span>
										</div>
										<span className='font-mono text-[10px] font-bold text-[var(--ink-muted)]'>
											04 CORDS
										</span>
									</div>

									<div className='p-4 space-y-3'>
										<div className='flex items-center justify-between gap-2'>
											<span
												className={`${
													isHandcraft ? 'ds-hand-note text-[15px]' : 'font-mono text-[11px] uppercase'
												} font-bold text-[var(--ink-primary)]`}
											>
												{t({
													en: 'Pluck or drag the studio cords',
													id: 'Petik atau geser kabel studio',
												})}
											</span>
										</div>

										<div className='flex items-center justify-between gap-2 pt-2.5 border-t border-dashed border-[var(--border-subtle)]'>
											<span className='font-mono text-[11px] font-bold text-[var(--accent-secondary)] truncate min-w-0 flex-1'>
												{lastPlucked
													? `PLUCKED: ${lastPlucked}`
													: t({
															en: '4 cords ready',
															id: '4 kabel siap',
														})}
											</span>

											<button
												type='button'
												data-sfx='custom'
												data-sfx-toggle='true'
												data-sfx-level={sfxLevel}
												data-hover-sfx='switch'
												aria-pressed={soundEnabled}
												onClick={toggleSound}
												className={`shrink-0 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[var(--radius-control)] border border-[var(--border-color)] font-mono text-[10px] font-black cursor-pointer transition-colors ${
													sfxLevel === 'full'
														? 'bg-[var(--accent-highlight)] text-[#111111]'
														: sfxLevel === 'low'
															? 'bg-[var(--bg-card-subtle)] text-[var(--ink-primary)]'
															: 'bg-[var(--bg-card)] text-[var(--ink-muted)] hover:text-[var(--ink-primary)]'
												}`}
											>
												{sfxLevel === 'off' ? (
													<AudioMutedIcon className='size-3 shrink-0' />
												) : (
													<AudioIcon className='size-3 shrink-0' />
												)}
												<span>
													{sfxLevel === 'full'
														? 'SFX: ON'
														: sfxLevel === 'low'
															? 'SFX: LOW'
															: 'SFX: OFF'}
												</span>
											</button>
										</div>
									</div>
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>
		</section>
	);
};

export default Hero;
