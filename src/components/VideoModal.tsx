import { useEffect, useState } from 'react';
import { useLanguage } from '../context/useLanguage';
import { useSound } from '../context/useSound';
import { resolveVideoPlayback, type LocalizedText, type VideoWork } from '../data/portfolioData';
import { useScrollLock } from '../utils/scrollLock';
import { copyTextToClipboard, getVideoShareUrl } from '../utils/videoLinks';
import {
	ArrowUpRightIcon,
	AspectFrameIcon,
	AudioIcon,
	ChevronLeftIcon,
	ChevronRightIcon,
	CloseIcon,
	CodeIcon,
	FilmIcon,
	LanguageFlagIcon,
	LayersIcon,
} from './Icons';

interface VideoModalProps {
	video: VideoWork | null;
	onClose: () => void;
	onPrev: () => void;
	onNext: () => void;
	hasPrev: boolean;
	hasNext: boolean;
	onRequestSimilarStyle: (styleSummary: LocalizedText) => void;
}

const VideoModal = ({
	video,
	onClose,
	onPrev,
	onNext,
	hasPrev,
	hasNext,
	onRequestSimilarStyle,
}: VideoModalProps) => {
	const { t } = useLanguage();
	const { setBgmDuckForVideo } = useSound();
	const [loadError, setLoadError] = useState(false);
	const [retryCount, setRetryCount] = useState(0);
	const [viewMode, setViewMode] = useState<'video' | number>('video');
	const [linkCopied, setLinkCopied] = useState(false);

	useEffect(() => {
		setBgmDuckForVideo(Boolean(video));
		return () => setBgmDuckForVideo(false);
	}, [video, setBgmDuckForVideo]);

	useEffect(() => {
		setLoadError(false);
		setRetryCount(0);
		setViewMode('video');
		setLinkCopied(false);
	}, [video?.id]);

	const handleCopyVideoLink = async () => {
		if (!video) return;
		const ok = await copyTextToClipboard(getVideoShareUrl(video.id));
		if (ok) {
			setLinkCopied(true);
			window.setTimeout(() => setLinkCopied(false), 1800);
		}
	};

	useScrollLock(Boolean(video));

	useEffect(() => {
		if (!video) return;

		const handleKeyDown = (e: KeyboardEvent) => {
			if (e.key === 'Escape') onClose();
			if (e.key === 'ArrowLeft' && hasPrev) onPrev();
			if (e.key === 'ArrowRight' && hasNext) onNext();
		};

		window.addEventListener('keydown', handleKeyDown);
		return () => {
			window.removeEventListener('keydown', handleKeyDown);
		};
	}, [video, onClose, onPrev, onNext, hasPrev, hasNext]);

	if (!video) return null;

	const isVertical = video.aspectRatio === '9:16';
	const playback = resolveVideoPlayback(video);
	const breakdownImages = video.breakdownImages ?? [];
	const activeBreakdown =
		typeof viewMode === 'number' ? (breakdownImages[viewMode] ?? null) : null;

	return (
		<div
			className='ds-modal-backdrop-in fixed inset-0 z-[150] flex items-center justify-center p-2.5 sm:p-6 bg-[#050505]/86 overflow-hidden overscroll-none'
			role='dialog'
			aria-modal='true'
			aria-labelledby='video-modal-title'
			onClick={onClose}
		>
			<div
				className='ds-modal-panel-in relative w-full max-w-6xl ds-os-window rounded-sm overflow-hidden max-h-[92dvh] flex flex-col my-auto'
				onClick={(e) => e.stopPropagation()}
			>
				{/* Style D Retro OS Screening Title Bar */}
				<div className='shrink-0 z-20 flex flex-wrap items-center justify-between gap-2 sm:gap-3 px-3 sm:px-5 py-2.5 bg-[#3886C0] border-b-[3.5px] border-[#050505]'>
					<div className='flex flex-wrap items-center gap-2 min-w-0 flex-1'>
						<span className='size-5 border-2 border-[#050505] bg-[#FCF0D3] flex items-center justify-center font-mono text-[10px] font-black text-[#050505] shrink-0'>
							▶
						</span>
						<span className='px-2 py-0.5 rounded-none bg-[#FFD426] border border-[#050505] font-mono text-xs font-black text-[#050505] select-none'>
							FIG.{video.badgeNumber.replace(/^#/, '')} · {video.style}
						</span>
						<div className='hidden md:block flex-1 h-4 ds-titlebar-grips mx-1' aria-hidden='true' />
						<span className='px-2 py-0.5 rounded-sm bg-[#121212] text-[#FCF0D3] font-mono text-[11px] font-bold'>
							{video.durationLabel} · {video.resolution}
						</span>
					</div>

					<div className='flex items-center gap-1.5 shrink-0'>
						<button
							type='button'
							data-sfx='paper'
							onClick={() => void handleCopyVideoLink()}
							aria-label={t({ en: 'Copy direct link to this video', id: 'Salin link langsung video ini' })}
							title={getVideoShareUrl(video.id)}
							className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-sm border-2 border-[#050505] font-mono text-[11px] font-black transition-colors cursor-pointer shadow-[2px_2px_0_#050505] ${
								linkCopied
									? 'bg-[#5CE62E] text-[#050505]'
									: 'bg-[#FCF0D3] hover:bg-[#FFD426] text-[#050505]'
							}`}
						>
							<svg
								aria-hidden='true'
								viewBox='0 0 16 16'
								fill='none'
								stroke='currentColor'
								strokeWidth='1.8'
								strokeLinecap='round'
								strokeLinejoin='round'
								className='size-3.5 shrink-0'
							>
								{linkCopied ? (
									<path d='M3 8.5l3 3 7-7' />
								) : (
									<>
										<path d='M6.5 9.5a3 3 0 0 0 4.24 0l2-2a3 3 0 0 0-4.24-4.24l-1 1' />
										<path d='M9.5 6.5a3 3 0 0 0-4.24 0l-2 2a3 3 0 0 0 4.24 4.24l1-1' />
									</>
								)}
							</svg>
							<span className='hidden sm:inline'>
								{linkCopied
									? t({ en: 'Copied!', id: 'Disalin!' })
									: t({ en: 'Copy Link', id: 'Salin Link' })}
							</span>
						</button>
						<button
							type='button'
							data-sfx='shutter'
							disabled={!hasPrev}
							onClick={onPrev}
							aria-label={t({ en: 'Previous video', id: 'Video sebelumnya' })}
							className='p-1.5 rounded-sm border-2 border-[#050505] bg-[#FCF0D3] hover:bg-[#FFD426] disabled:opacity-40 disabled:hover:bg-[#FCF0D3] transition-colors cursor-pointer disabled:cursor-not-allowed shadow-[2px_2px_0_#050505]'
						>
							<ChevronLeftIcon className='size-4 text-[#050505]' />
						</button>
						<button
							type='button'
							data-sfx='shutter'
							disabled={!hasNext}
							onClick={onNext}
							aria-label={t({ en: 'Next video', id: 'Video berikutnya' })}
							className='p-1.5 rounded-sm border-2 border-[#050505] bg-[#FCF0D3] hover:bg-[#FFD426] disabled:opacity-40 disabled:hover:bg-[#FCF0D3] transition-colors cursor-pointer disabled:cursor-not-allowed shadow-[2px_2px_0_#050505]'
						>
							<ChevronRightIcon className='size-4 text-[#050505]' />
						</button>
						<button
							type='button'
							data-sfx='close'
							onClick={onClose}
							aria-label={t({ en: 'Close modal', id: 'Tutup pemutar video' })}
							className='p-1.5 rounded-sm border-2 border-[#050505] bg-[#FD6141] text-[#050505] hover:bg-[#ff785c] transition-colors cursor-pointer ml-1 shadow-[2px_2px_0_#050505]'
						>
							<CloseIcon className='size-4' />
						</button>
					</div>
				</div>

				{/* Screening Booth + Production Spec Sheet Body */}
				<div className='flex flex-col lg:grid lg:grid-cols-12 min-h-0 flex-1 max-lg:overflow-y-auto max-lg:overscroll-contain'>
					{/* Darkroom Screening Monitor */}
					<div className='relative max-lg:shrink-0 lg:col-span-7 substrate-carbon p-4 sm:p-6 flex flex-col items-center justify-center gap-3 min-h-[280px] sm:min-h-[360px] lg:min-h-0 border-b-[3.5px] lg:border-b-0 lg:border-r-[3.5px] border-[#050505]'>
						<div aria-hidden='true' className='absolute inset-0 ds-film-grain' />

						{breakdownImages.length > 0 && (
							<div
								role='tablist'
								aria-label={t({
									en: 'Switch between video playback and behind-the-scenes views',
									id: 'Pilih antara pemutar video dan tampilan balik layar',
								})}
								className='relative z-10 flex flex-wrap items-center justify-center gap-1.5 w-full'
							>
								<button
									type='button'
									role='tab'
									data-sfx='switch'
									aria-selected={viewMode === 'video'}
									onClick={() => setViewMode('video')}
									className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-sm border-2 border-[#050505] font-mono text-[10.5px] sm:text-[11px] font-black cursor-pointer transition-all shadow-[2px_2px_0_#050505] hover:-translate-y-0.5 active:translate-y-[1px] active:shadow-none ${
										viewMode === 'video'
											? 'bg-[#FFD426] text-[#050505]'
											: 'bg-[#FCF0D3] text-[#050505] hover:bg-[#FFFFFF]'
									}`}
								>
									<span aria-hidden='true'>▶</span>
									<span>{t({ en: 'Video', id: 'Video' })}</span>
								</button>

								{breakdownImages.map((shot, idx) => {
									const active = viewMode === idx;
									return (
										<button
											key={shot.src}
											type='button'
											role='tab'
											data-sfx='paper'
											aria-selected={active}
											onClick={() => setViewMode(idx)}
											className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-sm border-2 border-[#050505] font-mono text-[10.5px] sm:text-[11px] font-black cursor-pointer transition-all shadow-[2px_2px_0_#050505] hover:-translate-y-0.5 active:translate-y-[1px] active:shadow-none ${
												active
													? 'bg-[#3886C0] text-[#FFFFFF]'
													: 'bg-[#FCF0D3] text-[#050505] hover:bg-[#FFFFFF]'
											}`}
										>
											<span aria-hidden='true'>▤</span>
											<span>{t(shot.label)}</span>
										</button>
									);
								})}
							</div>
						)}

						{activeBreakdown ? (
							<figure className='relative z-10 w-full flex flex-col items-center gap-2'>
								<div className='w-full overflow-hidden rounded-md border border-white/20 bg-[#0B0E14] shadow-[0_18px_48px_rgba(0,0,0,0.65)] flex items-center justify-center p-1.5'>
									<img
										src={activeBreakdown.src}
										alt={`${t(video.title)} · ${t(activeBreakdown.label)}`}
										className='w-full max-h-[min(56dvh,calc(92dvh-235px))] object-contain rounded-[2px]'
									/>
								</div>
								<figcaption className='w-full px-2.5 py-1.5 rounded-sm bg-[#121212]/90 border border-white/15 font-mono text-[10px] sm:text-[10.5px] text-[#FCF0D3]/90 leading-snug text-center'>
									{t(activeBreakdown.caption)}
								</figcaption>
							</figure>
						) : (
							<div
								className={`relative z-10 w-full shrink-0 overflow-hidden rounded-md border border-white/15 bg-[#0B0E14] shadow-[0_18px_48px_rgba(0,0,0,0.65)] ${
									isVertical
										? breakdownImages.length > 0
											? 'max-w-[min(255px,62vw)] sm:max-w-[285px] lg:max-w-[min(315px,calc((92dvh-215px)*9/16))] aspect-[9/16]'
											: 'max-w-[min(275px,64vw)] sm:max-w-[300px] lg:max-w-[min(330px,calc((92dvh-165px)*9/16))] aspect-[9/16]'
										: breakdownImages.length > 0
											? 'aspect-video lg:max-w-[min(100%,calc((92dvh-215px)*16/9))]'
											: 'aspect-video lg:max-w-[min(100%,calc((92dvh-165px)*16/9))]'
								}`}
							>
								{playback.kind === 'youtube' ? (
									<iframe
										key={video.id}
										src={playback.embedUrl}
										title={t(video.title)}
										allow='accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture'
										allowFullScreen
										className='absolute inset-0 w-full h-full border-0 bg-black'
									/>
								) : !loadError ? (
									<video
										key={`${video.id}-${retryCount}`}
										src={playback.src}
										poster={video.thumbnailPath}
										controls
										playsInline
										preload='metadata'
										onError={() => {
											console.warn('[VideoModal] Unable to stream video:', playback.src);
											setLoadError(true);
										}}
										className='absolute inset-0 w-full h-full object-contain bg-black'
									>
										{video.subtitlePath && (
											<track
												kind='subtitles'
												src={video.subtitlePath}
												srcLang={video.language.toLowerCase()}
												label={video.language === 'ID' ? 'Bahasa Indonesia' : 'English'}
											/>
										)}
									</video>
								) : (
									<div className='relative w-full h-full flex flex-col items-center justify-center p-4 sm:p-6 text-center'>
										<img
											src={video.thumbnailPath}
											alt={t(video.title)}
											className='absolute inset-0 w-full h-full object-cover opacity-35 blur-xs'
										/>
										<div className='relative z-10 bg-[#121212]/95 border-2 border-[#FFD426] rounded-sm p-4 sm:p-5 max-w-md space-y-2.5'>
											<p className='text-[#FFD426] font-mono font-bold text-xs sm:text-sm'>
												{t({
													en: 'Video stream is currently unavailable',
													id: 'Video belum dapat diputar saat ini',
												})}
											</p>
											<p className='text-[#FCF0D3]/85 text-xs leading-relaxed'>
												{t({
													en: 'Please try reloading the player, or reach out directly via Contact if you need a private review link.',
													id: 'Silakan muat ulang pemutar video, atau hubungi lewat form Kontak jika membutuhkan tautan pratinjau langsung.',
												})}
											</p>
											<button
												type='button'
												data-sfx='switch'
												onClick={() => {
													setLoadError(false);
													setRetryCount((c) => c + 1);
												}}
												className='inline-flex items-center px-3 py-1.5 rounded-sm border-2 border-[#050505] bg-[#FFD426] hover:bg-[#5CE62E] font-mono text-[11px] font-black text-[#050505] cursor-pointer transition-colors'
											>
												{t({ en: 'Retry Playback', id: 'Coba Putar Ulang' })}
											</button>
										</div>
									</div>
								)}
							</div>
						)}
					</div>

					{/* Right Production Spec Sheet + Pinned Action Bar */}
					<div className='max-lg:shrink-0 lg:col-span-5 flex flex-col min-h-0 bg-[#FCF0D3] lg:max-h-[calc(92dvh-58px)]'>
						<div className='flex-1 min-h-0 p-5 sm:p-6 lg:overflow-y-auto lg:overscroll-contain space-y-4'>
							<div className='border-b-2 border-[#050505]/15 pb-4 space-y-2.5'>
								<div className='flex flex-wrap items-center justify-between gap-2'>
									<div className='flex flex-wrap items-center gap-2'>
										<p className='font-mono text-[11px] font-black uppercase tracking-wider text-[#20598A]'>
											{video.style}
										</p>
										{video.projectBadge && (
											<span className='px-1.5 py-0.5 rounded-[2px] border border-[#050505]/35 bg-[#F6EDD6] font-mono text-[9.5px] font-black uppercase text-[#050505] leading-none'>
												{t(video.projectBadge)}
											</span>
										)}
									</div>
								</div>

								<h3
									id='video-modal-title'
									className='font-display font-black text-xl sm:text-2xl text-[#050505] leading-snug'
								>
									{t(video.title)}
								</h3>

								<p className='text-xs sm:text-[13px] font-semibold text-[#1F242D] leading-snug'>
									{t(video.styleTagline)}
								</p>

								{/* At-a-Glance Quick Specs Strip */}
								<div className='pt-1 flex flex-wrap items-center gap-1.5 font-mono text-[10.5px] font-bold text-[#050505]'>
									<span className='inline-flex items-center gap-1 px-2 py-1 rounded-[3px] border border-[#050505]/25 bg-[#F6EDD6]'>
										<AspectFrameIcon orientation={video.aspectRatio} className='size-3 shrink-0' />
										{video.aspectRatio}
									</span>
									<span className='inline-flex items-center gap-1 px-2 py-1 rounded-[3px] border border-[#050505]/25 bg-[#F6EDD6]'>
										<LanguageFlagIcon lang={video.language} className='w-3.5 h-2.5 shrink-0' />
										{video.language === 'EN' ? 'EN' : 'ID'}
									</span>
									<span className='px-2 py-1 rounded-[3px] border border-[#050505]/25 bg-[#F6EDD6]'>
										{video.durationLabel}
									</span>
									<span className='px-2 py-1 rounded-[3px] border border-[#050505]/25 bg-[#EFE3C4] truncate max-w-full'>
										{video.renderTech}
									</span>
								</div>
							</div>

							<div className='divide-y divide-[#050505]/15 text-sm'>
								<div className='pb-3.5 first:pt-0 space-y-2'>
									<div className='flex items-center gap-2 font-display font-black text-[#050505]'>
										<span className='size-6 rounded-[3px] border border-[#050505] bg-[#FD6141] flex items-center justify-center shrink-0'>
											<FilmIcon className='size-3.5 text-[#050505]' />
										</span>
										<span>{t({ en: 'Story & Hook', id: 'Cerita & Hook' })}</span>
									</div>
									<ul className='space-y-1.5 text-xs sm:text-[13px] text-[#1F242D] leading-relaxed'>
										<li className='flex items-start gap-2'>
											<span className='font-mono text-[10px] font-black uppercase px-1.5 py-0.5 mt-0.5 rounded-[2px] bg-[#050505]/10 text-[#050505] shrink-0'>
												{t({ en: 'HOOK', id: 'HOOK' })}
											</span>
											<span>{t(video.caseStudy.hook)}</span>
										</li>
										<li className='flex items-start gap-2'>
											<span className='font-mono text-[10px] font-black uppercase px-1.5 py-0.5 mt-0.5 rounded-[2px] bg-[#050505]/10 text-[#050505] shrink-0'>
												{t({ en: 'ANGLE', id: 'ALUR' })}
											</span>
											<span>{t(video.caseStudy.storyAngle)}</span>
										</li>
									</ul>
								</div>

								<div className='py-3.5 space-y-1.5'>
									<div className='flex items-center gap-2 font-display font-black text-[#050505]'>
										<span className='size-6 rounded-[3px] border border-[#050505] bg-[#3886C0] flex items-center justify-center shrink-0'>
											<CodeIcon className='size-3.5 text-[#FFFFFF]' />
										</span>
										<span>{t({ en: 'Visual Craft', id: 'Teknik Visual' })}</span>
									</div>
									<p className='text-[#1F242D] text-xs sm:text-[13px] leading-relaxed'>
										{t(video.caseStudy.visualCraft)}
									</p>
								</div>

								<div className='py-3.5 space-y-1.5'>
									<div className='flex items-center gap-2 font-display font-black text-[#050505]'>
										<span className='size-6 rounded-[3px] border border-[#050505] bg-[#5CE62E] flex items-center justify-center shrink-0'>
											<AudioIcon className='size-3.5 text-[#050505]' />
										</span>
										<span>{t({ en: 'Sound Design', id: 'Tata Suara' })}</span>
									</div>
									<p className='text-[#1F242D] text-xs sm:text-[13px] leading-relaxed'>
										{t(video.caseStudy.audioDesign)}
									</p>
								</div>

								<div className='pt-3.5 flex items-start gap-2 text-xs sm:text-[13px] text-[#1F242D]'>
									<LayersIcon className='size-4 shrink-0 text-[#050505] mt-0.5' />
									<span>
										<strong className='text-[#050505]'>
											{t({ en: 'Best suited for:', id: 'Cocok untuk:' })}{' '}
										</strong>
										{t(video.caseStudy.idealFor)}
									</span>
								</div>
								{video.disclaimer && (
									<p className='pt-3 font-mono text-[10.5px] leading-relaxed text-[#474C57]'>
										* {t(video.disclaimer)}
									</p>
								)}
							</div>
						</div>

						<div className='shrink-0 px-5 sm:px-6 py-3.5 bg-[#F6EDD6] border-t-[2.5px] border-[#050505]'>
							<button
								type='button'
								data-sfx='keycap'
								onClick={() =>
									onRequestSimilarStyle({
										en: `Similar style: ${video.style} (${video.aspectRatio} · ${video.language})`,
										id: `Gaya visual serupa: ${video.style} (${video.aspectRatio} · ${video.language})`,
									})
								}
								className='w-full py-3 px-5 rounded-md border-[2.5px] border-[#050505] bg-[#FD6141] hover:bg-[#FFD426] text-[#050505] text-sm font-display font-black flex items-center justify-center gap-2 cursor-pointer shadow-[3px_3px_0_#050505] hover:-translate-y-0.5 active:translate-y-[1px] active:shadow-none transition-all'
							>
								<span>
									{t({
										en: 'Request Similar Style →',
										id: 'Pesan Gaya Serupa →',
									})}
								</span>
								<ArrowUpRightIcon className='size-4' />
							</button>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
};

export default VideoModal;
