import { Suspense, lazy, useCallback, useEffect, useMemo, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import TitleHeader from '../components/TitleHeader';
import { AspectFrameIcon, LanguageFlagIcon, PlayIcon } from '../components/Icons';
import { useLanguage } from '../context/useLanguage';
import { useSound } from '../context/useSound';
import { useDesignVariant } from '../context/DesignVariantContext';
import {
	FilmstripStrip,
	HandDrawnCameraRig,
	MarginCallout,
	PeekingStarburst,
} from '../components/HandcraftArt';
import { SpaghettiBackdropArt } from '../components/SpaghettiBackdropArt';
import {
	VIDEO_WORKS,
	type LocalizedText,
	type VideoCategory,
	type VideoLanguage,
	type VideoRatio,
	type VideoWork,
} from '../data/portfolioData';

const VideoModal = lazy(() => import('../components/VideoModal'));

type LangFilter = 'ALL' | VideoLanguage;
type CategoryFilter = 'ALL' | VideoCategory;

interface VideoPortfolioSectionProps {
	onSelectStyleForContact: (styleSummary: LocalizedText) => void;
}

const CATEGORY_CHROME: Record<VideoCategory, { dot: string }> = {
	editorial: { dot: 'bg-[#FD6141]' },
	'3d-shader': { dot: 'bg-[#3886C0]' },
	'systems-data': { dot: 'bg-[#FFD426]' },
	remotion: { dot: 'bg-[#5CE62E]' },
};

const VideoPortfolioSection = ({
	onSelectStyleForContact,
}: VideoPortfolioSectionProps) => {
	const { t } = useLanguage();
	const { soundEnabled, playPreset } = useSound();
	const { isDark, isHandcraft } = useDesignVariant();
	const [activeFormat, setActiveFormat] = useState<VideoRatio>('9:16');
	const [langFilter, setLangFilter] = useState<LangFilter>('ALL');
	const [categoryFilter, setCategoryFilter] = useState<CategoryFilter>('ALL');
	const [activeVideoId, setActiveVideoId] = useState<string | null>(null);

	const formatVideos = useMemo(() => {
		return VIDEO_WORKS.filter((item) => item.aspectRatio === activeFormat).sort((a, b) => {
			if (a.language !== b.language) return a.language === 'EN' ? -1 : 1;
			return Number(a.badgeNumber) - Number(b.badgeNumber);
		});
	}, [activeFormat]);

	const enCount = useMemo(
		() => formatVideos.filter((v) => v.language === 'EN').length,
		[formatVideos]
	);
	const idCount = useMemo(
		() => formatVideos.filter((v) => v.language === 'ID').length,
		[formatVideos]
	);

	const filteredVideos = useMemo(() => {
		return formatVideos.filter((item) => {
			if (langFilter !== 'ALL' && item.language !== langFilter) return false;
			if (categoryFilter !== 'ALL' && item.category !== categoryFilter) return false;
			return true;
		});
	}, [formatVideos, langFilter, categoryFilter]);

	useEffect(() => {
		gsap.registerPlugin(ScrollTrigger);
		ScrollTrigger.refresh();
	}, [filteredVideos.length]);

	const activeIndex = useMemo(
		() => filteredVideos.findIndex((v) => v.id === activeVideoId),
		[filteredVideos, activeVideoId]
	);

	const activeVideo = activeIndex >= 0 ? filteredVideos[activeIndex] : null;

	const handlePrev = useCallback(() => {
		if (activeIndex > 0) setActiveVideoId(filteredVideos[activeIndex - 1].id);
	}, [activeIndex, filteredVideos]);

	const handleNext = useCallback(() => {
		if (activeIndex >= 0 && activeIndex < filteredVideos.length - 1) {
			setActiveVideoId(filteredVideos[activeIndex + 1].id);
		}
	}, [activeIndex, filteredVideos]);

	const categories = useMemo(() => {
		const allCategories: { value: CategoryFilter; label: { en: string; id: string } }[] = [
			{ value: 'ALL', label: { en: 'All Styles', id: 'Semua Gaya' } },
			{ value: 'editorial', label: { en: 'Editorial & Collage', id: 'Editorial & Kolase' } },
			{ value: '3d-shader', label: { en: '3D & Shaders', id: '3D & Shader' } },
			{ value: 'systems-data', label: { en: 'Data & Typography', id: 'Data & Tipografi' } },
			{ value: 'remotion', label: { en: 'React Video (Remotion)', id: 'Video React (Remotion)' } },
		];
		return allCategories.filter(
			(cat) =>
				cat.value === 'ALL' || formatVideos.some((item) => item.category === cat.value)
		);
	}, [formatVideos]);

	const handleSwitchFormat = (nextFormat: VideoRatio) => {
		setActiveFormat(nextFormat);
		if (
			categoryFilter !== 'ALL' &&
			!VIDEO_WORKS.some(
				(item) => item.aspectRatio === nextFormat && item.category === categoryFilter
			)
		) {
			setCategoryFilter('ALL');
		}
	};

	const resetFilters = () => {
		setLangFilter('ALL');
		setCategoryFilter('ALL');
	};

	return (
		<section
			id='videos'
			className='ds-screening-section relative overflow-x-clip py-16 sm:py-24 scroll-mt-20'
		>
			<SpaghettiBackdropArt section='videos' />
			{isHandcraft && (
				<div className='absolute top-0 left-0 right-0 z-10'>
					<FilmstripStrip className='w-full h-4 sm:h-5' />
				</div>
			)}

			<div className='max-w-7xl mx-auto px-5 md:px-10 relative z-10'>
				<TitleHeader
					figCode='FIG.01'
					sub={t({
						en: '14 SELECTED WORKS',
						id: '14 KARYA TERPILIH',
					})}
					title={t({
						en: 'Selected Video & Motion Explainer Works',
						id: 'Karya Video & Motion Explainer Terpilih',
					})}
					badgeColor='yellow'
					onDarkMat={isDark}
					rightSlot={
						isHandcraft ? (
							<HandDrawnCameraRig className='hidden lg:block w-24 h-20 -rotate-3 shrink-0' />
						) : undefined
					}
					description={t({
						en: 'Click any video to watch with production notes.',
						id: 'Klik video mana saja untuk menonton lengkap dengan catatan produksi.',
					})}
				/>

				{/* Purposeful Format Switcher Callout + Format Toggle */}
				{isHandcraft && (
					<MarginCallout
						onDarkMat={isDark}
						direction='down-right'
						label={t({
							en: 'Switch Reels (9:16) & Explainers (16:9)',
							id: 'Pilih format Reels (9:16) & Explainer (16:9)',
						})}
						className='mt-8 ml-2'
					/>
				)}

				{/* Dedicated Top-Level Format Toggle (Vertical 9:16 vs Horizontal 16:9) */}
				<div
					role='tablist'
					aria-label={t({ en: 'Video format', id: 'Format video' })}
					className={`${isHandcraft ? 'mt-1.5' : 'mt-10'} mb-5 grid grid-cols-1 sm:grid-cols-2 gap-3`}
				>
					{(
						[
							{
								format: '9:16' as const,
								title: {
									en: '9:16 Vertical · Reels & Shorts',
									id: '9:16 Vertikal · Reels & Shorts',
								},
								count: 8,
							},
							{
								format: '16:9' as const,
								title: {
									en: '16:9 Horizontal · YouTube & Explainers',
									id: '16:9 Horizontal · YouTube & Explainer',
								},
								count: 6,
							},
						] as const
					).map((tab) => {
						const isActive = activeFormat === tab.format;
						return (
							<button
								key={tab.format}
								type='button'
								role='tab'
								aria-selected={isActive}
								data-sfx='switch'
								onClick={() => handleSwitchFormat(tab.format)}
								className={`flex items-center justify-between gap-3 px-4 py-3.5 rounded-[var(--radius-control)] border-[var(--border-width)] border-[var(--border-color)] font-display font-extrabold text-sm sm:text-base transition-all cursor-pointer ${
									isActive
										? 'bg-[var(--accent-highlight)] text-[#111111] shadow-[var(--shadow-interactive)]'
										: 'bg-[var(--bg-screening-card)] text-[var(--ink-screening-card)] hover:border-[var(--accent-highlight)]'
								}`}
							>
								<span className='inline-flex items-center gap-2.5 min-w-0'>
									<AspectFrameIcon orientation={tab.format} className='size-4 shrink-0' />
									<span className='truncate'>{t(tab.title)}</span>
								</span>
								<span
									className={`px-2 py-0.5 rounded-[3px] font-mono text-xs font-black ds-tabular shrink-0 ${
										isActive
											? 'bg-[#111111] text-[var(--accent-highlight)]'
											: 'bg-black/10 text-[var(--ink-screening-card)]'
									}`}
								>
									{tab.count}
								</span>
							</button>
						);
					})}
				</div>

				{/* Tactile Filter Console (Language & Style) */}
				<div className='relative mb-10'>
					{isHandcraft && (
						<PeekingStarburst
							className='hidden sm:block absolute -top-9 -right-7 w-20 h-20 z-0'
							fill='#F2C044'
						/>
					)}
					<div className='relative z-10 rounded-[var(--radius-card)] border border-[var(--border-screening-card)] bg-[var(--bg-screening-card)] text-[var(--ink-screening-card)] p-4 sm:p-5 shadow-[var(--shadow-card)] space-y-3.5'>
					<div className='flex flex-wrap items-center justify-between gap-4'>
						{/* Language Group */}
						<div className='flex flex-wrap items-center gap-1.5'>
							<span className='font-mono text-[11px] font-black uppercase tracking-wider text-[var(--ink-screening-card-muted)] mr-1'>
								{t({ en: 'Lang:', id: 'Bahasa:' })}
							</span>
							{(
								[
									{ val: 'ALL', label: { en: 'All', id: 'Semua' } },
									{ val: 'EN', label: { en: `English (${enCount})`, id: `English (${enCount})` } },
									{ val: 'ID', label: { en: `Indonesia (${idCount})`, id: `Indonesia (${idCount})` } },
								] as const
							).map((btn) => (
								<button
									key={btn.val}
									type='button'
									data-sfx='paper'
									aria-pressed={langFilter === btn.val}
									onClick={() => setLangFilter(btn.val)}
									className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[var(--radius-control)] text-xs font-mono font-bold border transition-colors cursor-pointer ${
										langFilter === btn.val
											? 'bg-[var(--accent-primary)] text-white border-[var(--accent-primary)]'
											: 'bg-[var(--bg-screening-card-alt)] text-[var(--ink-screening-card)] border-[var(--border-screening-card)] hover:border-[var(--accent-highlight)]'
									}`}
								>
									{btn.val !== 'ALL' && (
										<LanguageFlagIcon
											lang={btn.val}
											className='w-3.5 h-2.5 shrink-0'
										/>
									)}
									{t(btn.label)}
								</button>
							))}
						</div>

						<span className='font-mono text-xs font-black ds-tabular text-[var(--ink-screening-card)] select-none'>
							{filteredVideos.length} / {formatVideos.length}{' '}
							{t({ en: 'VIDEOS', id: 'VIDEO' })}
						</span>
					</div>

					{/* Category Filter Row */}
					<div className='pt-3 border-t border-dashed border-[var(--border-screening-card)] flex flex-wrap items-center gap-1.5'>
						<span className='font-mono text-[11px] font-black uppercase tracking-wider text-[var(--ink-screening-card-muted)] mr-1'>
							{t({ en: 'Style:', id: 'Gaya:' })}
						</span>
						{categories.map((cat) => (
							<button
								key={cat.value}
								type='button'
								data-sfx='paper'
								aria-pressed={categoryFilter === cat.value}
								onClick={() => setCategoryFilter(cat.value)}
								className={`px-2.5 py-1 rounded-[var(--radius-control)] text-xs font-bold border transition-colors cursor-pointer ${
									categoryFilter === cat.value
										? 'bg-[var(--accent-primary)] text-white border-[var(--accent-primary)]'
										: 'bg-[var(--bg-screening-card-alt)] text-[var(--ink-screening-card)] border-[var(--border-screening-card)] hover:border-[var(--accent-highlight)]'
								}`}
							>
								{t(cat.label)}
							</button>
						))}
					</div>
				</div>
				</div>

				{/* Empty Filter Fallback */}
				{filteredVideos.length === 0 ? (
					<div className='rounded-[var(--radius-card)] border border-[var(--border-screening-card)] bg-[var(--bg-screening-card)] text-[var(--ink-screening-card)] p-12 text-center shadow-[var(--shadow-card)] space-y-4'>
						<p className='font-display font-black text-lg'>
							{t({
								en: 'No works match that exact filter combination.',
								id: 'Tidak ada karya yang cocok dengan kombinasi filter ini.',
							})}
						</p>
						<button
							type='button'
							data-sfx='paper'
							onClick={resetFilters}
							className='ds-btn-primary px-6 py-2.5 text-sm font-display font-black cursor-pointer'
						>
							{t({ en: 'Reset Filters', id: 'Reset Filter' })}
						</button>
					</div>
				) : (
					<div
						className={
							activeFormat === '9:16'
								? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6'
								: 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'
						}
					>
						{filteredVideos.map((video: VideoWork, idx: number) => {
							const isVertical = video.aspectRatio === '9:16';
							const headerTheme = CATEGORY_CHROME[video.category];
							const hasThickBezel = isHandcraft;
							const handcraftFrameCls =
								idx % 2 === 0
									? 'ds-handcraft-frame-mustard'
									: 'ds-handcraft-frame-cobalt';

							return (
								<article
									key={video.id}
									data-sfx='cassette'
									onClick={() => setActiveVideoId(video.id)}
									role='button'
									tabIndex={0}
									onKeyDown={(e) => {
										if (e.key === 'Enter' || e.key === ' ') {
											e.preventDefault();
											if (soundEnabled) playPreset('cassette');
											setActiveVideoId(video.id);
										}
									}}
									className={`hover:-translate-y-1 flex flex-col cursor-pointer group transition-transform ${
										hasThickBezel
											? handcraftFrameCls
											: 'rounded-[var(--radius-card)] border-[var(--border-width)] border-[var(--border-screening-card)] bg-[var(--bg-screening-card)] text-[var(--ink-screening-card)] shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-card-hover)] overflow-hidden'
									}`}
								>
									<div
										className={
											hasThickBezel
												? 'ds-handcraft-inner-paper flex-1 flex flex-col overflow-hidden'
												: 'flex-1 flex flex-col'
										}
									>
									{/* Clean Editorial Card Header (no AI accent left stripe) */}
									<div className='flex items-center justify-between gap-2 px-3.5 py-2 bg-[var(--bg-screening-card-alt)] border-b border-[var(--border-screening-card)]'>
										<div className='flex items-center gap-2 min-w-0'>
											<span
												className={`size-2 rounded-full shrink-0 ${headerTheme.dot}`}
												aria-hidden='true'
											/>
											<span className='font-mono text-[11px] font-bold truncate'>
												{video.badgeNumber} · {video.style}
											</span>
										</div>
										<span className='px-1.5 py-0.5 rounded-[3px] bg-[var(--ink-screening-card)] text-[var(--bg-screening-card)] font-mono text-[10px] font-black ds-tabular leading-none shrink-0 select-none'>
											{video.durationLabel}
										</span>
									</div>

									{/* True Aspect-Ratio Thumbnail Viewport (Portrait 9:14 for Reels, Widescreen 16:9 for Explainers) */}
									<div
										className={`relative w-full overflow-hidden border-b border-[var(--border-screening-card)] bg-[#0B0E14] ${
											isVertical ? 'aspect-[9/14]' : 'aspect-video'
										}`}
									>
										<img
											src={video.thumbnailPath}
											alt={`${video.style}: ${t(video.title)}`}
											loading='lazy'
											decoding='async'
											className='w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]'
										/>

										{/* Subtle bottom vignette for play badge clarity */}
										<div
											className='absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent pointer-events-none'
											aria-hidden='true'
										/>

										{/* Clean Center Play Trigger */}
										<div className='absolute inset-0 z-10 flex items-center justify-center pointer-events-none'>
											<span className='size-12 rounded-full bg-[var(--bg-card)]/95 border border-[var(--border-color)] text-[#111111] flex items-center justify-center shadow-[0_6px_18px_rgba(0,0,0,0.35)] group-hover:scale-110 group-hover:bg-[var(--accent-highlight)] transition-all duration-150'>
												<PlayIcon className='size-5 ml-0.5' />
											</span>
										</div>
									</div>

									{/* Card Details Body */}
									<div className='p-4 sm:p-5 flex-1 flex flex-col justify-between gap-4'>
										<div className='space-y-2'>
											<div className='flex items-center justify-between gap-2 font-mono text-[11px] font-bold text-[var(--ink-screening-card-muted)] select-none'>
												<div className='inline-flex items-center gap-2'>
													<span className='inline-flex items-center gap-1'>
														<LanguageFlagIcon
															lang={video.language}
															className='w-3.5 h-2.5 shrink-0'
														/>
														<span>{video.language}</span>
													</span>
													<span className='opacity-35' aria-hidden='true'>·</span>
													<span className='inline-flex items-center gap-1'>
														<AspectFrameIcon
															orientation={video.aspectRatio}
															className='size-3 shrink-0'
														/>
														<span>{video.aspectRatio}</span>
													</span>
												</div>
												{video.subtitlePath && (
													<span className='px-1.5 py-0.5 rounded-[3px] bg-black/10 dark:bg-white/10 font-mono text-[10px] font-black leading-none'>
														CC
													</span>
												)}
											</div>

											<h3 className='font-display font-extrabold text-base sm:text-lg leading-snug line-clamp-2 group-hover:text-[var(--accent-primary)] transition-colors'>
												{t(video.title)}
											</h3>

											<p className='text-[13px] text-[var(--ink-screening-card-muted)] leading-relaxed line-clamp-2'>
												{t(video.caseStudy.hook)}
											</p>
										</div>

										<div className='pt-3 border-t border-dashed border-[var(--border-screening-card)] flex items-center justify-between gap-2'>
											<span className='font-mono text-[10.5px] font-bold text-[var(--ink-screening-card-muted)] truncate'>
												{video.renderTech}
											</span>
											<span className='shrink-0 px-2.5 py-1 rounded-[var(--radius-control)] border border-[var(--border-screening-card)] bg-[var(--bg-screening-card-alt)] group-hover:bg-[var(--accent-highlight)] group-hover:text-[#111111] font-mono font-black text-[10.5px] transition-colors'>
												{t({ en: 'WATCH →', id: 'TONTON →' })}
											</span>
										</div>
									</div>
									</div>
								</article>
							);
						})}
					</div>
				)}
			</div>

			{/* Retro OS Screening Room Modal */}
			{activeVideo && (
				<Suspense fallback={null}>
					<VideoModal
						video={activeVideo}
						onClose={() => setActiveVideoId(null)}
						onPrev={handlePrev}
						onNext={handleNext}
						hasPrev={activeIndex > 0}
						hasNext={activeIndex >= 0 && activeIndex < filteredVideos.length - 1}
						onRequestSimilarStyle={(styleLabel) => {
							setActiveVideoId(null);
							// Wait two animation frames so VideoModal unmounts and releases scroll lock cleanly before smooth-scrolling
							window.requestAnimationFrame(() => {
								window.requestAnimationFrame(() => {
									onSelectStyleForContact(styleLabel);
								});
							});
						}}
					/>
				</Suspense>
			)}
		</section>
	);
};

export default VideoPortfolioSection;
