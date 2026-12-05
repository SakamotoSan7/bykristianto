import { useState } from 'react';
import {
	CheckIcon,
	CodeIcon,
	FilmIcon,
} from '../components/Icons';
import TitleHeader from '../components/TitleHeader';
import { ServicePackageArtwork } from '../components/SpaghettiArt';
import { useLanguage } from '../context/useLanguage';
import { useDesignVariant } from '../context/DesignVariantContext';
import {
	HandCutOctaBadge,
	HandDrawnClapperboard,
	PeekingStarburst,
} from '../components/HandcraftArt';
import { SpaghettiBackdropArt } from '../components/SpaghettiBackdropArt';
import {
	VIDEO_SERVICE_PACKAGES,
	WEB_SERVICE_PACKAGES,
	WEBSITE_VIDEO_BUNDLE_PROMO,
	type LocalizedText,
	type ServicePackage,
} from '../data/portfolioData';

export type ServiceTrack = 'video' | 'website';

interface ServicesSectionProps {
	activeTrack?: ServiceTrack;
	onTrackChange?: (track: ServiceTrack) => void;
	onSelectPackageForContact: (packageName: LocalizedText) => void;
}

const FORMAT_TEXT_INK: Record<string, string> = {
	'#FD6141': '#A82F14',
	'#3886C0': '#1D5885',
	'#C91878': '#9E115E',
	'#5CE62E': '#204275',
	'#FFD426': '#204275',
	'#FCAE1F': '#204275',
};

interface ServiceCardProps {
	pkg: ServicePackage;
	className?: string;
	addonApplied?: boolean;
	onToggleAddon?: () => void;
	onSelect: (packageName: LocalizedText) => void;
}

const ServiceCard = ({
	pkg,
	className = '',
	addonApplied = false,
	onToggleAddon,
	onSelect,
}: ServiceCardProps) => {
	const { t } = useLanguage();
	const { isHandcraft } = useDesignVariant();
	const packageTitle = t(pkg.title);
	const selectionLabel: LocalizedText = addonApplied
		? {
				en: `${pkg.title.en} + Add-On Video Promo`,
				id: `${pkg.title.id} + Add-On Video Promo`,
			}
		: pkg.title;
	const formatColor = FORMAT_TEXT_INK[pkg.accentColor] ?? '#204275';

	return (
		<article
			className={`ds-editorial-surface overflow-hidden flex flex-col justify-between transition-colors ${className}`}
		>
			<div>
				{/* Clean Archival Card Header Strip */}
				<div className='flex items-center justify-between gap-2 px-4 py-2.5 border-b border-[var(--border-subtle)] bg-[var(--bg-card-subtle)]'>
					<div className='flex items-center gap-2 shrink-0'>
						<span
							className='size-2.5 rounded-full border border-[var(--border-color)] shrink-0'
							style={{ backgroundColor: pkg.accentColor }}
							aria-hidden='true'
						/>
						<span className='font-mono text-[11px] font-black tracking-wide text-[var(--ink-primary)] whitespace-nowrap'>
							{pkg.badge}
						</span>
					</div>

					{isHandcraft ? (
						<HandCutOctaBadge
							tone={addonApplied ? 'mint' : 'mustard'}
							className='font-mono text-[9.5px] font-black uppercase whitespace-nowrap shrink-0'
						>
							{addonApplied ? '+ VIDEO' : t(pkg.stickerTag)}
						</HandCutOctaBadge>
					) : (
						<span
							className={`px-2 py-0.5 border border-[var(--border-color)] rounded-[3px] font-mono text-[9.5px] font-black text-[#111111] uppercase select-none whitespace-nowrap ${
								addonApplied ? 'bg-[#5CE62E]' : 'bg-[var(--accent-highlight)]/85'
							}`}
						>
							{addonApplied ? '+ VIDEO' : t(pkg.stickerTag)}
						</span>
					)}
				</div>

				{/* Flush-Top Ligne-Claire Illustration Viewport */}
				<div className='aspect-[18/11] w-full overflow-hidden border-b border-[var(--border-subtle)] bg-[#121212]'>
					<ServicePackageArtwork artKey={pkg.artKey} className='w-full h-full block' />
				</div>

				{/* Card Body */}
				<div className='p-5 sm:p-6 space-y-3'>
					<div>
						<p
							className='font-mono text-[11px] font-black uppercase tracking-wider'
							style={{ color: formatColor }}
						>
							{t(pkg.format)}
						</p>
						<h3 className='font-display font-extrabold text-xl text-[var(--ink-primary)] leading-snug mt-1'>
							{packageTitle}
						</h3>
					</div>

					<p className='text-sm text-[var(--ink-secondary)] leading-relaxed'>
						{t(pkg.summary)}
					</p>

					<ul className='space-y-1.5 pt-3 border-t border-dashed border-[var(--border-subtle)]'>
						{pkg.deliverables.map((item) => (
							<li
								key={item.en}
								className='flex items-start gap-2 text-[13px] text-[var(--ink-primary)] leading-snug'
							>
								<CheckIcon className='size-4 text-[#2E6B47] shrink-0 mt-0.5' />
								<span>{t(item)}</span>
							</li>
						))}
					</ul>
				</div>
			</div>

			{/* Per-Card Optional Video Promo Switch + Primary CTA */}
			<div className='px-5 sm:px-6 pb-5 pt-1 space-y-2.5'>
				{pkg.supportsVideoAddon && onToggleAddon && (
					<button
						type='button'
						role='switch'
						aria-checked={addonApplied}
						data-sfx='switch'
						onClick={onToggleAddon}
						className={`w-full py-2 px-3 rounded-[var(--radius-control)] border border-[var(--border-color)] font-mono text-[11px] font-black flex items-center justify-between gap-2 cursor-pointer transition-colors ${
							addonApplied
								? 'bg-[#5CE62E] text-[#111111]'
								: 'bg-[var(--bg-card-subtle)] text-[var(--ink-primary)] hover:bg-[var(--bg-accent-soft)]'
						}`}
					>
						<span className='flex items-center gap-2 min-w-0'>
							<span
								className={`size-3.5 rounded-[3px] border border-[var(--border-color)] flex items-center justify-center shrink-0 ${
									addonApplied ? 'bg-[#111111] text-[#5CE62E]' : 'bg-[var(--bg-card)]'
								}`}
							>
								{addonApplied && <CheckIcon className='size-2.5' />}
							</span>
							<span className='whitespace-nowrap'>
								+ Add-On Video Promo
							</span>
						</span>

						<span
							className={`px-1.5 py-0.5 rounded-[2px] text-[9px] shrink-0 whitespace-nowrap ${
								addonApplied
									? 'bg-[#111111] text-[#5CE62E]'
									: 'bg-[var(--bg-card)] border border-[var(--border-subtle)] text-[var(--ink-muted)]'
							}`}
						>
							{addonApplied
								? t({ en: 'INCLUDED', id: 'TERMASUK' })
								: t({ en: 'OPTIONAL', id: 'OPSIONAL' })}
						</span>
					</button>
				)}

				<button
					type='button'
					data-sfx='keycap'
					onClick={() => onSelect(selectionLabel)}
					className={`w-full py-2.5 px-4 rounded-[var(--radius-control)] border-[var(--border-width)] border-[var(--border-color)] text-[#111111] text-sm font-display font-black cursor-pointer shadow-[var(--shadow-interactive)] hover:-translate-y-0.5 active:translate-y-[1px] active:shadow-none transition-all ${
						addonApplied
							? 'bg-[#5CE62E] hover:bg-[var(--accent-highlight)]'
							: 'bg-[var(--accent-highlight)] hover:bg-[var(--accent-primary)] hover:text-white'
					}`}
				>
					{addonApplied
						? t({
								en: 'Select Web + Video Promo →',
								id: 'Pilih Web + Video Promo →',
							})
						: t({
								en: 'Select This Service →',
								id: 'Pilih Jasa Ini →',
							})}
				</button>
			</div>
		</article>
	);
};

const ServicesSection = ({
	activeTrack: controlledTrack,
	onTrackChange,
	onSelectPackageForContact,
}: ServicesSectionProps) => {
	const { t } = useLanguage();
	const { isDark, isHandcraft } = useDesignVariant();
	const [internalTrack, setInternalTrack] = useState<ServiceTrack>('video');
	const activeTrack = controlledTrack ?? internalTrack;
	const [addonByCard, setAddonByCard] = useState<Record<string, boolean>>({});

	const switchTrack = (nextTrack: ServiceTrack) => {
		if (onTrackChange) {
			onTrackChange(nextTrack);
		} else {
			setInternalTrack(nextTrack);
		}
	};

	const toggleCardAddon = (pkgId: string) => {
		setAddonByCard((prev) => ({
			...prev,
			[pkgId]: !prev[pkgId],
		}));
	};

	return (
		<section
			id='services'
			className='substrate-yellow-mat relative overflow-x-clip py-16 sm:py-24 scroll-mt-20'
		>
			<SpaghettiBackdropArt section='services' />
			<div className='max-w-7xl mx-auto px-5 md:px-10 relative z-10'>
				<TitleHeader
					figCode='FIG.03'
					sub={t({
						en: 'SERVICES',
						id: 'JASA',
					})}
					title={t({
						en: 'Video & Website Services',
						id: 'Jasa Video & Website',
					})}
					badgeColor='red'
					onDarkMat={isDark}
					rightSlot={
						isHandcraft ? (
							<HandDrawnClapperboard className='hidden lg:block w-24 h-20 -rotate-3 shrink-0' />
						) : undefined
					}
					description={t({
						en: 'Pick Video Production or Website Builds below to compare packages.',
						id: 'Pilih kategori Produksi Video atau Pembuatan Website di bawah.',
					})}
				/>

				{/* Progressive Disclosure: 2-Track Switcher */}
				<div
					role='tablist'
					aria-label={t({ en: 'Service Categories', id: 'Kategori Jasa' })}
					className='mt-8 inline-flex flex-wrap sm:flex-nowrap w-full sm:w-auto gap-2 p-1.5 rounded-[var(--radius-card)] border-[var(--border-width)] border-[var(--border-color)] bg-[var(--bg-card)] shadow-[var(--shadow-card)]'
				>
					<button
						type='button'
						role='tab'
						data-sfx='paper'
						aria-selected={activeTrack === 'video'}
						aria-pressed={activeTrack === 'video'}
						onClick={() => switchTrack('video')}
						className={`flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-4 sm:px-5 py-2.5 rounded-[var(--radius-control)] font-display font-extrabold text-xs sm:text-sm transition-colors cursor-pointer ${
							activeTrack === 'video'
								? 'bg-[var(--ink-primary)] text-[var(--accent-highlight)]'
								: 'bg-transparent text-[var(--ink-primary)] hover:bg-[var(--bg-accent-soft)]'
						}`}
					>
						<FilmIcon className='size-4 shrink-0' />
						<span>{t({ en: 'Video Production', id: 'Produksi Video' })}</span>
						<span
							className={`px-1.5 py-0.5 rounded-[2px] font-mono text-[10px] font-black ds-tabular leading-none whitespace-nowrap shrink-0 ${
								activeTrack === 'video'
									? 'bg-[var(--accent-highlight)] text-[#111111]'
									: 'bg-black/10 text-[var(--ink-muted)]'
							}`}
						>
							4
						</span>
					</button>

					<button
						type='button'
						role='tab'
						data-sfx='paper'
						aria-selected={activeTrack === 'website'}
						aria-pressed={activeTrack === 'website'}
						onClick={() => switchTrack('website')}
						className={`flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-4 sm:px-5 py-2.5 rounded-[var(--radius-control)] font-display font-extrabold text-xs sm:text-sm transition-colors cursor-pointer ${
							activeTrack === 'website'
								? 'bg-[var(--ink-primary)] text-[var(--accent-highlight)]'
								: 'bg-transparent text-[var(--ink-primary)] hover:bg-[var(--bg-accent-soft)]'
						}`}
					>
						<CodeIcon className='size-4 shrink-0' />
						<span>{t({ en: 'Website Builds', id: 'Pembuatan Website' })}</span>
						<span
							className={`px-1.5 py-0.5 rounded-[2px] font-mono text-[10px] font-black ds-tabular leading-none whitespace-nowrap shrink-0 ${
								activeTrack === 'website'
									? 'bg-[var(--accent-highlight)] text-[#111111]'
									: 'bg-black/10 text-[var(--ink-muted)]'
							}`}
						>
							5<span className='hidden sm:inline'> + ADD-ON</span>
						</span>
					</button>
				</div>

				{/* TRACK 01: VIDEO PRODUCTION */}
				{activeTrack === 'video' ? (
					<div className='mt-8 space-y-6'>
						{/* Concise Flexibility Strip */}
						<div className='rounded-[var(--radius-control)] border border-[var(--border-subtle)] bg-[var(--bg-card)] px-4 sm:px-5 py-3 flex items-center gap-2.5'>
							<CheckIcon className='size-4 text-[#2E6B47] shrink-0' />
							<p className='text-xs sm:text-[13px] font-bold text-[var(--ink-primary)]'>
								{t({
									en: 'All packages include flexible visual style & EN/ID voiceover (or your own recording).',
									id: 'Semua paket bebas pilih gaya visual & narator EN/ID (atau rekaman suaramu sendiri).',
								})}
							</p>
						</div>

						{/* 4 Video Service Cards */}
						<div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
							{VIDEO_SERVICE_PACKAGES.map((pkg) => (
								<ServiceCard
									key={pkg.id}
									pkg={pkg}
									onSelect={onSelectPackageForContact}
								/>
							))}
						</div>
					</div>
				) : (
					/* TRACK 02: WEBSITE BUILDS */
					<div className='mt-8 space-y-6'>
						{/* Bundle Highlight Banner */}
						<div className='relative'>
							{isHandcraft && (
								<PeekingStarburst
									className='hidden sm:block absolute -top-8 -right-6 w-20 h-20 z-0'
									fill='#F7F1D5'
								/>
							)}
						<aside
							aria-label={t({
								en: 'Website + Video Promo Bundle Highlight',
								id: 'Info Paket Bundel Website + Video Promo',
							})}
							className='relative z-10 rounded-[var(--radius-card)] border border-[var(--border-color)] bg-[#1A212C] shadow-[var(--shadow-card)] overflow-hidden'
						>
							<div className='flex flex-wrap items-center justify-between gap-2 px-4 sm:px-5 py-2.5 bg-[var(--accent-highlight)] border-b border-[var(--border-color)]'>
								<div className='flex items-center gap-2 min-w-0 md:flex-1'>
									<span className='px-1.5 py-0.5 rounded-[2px] bg-[#111111] font-mono text-[10px] font-black text-[var(--accent-highlight)] shrink-0 whitespace-nowrap'>
										{WEBSITE_VIDEO_BUNDLE_PROMO.badge}
									</span>
									<span className='font-mono text-[11px] font-black text-[#111111] uppercase tracking-wider truncate'>
										{t(WEBSITE_VIDEO_BUNDLE_PROMO.stickerTag)}
									</span>
								</div>
								<span className='hidden md:inline font-mono text-[10px] font-black text-[#111111] shrink-0'>
									{t(WEBSITE_VIDEO_BUNDLE_PROMO.format)}
								</span>
							</div>

							<div className='p-4 sm:p-5 grid grid-cols-1 lg:grid-cols-12 gap-5 items-center'>
								<div className='lg:col-span-4'>
									<div className='w-full max-w-[300px] mx-auto aspect-[18/11] rounded-[var(--radius-control)] border border-white/20 overflow-hidden bg-[#121212]'>
										<ServicePackageArtwork
											artKey={WEBSITE_VIDEO_BUNDLE_PROMO.artKey}
											className='w-full h-full block'
										/>
									</div>
								</div>

								<div className='lg:col-span-8 space-y-2.5 text-[var(--ink-on-dark)]'>
									<div>
										<h3 className='ds-heading-editorial text-xl sm:text-2xl text-[var(--accent-highlight)] leading-snug'>
											{t(WEBSITE_VIDEO_BUNDLE_PROMO.title)}
										</h3>
										<p className='text-sm text-[var(--ink-on-dark-muted)] leading-relaxed mt-1'>
											{t(WEBSITE_VIDEO_BUNDLE_PROMO.summary)}
										</p>
									</div>

									<ul className='grid grid-cols-1 sm:grid-cols-2 gap-1.5 pt-2 border-t border-dashed border-white/20'>
										{WEBSITE_VIDEO_BUNDLE_PROMO.deliverables.map((item) => (
											<li
												key={item.en}
												className='flex items-start gap-2 text-xs text-[var(--ink-on-dark-muted)] leading-snug'
											>
												<CheckIcon className='size-4 text-[#5CE62E] shrink-0 mt-0.5' />
												<span>{t(item)}</span>
											</li>
										))}
									</ul>
								</div>
							</div>
						</aside>
						</div>

						{/* 5 Website Service Cards */}
						<div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6'>
							{WEB_SERVICE_PACKAGES.map((pkg, idx) => {
								const spanClass =
									idx < 3
										? 'lg:col-span-2'
										: idx === 4
											? 'md:col-span-2 lg:col-span-3'
											: 'lg:col-span-3';
								return (
									<ServiceCard
										key={pkg.id}
										pkg={pkg}
										className={spanClass}
										addonApplied={Boolean(addonByCard[pkg.id])}
										onToggleAddon={() => toggleCardAddon(pkg.id)}
										onSelect={onSelectPackageForContact}
									/>
								);
							})}
						</div>
					</div>
				)}
			</div>
		</section>
	);
};

export default ServicesSection;
