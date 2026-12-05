import { useState } from 'react';
import { useLanguage } from '../context/useLanguage';
import { useDesignVariant } from '../context/DesignVariantContext';
import {
	CrayonBracketBar,
	HandDrawnTimelineMonitor,
	HandInkedSparkles,
	PaperClipProp,
} from '../components/HandcraftArt';
import { SpaghettiBackdropArt } from '../components/SpaghettiBackdropArt';
import type { LocalizedText } from '../data/portfolioData';

type VisitorGoalId = 'video' | 'website' | 'hire';

interface StrengthItem {
	id: string;
	tag: string;
	accent: string;
	title: LocalizedText;
	desc: LocalizedText;
}

interface GoalPoint {
	title: LocalizedText;
	desc: LocalizedText;
}

interface VisitorGoalConfig {
	id: VisitorGoalId;
	tabLabel: LocalizedText;
	badge: LocalizedText;
	headline: LocalizedText;
	points: [GoalPoint, GoalPoint, GoalPoint];
	primaryCta: { label: LocalizedText; href: string };
	secondaryCta: { label: LocalizedText; href: string };
}

const CORE_STRENGTHS: StrengthItem[] = [
	{
		id: 'film-foundation',
		tag: '01 · FILM & TV',
		accent: '#FD6141',
		title: {
			en: 'Television & Film Foundation',
			id: 'Dasar Ilmu Televisi & Film',
		},
		desc: {
			en: 'Cum Laude B.A. in Television & Film (GPA 3.76), trained in narrative pacing, visual framing, scripting, and clean mixing.',
			id: 'Lulusan S-1 Televisi & Film (Cum Laude, IPK 3,76) yang terlatih dalam ritme cerita, komposisi gambar, naskah, dan tata suara.',
		},
	},
	{
		id: 'modern-workflow',
		tag: '02 · EDITING + CODE',
		accent: '#5CE62E',
		title: {
			en: 'Editing & Code-Driven Motion',
			id: 'Editing & Motion Berbasis Kode',
		},
		desc: {
			en: 'Pairs Premiere Pro, After Effects, and CapCut editing with React & Canvas animation for crisp, non-template visuals.',
			id: 'Memadukan editing Premiere Pro, After Effects, dan CapCut dengan animasi React & Canvas yang tajam dan presisi.',
		},
	},
	{
		id: 'video-plus-web',
		tag: '03 · VIDEO + WEB',
		accent: '#74B9FF',
		title: {
			en: 'Video & Web Under One Roof',
			id: 'Video & Web dalam Satu Atap',
		},
		desc: {
			en: 'Alongside 9:16 Reels and 16:9 explainers, I build responsive landing pages, company profiles, and custom web showcases.',
			id: 'Selain video 9:16 dan 16:9, saya juga merancang landing page, company profile, serta website portofolio responsif.',
		},
	},
];

const VISITOR_GOALS: VisitorGoalConfig[] = [
	{
		id: 'video',
		tabLabel: { en: 'Need a Video', id: 'Butuh Video' },
		badge: { en: 'REELS · PROMO · YOUTUBE', id: 'REELS · PROMO · YOUTUBE' },
		headline: {
			en: 'For social media, promos, & video explainers',
			id: 'Untuk media sosial, promo produk, & explainer',
		},
		points: [
			{
				title: { en: '9:16 Vertical or 16:9 Widescreen', id: 'Format Vertikal 9:16 atau 16:9' },
				desc: {
					en: 'Tailored for Reels, TikTok, Shorts, YouTube, or website hero sections.',
					id: 'Disesuaikan untuk Reels, TikTok, Shorts, YouTube, atau hero website.',
				},
			},
			{
				title: { en: 'Flexible Visual Style & Voice', id: 'Bebas Pilih Gaya & Suara' },
				desc: {
					en: 'Choose any style above plus EN/ID voiceover—or send your own audio.',
					id: 'Pilih gaya dari portofolio di atas dan narator ID/EN—atau pakai rekamanmu sendiri.',
				},
			},
			{
				title: { en: 'Scoped Around Your Brief', id: 'Menyesuaikan Brief Proyek' },
				desc: {
					en: 'Duration, revisions, thumbnails, and subtitles match your exact goal.',
					id: 'Durasi, revisi, thumbnail, dan subtitle disesuaikan langsung dengan target proyek.',
				},
			},
		],
		primaryCta: {
			label: { en: 'See Video Services ↓', id: 'Lihat Jasa Video ↓' },
			href: '#services',
		},
		secondaryCta: {
			label: { en: 'Send a Brief →', id: 'Kirim Brief →' },
			href: '#contact',
		},
	},
	{
		id: 'website',
		tabLabel: { en: 'Build a Website', id: 'Buat Website' },
		badge: { en: 'LANDING · PROFILE · CUSTOM', id: 'LANDING · PROFIL · KUSTOM' },
		headline: {
			en: 'Fast, responsive sites built around your brand',
			id: 'Website cepat dan responsif sesuai karakter brand',
		},
		points: [
			{
				title: { en: 'Landing Page, Profile & Custom Sites', id: 'Landing Page, Profil & Kustom' },
				desc: {
					en: 'Company profiles, portfolios, product pages, and interactive showcases.',
					id: 'Tersedia landing page, company profile, portofolio, hingga microsite interaktif.',
				},
			},
			{
				title: { en: 'Clean on Mobile & Desktop', id: 'Rapi di HP & Laptop' },
				desc: {
					en: 'Fast-loading layouts designed cleanly without generic template bloat.',
					id: 'Tata letak ringan, jelas dibaca, dan responsif di berbagai ukuran layar.',
				},
			},
			{
				title: { en: 'Optional Promo Video Add-On', id: 'Opsional: Tambah Video Promo' },
				desc: {
					en: 'Bundle a matching promo clip right inside your website launch.',
					id: 'Dapat dipadukan dengan video promo yang serasi langsung untuk websitemu.',
				},
			},
		],
		primaryCta: {
			label: { en: 'See Website Services ↓', id: 'Lihat Jasa Website ↓' },
			href: '#services',
		},
		secondaryCta: {
			label: { en: 'See Web Builds ↓', id: 'Lihat Karya Web ↓' },
			href: '#web-builds',
		},
	},
	{
		id: 'hire',
		tabLabel: { en: 'Hire / Team', id: 'Rekrut / Tim' },
		badge: { en: 'EDITOR · CREATIVE TECH', id: 'EDITOR · CREATIVE TECH' },
		headline: {
			en: 'Hiring a Video Editor or Creative Technologist?',
			id: 'Mencari Video Editor atau Creative Technologist?',
		},
		points: [
			{
				title: { en: 'Music Video, TV & Podcast Editing', id: 'Editing MV, TV & Podcast' },
				desc: {
					en: 'Experience across music videos, TV rough cuts, multi-cam podcasts, and Reels.',
					id: 'Pengalaman di video musik, rough cut program TV, podcast multi-kamera, dan Reels.',
				},
			},
			{
				title: { en: 'Script to Final Cut & Live Broadcast', id: 'Dari Naskah hingga Siaran Final' },
				desc: {
					en: 'Screenwriting, VT playback operation, plus data validation at PT ISH (Telkom Indonesia).',
					id: 'Kredit penulisan skenario, operator VT siaran, dan validasi data di PT ISH (Telkom Indonesia).',
				},
			},
			{
				title: { en: 'Bonus Frontend Web Skills', id: 'Nilai Tambah Membangun Web' },
				desc: {
					en: 'Ready for teams needing an editor who can also ship campaign pages or prototypes.',
					id: 'Cocok untuk tim kreatif yang butuh editor sekaligus mampu membangun halaman web interaktif.',
				},
			},
		],
		primaryCta: {
			label: { en: 'Experience & CV ↓', id: 'Pengalaman & CV ↓' },
			href: '#experience',
		},
		secondaryCta: {
			label: { en: 'Contact Me →', id: 'Hubungi Langsung →' },
			href: '#contact',
		},
	},
];

const CRAFT_STANDARDS = [
	{
		code: '01',
		title: { en: '2–3f J-Cut Flow', id: 'Alur J-Cut 2–3f' },
		detail: { en: 'Audio leads every visual cut', id: 'Suara mendahului tiap cut gambar' },
	},
	{
		code: '02',
		title: { en: '-14 LUFS Vocal Pocket', id: 'Vocal Pocket -14 LUFS' },
		detail: { en: 'Dynamic BGM clarity under VO', id: 'Ruang vokal jernih di atas BGM' },
	},
	{
		code: '03',
		title: { en: 'Real Recorded Foley', id: 'Foley Rekaman Nyata' },
		detail: { en: 'Layered tactile SFX, zero synth slop', id: 'SFX berlapis tanpa bunyi robotik' },
	},
	{
		code: '04',
		title: { en: '4K Framing & Code', id: 'Framing 4K & Kode' },
		detail: { en: 'Safe-zone layout & Premiere XML', id: 'Zona aman layar & XML Premiere rapi' },
	},
] as const;

interface StudioDeskSectionProps {
	onSelectServiceTrack?: (track: 'video' | 'website') => void;
}

const StudioDeskSection = ({ onSelectServiceTrack }: StudioDeskSectionProps = {}) => {
	const { t } = useLanguage();
	const { isHandcraft } = useDesignVariant();
	const hasThickBezel = isHandcraft;
	const [activeGoalId, setActiveGoalId] = useState<VisitorGoalId>('video');

	const activeGoal =
		VISITOR_GOALS.find((goal) => goal.id === activeGoalId) ?? VISITOR_GOALS[0];

	return (
		<section
			id='studio-desk'
			className='substrate-grid-paper relative overflow-x-clip py-14 sm:py-20 scroll-mt-20'
		>
			<SpaghettiBackdropArt section='studio-desk' />
			<div className='max-w-7xl mx-auto px-5 md:px-10 relative z-10'>
				<div className='grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-8 items-stretch'>
					{/* LEFT EDITORIAL COLUMN: Core Profile */}
					<div className='lg:col-span-6 ds-editorial-surface overflow-hidden flex flex-col justify-between'>
						<div className='flex items-center justify-between gap-2 px-5 sm:px-6 py-3 bg-[var(--bg-card-subtle)] border-b border-[var(--border-subtle)]'>
							<div className='flex items-center gap-2 min-w-0 flex-1'>
								<span className='size-2 rounded-full bg-[var(--accent-primary)] shrink-0' />
								<span className='font-mono text-[11px] font-black uppercase tracking-wider text-[var(--ink-primary)] truncate'>
									{t({ en: 'CORE PROFILE', id: 'PROFIL INTI' })}
								</span>
							</div>
							<span className='font-mono text-[10px] font-bold text-[var(--ink-muted)]'>
								01 — 03
							</span>
						</div>

						<div className='px-5 sm:px-6 divide-y divide-dashed divide-[var(--border-subtle)] flex-1 flex flex-col justify-center'>
							{CORE_STRENGTHS.map((item, idx) => (
								<div key={item.id} className='py-4 sm:py-5'>
									<div className='flex items-center justify-between gap-2 mb-1.5'>
										<div className='flex items-center gap-2 min-w-0'>
											<span
												className='size-2 rounded-full shrink-0'
												style={{ backgroundColor: item.accent }}
												aria-hidden='true'
											/>
											<span className='font-mono text-[10px] font-black tracking-wider text-[var(--ink-muted)] uppercase select-none'>
												{item.tag}
											</span>
										</div>
										{isHandcraft && (
											<CrayonBracketBar
												tone={idx === 0 ? 'red' : idx === 1 ? 'yellow' : 'blue'}
												className='w-12 h-4'
											/>
										)}
									</div>
									<h3 className='font-display font-extrabold text-base sm:text-lg text-[var(--ink-primary)] leading-snug'>
										{t(item.title)}
									</h3>
									<p className='text-[13px] sm:text-sm text-[var(--ink-secondary)] leading-relaxed mt-1'>
										{t(item.desc)}
									</p>
								</div>
							))}
						</div>
					</div>

					{/* RIGHT EDITORIAL PANEL: Visitor Goal Router */}
					<div className='lg:col-span-6 relative flex flex-col'>
						{isHandcraft && (
							<PaperClipProp
								className='hidden sm:block absolute -top-5 right-10 w-9 h-12 rotate-6 z-20'
							/>
						)}
					<div
						className={`flex-1 overflow-hidden flex flex-col justify-between ${
							hasThickBezel ? 'ds-handcraft-frame-cobalt' : 'ds-editorial-surface'
						}`}
					>
						<div className={hasThickBezel ? 'ds-handcraft-inner-paper flex-1 flex flex-col justify-between overflow-hidden' : 'flex-1 flex flex-col justify-between'}>
						<div>
							<div className='flex items-center justify-between gap-2 px-5 sm:px-6 py-3 bg-[var(--bg-card-subtle)] border-b border-[var(--border-subtle)]'>
								<div className='flex items-center gap-2 min-w-0 flex-1'>
									<span className='size-2 rounded-full bg-[var(--accent-secondary)] shrink-0' />
									<span className='font-mono text-[11px] font-black uppercase tracking-wider text-[var(--ink-primary)] truncate'>
										{t({ en: 'HOW WE CAN WORK', id: 'CARA KOLABORASI' })}
									</span>
								</div>
								<span className='font-mono text-[10px] font-bold text-[var(--ink-muted)]'>
									{t({ en: 'GUIDE', id: 'PANDUAN' })}
								</span>
							</div>

							{/* Unified Clean 3-Tab Switcher */}
							<div
								role='tablist'
								aria-label={t({ en: 'Visitor goal guide', id: 'Panduan kebutuhan pengunjung' })}
								className='grid grid-cols-3 gap-2 p-2.5 bg-[var(--bg-paper-alt)] border-b border-[var(--border-subtle)]'
							>
								{VISITOR_GOALS.map((goal) => {
									const isActive = goal.id === activeGoal.id;
									return (
										<button
											key={goal.id}
											type='button'
											role='tab'
											data-sfx='paper'
											aria-selected={isActive}
											aria-pressed={isActive}
											onClick={() => setActiveGoalId(goal.id)}
											className={`px-2 py-2 rounded-[var(--radius-control)] font-mono text-[10px] sm:text-[11px] font-black uppercase transition-colors cursor-pointer ${
												isActive
													? 'bg-[var(--ink-primary)] text-[var(--accent-highlight)]'
													: 'bg-[var(--bg-card)] border border-[var(--border-subtle)] text-[var(--ink-primary)] hover:bg-[var(--bg-accent-soft)]'
											}`}
										>
											{t(goal.tabLabel)}
										</button>
									);
								})}
							</div>

							{/* Clean Typographic Guide Body */}
							<div className='p-5 sm:p-6 space-y-4'>
								<div>
									<p className='font-mono text-[10px] font-black tracking-wider text-[var(--accent-primary)] uppercase select-none'>
										{t(activeGoal.badge)}
									</p>
									<h3 className='ds-heading-editorial text-lg sm:text-xl text-[var(--ink-primary)] leading-snug mt-1'>
										{t(activeGoal.headline)}
									</h3>
								</div>

								<ul className='divide-y divide-dashed divide-[var(--border-subtle)]'>
									{activeGoal.points.map((point, idx) => (
										<li key={point.title.en} className='py-3 first:pt-0 last:pb-0 flex items-start gap-3'>
											<span className='font-mono text-xs font-black text-[var(--accent-secondary)] pt-0.5 shrink-0 select-none'>
												0{idx + 1}
											</span>
											<div className='min-w-0'>
												<p className='font-display font-extrabold text-sm text-[var(--ink-primary)] leading-snug'>
													{t(point.title)}
												</p>
												<p className='text-[13px] text-[var(--ink-secondary)] leading-relaxed mt-0.5'>
													{t(point.desc)}
												</p>
											</div>
										</li>
									))}
								</ul>
							</div>
						</div>

						{/* Contextual Tactile Jump Actions */}
						<div className='px-5 sm:px-6 pb-5 sm:pb-6 pt-3 border-t border-dashed border-[var(--border-subtle)] flex flex-wrap items-center gap-3'>
							<a
								href={activeGoal.primaryCta.href}
								data-sfx='keycap'
								onClick={() => {
									if (activeGoal.primaryCta.href === '#services') {
										onSelectServiceTrack?.(activeGoal.id === 'website' ? 'website' : 'video');
									}
								}}
								className='ds-btn-primary px-5 py-2.5 font-display font-black text-sm'
							>
								{t(activeGoal.primaryCta.label)}
							</a>
							<a
								href={activeGoal.secondaryCta.href}
								data-sfx='paper'
								onClick={() => {
									if (activeGoal.secondaryCta.href === '#services') {
										onSelectServiceTrack?.(activeGoal.id === 'website' ? 'website' : 'video');
									}
								}}
								className='ds-btn-secondary px-4 py-2.5 font-display font-bold text-sm'
							>
								{t(activeGoal.secondaryCta.label)}
							</a>
						</div>
						</div>
					</div>
					</div>
				</div>

				{/* Compact 4-Pillar Studio Craft Standards Strip */}
				<div className='relative mt-7 ds-editorial-surface p-4 sm:p-5'>
					{isHandcraft && (
						<HandInkedSparkles
							className='hidden sm:block absolute -top-5 -right-4 w-12 h-10 z-10'
							fill='#F2C044'
						/>
					)}
					<div className='flex flex-wrap items-center justify-between gap-2 pb-3 mb-3.5 border-b border-dashed border-[var(--border-subtle)]'>
						<span className='font-mono text-[11px] font-black uppercase tracking-wider text-[var(--ink-primary)]'>
							{t({
								en: 'STUDIO CRAFT STANDARDS · APPLIED ON EVERY CUT',
								id: 'STANDAR PRODUKSI STUDIO · DITERAPKAN DI TIAP KARYA',
							})}
						</span>
						<div className='inline-flex items-center gap-3'>
							{isHandcraft && (
								<HandDrawnTimelineMonitor className='hidden sm:block w-14 h-11 -rotate-3 shrink-0' />
							)}
							<span className='font-mono text-[10.5px] font-bold text-[var(--accent-secondary)]'>
								{t({ en: 'Film Discipline + Tech', id: 'Disiplin Film + Teknologi' })}
							</span>
						</div>
					</div>
					<div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4'>
						{CRAFT_STANDARDS.map((std) => (
							<div key={std.code} className='flex items-start gap-2.5 min-w-0'>
								<span className='font-mono text-[11px] font-black text-[var(--accent-primary)] pt-0.5 shrink-0 select-none'>
									{std.code}
								</span>
								<div className='min-w-0'>
									<p className='font-display font-extrabold text-sm text-[var(--ink-primary)] leading-snug'>
										{t(std.title)}
									</p>
									<p className='text-xs text-[var(--ink-secondary)] leading-snug mt-0.5'>
										{t(std.detail)}
									</p>
								</div>
							</div>
						))}
					</div>
				</div>
			</div>
		</section>
	);
};

export default StudioDeskSection;
