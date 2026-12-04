import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';
import { useLanguage } from '../context/useLanguage';
import { useSound } from '../context/useSound';
import { SparkleStar } from '../components/SpaghettiArt';
import SpaghettiCablesCanvas from '../components/SpaghettiCablesCanvas';

const HERO_WORDS_EN = ['Motion', 'Explainers', '9:16 Reels', 'Websites'];
const HERO_WORDS_ID = ['Motion', 'Explainer', 'Reels 9:16', 'Website'];

const Hero = () => {
	const { lang, t } = useLanguage();
	const { sfxLevel, soundEnabled, toggleSound } = useSound();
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
			className='substrate-newsprint relative overflow-hidden border-b-[4px] border-[#050505] min-h-screen min-h-[100dvh] flex flex-col justify-center pt-[84px] sm:pt-[96px] lg:pt-[104px] pb-10 sm:pb-12 lg:pb-14'
		>
			{/* Live Verlet Physics Studio Patch Cords Canvas */}
			<SpaghettiCablesCanvas onPluck={setLastPlucked} />

			<div className='relative z-20 w-full max-w-7xl mx-auto px-5 md:px-10'>
				{/* Subtle Comic Sparkle Flair */}
				<SparkleStar
					className='pointer-events-none hidden md:block absolute -top-4 right-5 md:right-10 size-7 z-20'
					fill='#FFD426'
				/>
				<div className='grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-end'>
					{/* Left 7 Cols: Editorial Positioning & Metrics */}
					<div data-hero-copy className='lg:col-span-7 min-w-0 flex flex-col gap-5'>
						{/* Calm Editorial Status Tag */}
						<div className='ds-hero-light self-start w-fit max-w-full inline-flex items-center gap-2 rounded border border-[#050505]/30 bg-[#FCF0D3]/90 px-3 py-1 text-[11px] sm:text-xs font-mono font-extrabold text-[#050505] select-none'>
							<span className='size-2 shrink-0 rounded-full bg-[#5CE62E] border border-[#050505]' />
							<span className='leading-snug'>
								{t({
									en: 'AVAILABLE FOR PROJECTS & FULL-TIME ROLES',
									id: 'TERBUKA UNTUK PROYEK & KERJA PENUH WAKTU',
								})}
							</span>
						</div>

						{/* Display Headline + Layout-Locked Rotating Canary Pill */}
						<h1 className='ds-hero-heavy font-display font-black text-[30px] sm:text-[42px] lg:text-[44px] xl:text-[50px] leading-[1.1] text-[#050505]'>
							<span className='flex flex-wrap sm:flex-nowrap items-center gap-x-3 gap-y-1.5 mb-1'>
								<span className='whitespace-nowrap'>
									{t({ en: 'Creating', id: 'Merancang' })}
								</span>
								<span
									className='relative inline-grid place-items-center overflow-hidden select-none align-middle max-w-full px-3.5 sm:px-4 py-1 rounded border-[3px] border-[#050505] bg-[#FFD426] text-[#050505] shadow-[5px_5px_0_#050505]'
									style={{ lineHeight: '1.14' }}
								>
									{/* Invisible width-locking sizers: keeps pill & H1 geometry 100% constant across all words */}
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
							<span className='block'>
								{t({
									en: 'With Film Craft & Code.',
									id: 'Lewat Teknik Film & Kode.',
								})}
							</span>
						</h1>

						{/* Concise Positioning Copy */}
						<p className='ds-hero-mid text-base sm:text-lg text-[#2C313A] leading-relaxed max-w-xl font-medium'>
							{t({
								en: 'Cum Laude TV & Film graduate producing story-driven explainers, 9:16 reels, code-driven motion graphics, and interactive web builds.',
								id: 'Lulusan Cum Laude Televisi & Film yang memproduksi video explainer, reels 9:16, motion berbasis kode, serta website interaktif.',
							})}
						</p>

						{/* Clear CTA Hierarchy: 1 Primary Vermilion Action + 1 Calm Secondary Action */}
						<div className='ds-hero-light flex flex-wrap items-center gap-3.5 pt-1'>
							<button
								type='button'
								data-sfx='keycap'
								onClick={() => scrollTo('videos')}
								className='rounded border-[2.5px] border-[#050505] bg-[#FD6141] hover:bg-[#FFD426] text-[#050505] px-6 py-3 text-sm sm:text-base font-display font-black shadow-[4px_4px_0_#050505] hover:-translate-y-0.5 active:translate-x-[2px] active:translate-y-[2px] active:shadow-none transition-all cursor-pointer'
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
								className='rounded border-2 border-[#050505]/80 bg-[#FCF0D3]/90 hover:bg-[#FFFFFF] text-[#050505] px-5 py-3 text-sm sm:text-base font-display font-bold shadow-[2px_2px_0_#050505] hover:-translate-y-0.5 active:translate-x-[1px] active:translate-y-[1px] active:shadow-none transition-all cursor-pointer'
							>
								{t({
									en: 'Profile & Service Guide →',
									id: 'Profil & Panduan Jasa →',
								})}
							</button>
						</div>

						{/* Clean De-boxed Archival Spec Strip */}
						<div className='ds-hero-light pt-5 mt-1 border-t-2 border-dashed border-[#050505]/20 grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-5 max-w-2xl select-none'>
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
									<p className='font-display font-black text-base sm:text-lg text-[#050505] leading-tight'>
										{ticket.val}
									</p>
									<p className='font-mono text-[11px] font-bold text-[#3B404C] mt-0.5'>
										{t(ticket.lbl)}
									</p>
								</div>
							))}
						</div>
					</div>

					{/* Right 5 Cols: Interactive Patch-Bay Stage & Cable Monitor */}
					<div className='lg:col-span-5 min-w-0 flex flex-col items-start lg:items-end justify-end'>
						{/* Dedicated open interactive cable stage on mobile & tablet so all 4 cords & tags stay clear above PATCH_CORDS.PHYSICS */}
						<div
							data-hero-bay
							aria-hidden='true'
							className='w-full h-[232px] sm:h-[268px] lg:hidden pointer-events-none select-none'
						/>
						<div
							data-hero-card
							className='ds-hero-mid w-full max-w-sm lg:mb-14 xl:mb-10 ds-os-window rounded-md overflow-hidden bg-[#FCF0D3]'
						>
							<div className='flex items-center justify-between gap-2 px-3 py-1.5 bg-[#FFD426] border-b-[3px] border-[#050505]'>
								<div className='flex items-center gap-2 min-w-0 flex-1'>
									<span className='size-3 rounded-full bg-[#FD6141] border-2 border-[#050505] shrink-0' />
									<span className='font-mono text-[11px] font-black text-[#050505] uppercase truncate'>
										STUDIO PATCH BAY
									</span>
									<div className='flex-1 h-2.5 ds-titlebar-grips' aria-hidden='true' />
								</div>
							</div>

							<div className='p-4 bg-[#FCF0D3] space-y-3'>
								<div className='flex items-center justify-between gap-2'>
									<span className='font-mono text-[11px] font-extrabold text-[#050505] uppercase'>
										{t({
											en: 'Pluck or drag the studio cords',
											id: 'Petik atau geser kabel studio',
										})}
									</span>
								</div>

								<div className='flex items-center justify-between gap-2 pt-2 border-t border-dashed border-[#050505]/25'>
									<span className='font-mono text-[11px] font-bold text-[#204275] truncate min-w-0 flex-1'>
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
										className={`shrink-0 px-2.5 py-1 rounded border-2 border-[#050505] font-mono text-[10px] font-black shadow-[2px_2px_0_#050505] hover:-translate-y-0.5 active:translate-y-[1px] active:shadow-none transition-all cursor-pointer ${
											sfxLevel === 'full'
												? 'bg-[#FFD426] hover:bg-[#5CE62E] text-[#050505]'
												: sfxLevel === 'low'
													? 'bg-[#FCF0D3] hover:bg-[#FFD426] text-[#050505]'
													: 'bg-white text-[#5B606B] hover:bg-[#FCF0D3] hover:text-[#050505]'
										}`}
									>
										{sfxLevel === 'full'
											? '♪ SFX: ON'
											: sfxLevel === 'low'
												? '♪ SFX: LOW'
												: '♪ SFX: OFF'}
									</button>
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
