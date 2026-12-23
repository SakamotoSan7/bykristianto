import type { LocalizedText } from '../context/useLanguage';
import type { StackLogoId } from '../components/StackLogos';
import videosCatalog from './videos-catalog.json';

export type { LocalizedText };
export type CraftLabTab = 'compare' | 'chess' | 'sfx';

export type VideoCategory = string;
export type VideoRatio = '16:9' | '9:16';
export type VideoLanguage = 'EN' | 'ID';

export interface VideoCategoryConfig {
	id: string;
	label: LocalizedText;
	dotColor: string;
}

export interface VideoBreakdownImage {
	src: string;
	label: LocalizedText;
	caption: LocalizedText;
}

export interface VideoWork {
	id: string;
	badgeNumber: string;
	style: string;
	styleTagline: LocalizedText;
	renderTech: string;
	category: VideoCategory;
	language: VideoLanguage;
	aspectRatio: VideoRatio;
	title: LocalizedText;
	durationSeconds: number;
	durationLabel: string;
	resolution: string;
	fileName: string;
	videoUrl?: string | null;
	thumbnailPath: string;
	subtitlePath: string | null;
	featured?: boolean;
	projectBadge?: LocalizedText | null;
	disclaimer?: LocalizedText | null;
	breakdownImages?: VideoBreakdownImage[];
	caseStudy: {
		hook: LocalizedText;
		storyAngle: LocalizedText;
		visualCraft: LocalizedText;
		audioDesign: LocalizedText;
		idealFor: LocalizedText;
	};
}

export interface VideosCatalogFile {
	categories: VideoCategoryConfig[];
	videos: VideoWork[];
}

const typedCatalog = videosCatalog as VideosCatalogFile;
export const VIDEO_CATEGORIES: VideoCategoryConfig[] = typedCatalog.categories;
export const VIDEO_WORKS: VideoWork[] = typedCatalog.videos;

export function getVideoCountByRatio(ratio: VideoRatio): number {
	return VIDEO_WORKS.filter((item) => item.aspectRatio === ratio).length;
}

export function getVideoSrc(fileName: string): string {
	const cdnBase = import.meta.env.VITE_VIDEO_BASE_URL?.trim();
	if (cdnBase) {
		return `${cdnBase.replace(/\/+$/, '')}/${fileName}`;
	}
	return `/local-videos/${fileName}`;
}

export type ResolvedVideoPlayback =
	| { kind: 'video'; src: string }
	| { kind: 'youtube'; embedUrl: string };

function isSafeHttpOrRelativeUrl(raw: string): boolean {
	const trimmed = raw.trim();
	if (!trimmed) return false;
	if (trimmed.startsWith('/')) return !trimmed.startsWith('//');
	try {
		const parsed = new URL(trimmed);
		return parsed.protocol === 'https:';
	} catch {
		return false;
	}
}

function extractYouTubeId(rawUrl: string): string | null {
	try {
		const url = new URL(rawUrl.trim());
		const host = url.hostname.toLowerCase();
		if (host === 'youtu.be') {
			const id = url.pathname.replace(/^\/+/, '').split('/')[0];
			return /^[A-Za-z0-9_-]{11}$/.test(id) ? id : null;
		}
		if (
			host === 'youtube.com' ||
			host === 'www.youtube.com' ||
			host === 'm.youtube.com' ||
			host === 'www.youtube-nocookie.com'
		) {
			if (url.pathname === '/watch') {
				const v = url.searchParams.get('v') ?? '';
				return /^[A-Za-z0-9_-]{11}$/.test(v) ? v : null;
			}
			const match = /^\/(?:embed|shorts)\/([A-Za-z0-9_-]{11})/.exec(url.pathname);
			return match ? match[1] : null;
		}
	} catch {
		return null;
	}
	return null;
}

export function resolveVideoPlayback(video: VideoWork): ResolvedVideoPlayback {
	const customUrl = video.videoUrl?.trim();
	if (customUrl && isSafeHttpOrRelativeUrl(customUrl)) {
		const ytId = extractYouTubeId(customUrl);
		if (ytId) {
			return {
				kind: 'youtube',
				embedUrl: `https://www.youtube-nocookie.com/embed/${ytId}?rel=0&modestbranding=1`,
			};
		}
		return { kind: 'video', src: customUrl };
	}
	return { kind: 'video', src: getVideoSrc(video.fileName) };
}

export const PUBLIC_CONTACT = {
	email: 'kristianto.too@gmail.com',
	whatsappNumber: '6285187166071',
	whatsappDisplay: '+62 851-8716-6071',
	github: 'https://github.com/SakamotoSan7',
	linkedin: 'https://www.linkedin.com/in/kristianto-too',
	instagram: 'https://www.instagram.com/kristianto.too/',
	portfolioUrl: 'https://bykristianto.my.id/',
	cvUrl: {
		en: 'https://drive.google.com/file/d/1qEmeOfIWh4hec3AuCbJ-0NlrP7ganmqg/view?usp=drivesdk',
		id: 'https://drive.google.com/file/d/1Fub-sEhVfokTNBDWmMZk-RQDRnVElKsr/view?usp=drivesdk',
	},
};

export function getLocalizedCvLink(lang: 'en' | 'id') {
	return lang === 'id'
		? {
				href: PUBLIC_CONTACT.cvUrl.id,
				label: 'Download CV (Indonesia)',
			}
		: {
				href: PUBLIC_CONTACT.cvUrl.en,
				label: 'Download CV (English)',
			};
}

export const NAV_LINKS: { label: LocalizedText; href: string }[] = [
	{ label: { en: 'Portfolio', id: 'Portofolio' }, href: '#videos' },
	{ label: { en: 'Craft Lab', id: 'Lab Kreatif' }, href: '#craft-lab' },
	{ label: { en: 'Services', id: 'Jasa' }, href: '#services' },
	{ label: { en: 'About & CV', id: 'Tentang & CV' }, href: '#experience' },
	{ label: { en: 'Web Builds', id: 'Proyek Web' }, href: '#web-builds' },
];

export const WORKFLOW_STEPS: {
	step: string;
	title: LocalizedText;
	desc: LocalizedText;
	tag: LocalizedText;
}[] = [
	{
		step: '01',
		title: { en: 'Story Hook & Fact Check', id: 'Riset Fakta & Hook Pembuka' },
		desc: {
			en: '3-second opening hooks grounded in verified research and real sources.',
			id: 'Hook 3 detik pertama berbasis riset dan sumber terverifikasi.',
		},
		tag: { en: 'Film & TV', id: 'Film & TV' },
	},
	{
		step: '02',
		title: { en: 'Voice-First Pacing', id: 'Ritme Suara & Timing' },
		desc: {
			en: 'Narration tempo and natural pauses are locked before animation starts.',
			id: 'Tempo narasi dan jeda napas dikunci lebih dulu sebelum animasi dibuat.',
		},
		tag: { en: 'Voice Pacing', id: 'Ritme Suara' },
	},
	{
		step: '03',
		title: { en: 'Code-Driven Motion', id: 'Animasi Berbasis Kode' },
		desc: {
			en: 'Custom charts and motion in Remotion, Canvas 2D, and Three.js without stock templates.',
			id: 'Grafik dan animasi kustom via Remotion, Canvas 2D, dan Three.js tanpa template pasaran.',
		},
		tag: { en: 'Video-as-Code', id: 'Video-as-Code' },
	},
	{
		step: '04',
		title: { en: 'Editing & Sound Mix', id: 'Editing Akhir & Tata Suara' },
		desc: {
			en: 'Premiere Pro, After Effects, or CapCut assembly with safe captions and SFX/foley.',
			id: 'Finishing di Premiere Pro, After Effects, atau CapCut dengan subtitle rapi dan SFX.',
		},
		tag: { en: 'Final Mix', id: 'Final Mix' },
	},
];

export type ServiceArtKey =
	| 'short-form'
	| 'product-promo'
	| 'long-form'
	| 'custom-video'
	| 'landing-page'
	| 'company-profile'
	| 'portfolio-website'
	| 'interactive-microsite'
	| 'website-video-bundle'
	| 'custom-website';

export interface ServicePackage {
	id: string;
	category: 'video' | 'web';
	artKey: ServiceArtKey;
	badge: string;
	stickerTag: LocalizedText;
	accentColor: string;
	title: LocalizedText;
	format: LocalizedText;
	summary: LocalizedText;
	deliverables: LocalizedText[];
	supportsVideoAddon?: boolean;
	isBundleCard?: boolean;
}

export const VIDEO_SERVICE_PACKAGES: ServicePackage[] = [
	{
		id: 'short-form',
		category: 'video',
		artKey: 'short-form',
		badge: 'VIDEO 01',
		stickerTag: { en: '9:16 POPULAR', id: '9:16 POPULER' },
		accentColor: '#FD6141',
		title: {
			en: 'Short-Form Content (High Retention)',
			id: 'Video Short-Form (Retensi Tinggi)',
		},
		format: {
			en: '9:16 Vertical · TikTok / Reels / Shorts',
			id: '9:16 Vertikal · TikTok / Reels / Shorts',
		},
		summary: {
			en: 'Punchy vertical videos built to hook attention early and hold watch time.',
			id: 'Video vertikal bertempo padat yang memikat di detik awal hingga akhir.',
		},
		deliverables: [
			{ en: 'Strong opening hook & structured pacing', id: 'Hook pembuka kuat & ritme padat' },
			{ en: 'Any visual style & EN/ID voiceover', id: 'Bebas pilih gaya visual & narator ID/EN' },
			{ en: 'Safe-zone subtitles + crisp SFX', id: 'Subtitle area aman + efek suara tajam' },
		],
	},
	{
		id: 'product-promo',
		category: 'video',
		artKey: 'product-promo',
		badge: 'VIDEO 02',
		stickerTag: { en: '9:16 OR 16:9', id: 'VERTIKAL / HORIZONTAL' },
		accentColor: '#3886C0',
		title: {
			en: 'Product & Brand Promo Video',
			id: 'Video Promosi Produk / Bisnis',
		},
		format: {
			en: 'Vertical (9:16) or Horizontal (16:9)',
			id: 'Vertikal (9:16) atau Horizontal (16:9)',
		},
		summary: {
			en: 'Promotional clips highlighting your product value visually for ads, socials, or landing pages.',
			id: 'Video promosi yang menonjolkan keunggulan produk untuk iklan, sosmed, atau website.',
		},
		deliverables: [
			{ en: 'Vertical (Reels/Ads) or horizontal (Web) cut', id: 'Pilih format vertikal (iklan) atau horizontal (web)' },
			{ en: 'Clear product benefits & CTA framing', id: 'Menampilkan keunggulan & CTA secara jelas' },
			{ en: 'Custom visual style & voice character', id: 'Gaya visual & narator menyesuaikan brand' },
		],
	},
	{
		id: 'long-form',
		category: 'video',
		artKey: 'long-form',
		badge: 'VIDEO 03',
		stickerTag: { en: '16:9 LONG-FORM', id: 'DURASI PANJANG' },
		accentColor: '#5CE62E',
		title: {
			en: 'Long-Form Video (YouTube & Explainers)',
			id: 'Video Durasi Panjang (YouTube & Explainer)',
		},
		format: {
			en: '16:9 Widescreen · Full-Length Format',
			id: '16:9 Horizontal · Durasi Panjang',
		},
		summary: {
			en: 'In-depth YouTube essays, explainers, and tutorials paced smoothly from intro to finale.',
			id: 'Video YouTube, explainer, dan edukasi dengan alur cerita rapi dari awal sampai akhir.',
		},
		deliverables: [
			{ en: 'Cohesive storytelling arc & pacing', id: 'Alur cerita rapi dari pembuka hingga penutup' },
			{ en: 'Custom charts & explanatory graphics', id: 'Grafik penjelas & animasi sesuai topik' },
			{ en: 'Voice-first mix with music bed & SFX', id: 'Audio vokal jernih, musik latar & SFX seimbang' },
		],
	},
	{
		id: 'custom-video',
		category: 'video',
		artKey: 'custom-video',
		badge: 'VIDEO 04',
		stickerTag: { en: 'CUSTOM IDEA', id: 'BEBAS KONSEP' },
		accentColor: '#FFD426',
		title: {
			en: 'Custom Video Request',
			id: 'Video Kustom / Konsep Khusus',
		},
		format: {
			en: 'Your Own Concept · Any Format & Length',
			id: 'Format, Durasi & Gaya Sesuai Kebutuhanmu',
		},
		summary: {
			en: 'Have a specific format or reference? Share your brief and we will tailor the style and pacing around it.',
			id: 'Punya ide atau referensi khusus? Sampaikan brief agar gaya dan ritmenya dirancang sesuai kebutuhanmu.',
		},
		deliverables: [
			{ en: 'Open concept without rigid package limits', id: 'Konsep bebas tanpa terpaku paket kaku' },
			{ en: 'Flexible aspect ratio & duration', id: 'Rasio layar & durasi menyesuaikan brief' },
			{ en: 'EN/ID voiceover or your own audio track', id: 'Narator EN/ID atau rekaman suaramu sendiri' },
		],
	},
];

export const WEBSITE_VIDEO_BUNDLE_PROMO: ServicePackage = {
	id: 'website-video-bundle',
	category: 'web',
	artKey: 'website-video-bundle',
	badge: 'WEB + VIDEO',
	stickerTag: { en: 'BEST VALUE BUNDLE', id: 'BUNDEL HEMAT' },
	accentColor: '#FFD426',
	isBundleCard: true,
	title: {
		en: 'Website + Add-On Video Promo Bundle',
		id: 'Paket Bundel Website + Video Promo',
	},
	format: {
		en: 'Pair Any Website Below With 1 Custom Promo Video',
		id: 'Padukan Paket Website Apa Saja + 1 Video Promo Kustom',
	},
	summary: {
		en: 'Need a promo video matching your new site? Toggle "+ Add-On Video Promo" inside any website card below.',
		id: 'Butuh video promo yang serasi dengan website baru? Aktifkan "+ Add-On Video Promo" di kartu website di bawah.',
	},
	deliverables: [
		{ en: 'Pairs with any website package below', id: 'Cocok dipadukan dengan semua paket web di bawah' },
		{ en: 'Includes 1 custom 9:16 or 16:9 promo video', id: 'Termasuk 1 video promo kustom (9:16 atau 16:9)' },
		{ en: 'Unified colors & branding across site and video', id: 'Warna & identitas visual serasi di web dan video' },
	],
};

export const WEB_SERVICE_PACKAGES: ServicePackage[] = [
	{
		id: 'landing-page',
		category: 'web',
		artKey: 'landing-page',
		badge: 'WEB 01',
		stickerTag: { en: '1 PAGE FOCUS', id: 'FOKUS PROMO' },
		accentColor: '#FD6141',
		supportsVideoAddon: true,
		title: {
			en: 'Landing Page Website',
			id: 'Website Landing Page',
		},
		format: {
			en: 'Single-Page Offer · Campaign · Product Sales',
			id: '1 Halaman · Khusus Penawaran, Promo, atau Produk',
		},
		summary: {
			en: 'A focused single page built to present one offer clearly and convert visitors into inquiries.',
			id: 'Website satu halaman yang terfokus untuk menjelaskan penawaran dan mendorong kontak langsung.',
		},
		deliverables: [
			{ en: 'Clear offer flow & WhatsApp/form CTAs', id: 'Alur penawaran jelas + tombol WhatsApp & formulir' },
			{ en: 'Responsive layout on mobile & desktop', id: 'Tampilan rapi di ponsel maupun desktop' },
			{ en: 'Optional EN/ID toggle & hero media slot', id: 'Opsi dwibahasa EN/ID & slot media utama' },
		],
	},
	{
		id: 'company-profile',
		category: 'web',
		artKey: 'company-profile',
		badge: 'WEB 02',
		stickerTag: { en: 'BUSINESS PROFILE', id: 'PROFIL USAHA' },
		accentColor: '#3886C0',
		supportsVideoAddon: true,
		title: {
			en: 'Company Profile Website',
			id: 'Website Company Profile',
		},
		format: {
			en: 'Official Website for Business / Studio / Agency',
			id: 'Website Resmi Bisnis, Usaha, atau Instansi',
		},
		summary: {
			en: 'Credible business site presenting your profile, services, highlights, and direct contact.',
			id: 'Website resmi untuk memperkenalkan profil usaha, layanan, portofolio, dan kontak klien.',
		},
		deliverables: [
			{ en: 'About, Services, Gallery & Contact sections', id: 'Halaman Profil, Layanan, Galeri & Kontak lengkap' },
			{ en: 'Custom palette & typography matching brand', id: 'Warna & desain menyesuaikan karakter usaha' },
			{ en: 'Direct inquiry flow to WhatsApp & email', id: 'Alur pertanyaan langsung ke WhatsApp & email' },
		],
	},
	{
		id: 'portfolio-website',
		category: 'web',
		artKey: 'portfolio-website',
		badge: 'WEB 03',
		stickerTag: { en: 'PERSONAL SHOWCASE', id: 'ETALASE KARYA' },
		accentColor: '#5CE62E',
		supportsVideoAddon: true,
		title: {
			en: 'Portfolio Website',
			id: 'Website Portofolio',
		},
		format: {
			en: 'Creator / Freelancer / Personal Career Site',
			id: 'Website Portofolio, Profil Pribadi, & CV Online',
		},
		summary: {
			en: 'Personal showcase built to display your best works, experience, and CV cleanly.',
			id: 'Website pribadi untuk menampilkan karya terbaik, pengalaman kerja, dan CV dengan rapi.',
		},
		deliverables: [
			{ en: 'Work gallery with image/video preview modal', id: 'Galeri karya dengan pratinjau foto atau video' },
			{ en: 'Bio, experience timeline & direct links', id: 'Profil, pengalaman kerja & tautan kontak langsung' },
			{ en: 'Case study breakdown & CV/showreel access', id: 'Ringkasan studi kasus & akses cepat CV/showreel' },
		],
	},
	{
		id: 'interactive-microsite',
		category: 'web',
		artKey: 'interactive-microsite',
		badge: 'WEB 04',
		stickerTag: { en: 'INTERACTIVE', id: 'UNIK & INTERAKTIF' },
		accentColor: '#C91878',
		supportsVideoAddon: true,
		title: {
			en: 'Interactive Microsite / Brand Showcase',
			id: 'Microsite Interaktif / Showcase Brand',
		},
		format: {
			en: 'Custom Animated & Interactive Web Experience',
			id: 'Website Interaktif Penuh Animasi & Eksplorasi',
		},
		summary: {
			en: 'Standout interactive site with custom motion and clickable elements that make your brand memorable.',
			id: 'Website interaktif penuh karakter dengan animasi halus dan elemen yang bisa dijelajahi langsung.',
		},
		deliverables: [
			{ en: 'Custom interactive UI, motion & optional SFX', id: 'Elemen interaktif unik, animasi & SFX opsional' },
			{ en: 'Bespoke personality beyond stock templates', id: 'Tampilan orisinal, jauh dari template pasaran' },
			{ en: 'Tested smooth on mobile & desktop screens', id: 'Performa halus teruji di layar HP dan laptop' },
		],
	},
	{
		id: 'custom-website',
		category: 'web',
		artKey: 'custom-website',
		badge: 'WEB 05',
		stickerTag: { en: 'CUSTOM IDEA', id: 'BEBAS KONSEP' },
		accentColor: '#FFD426',
		supportsVideoAddon: true,
		title: {
			en: 'Custom Website Request',
			id: 'Website Kustom / Konsep Khusus',
		},
		format: {
			en: 'Your Own Request · Flexible Pages & Features',
			id: 'Konsep, Halaman & Fitur Bebas Sesuai Kebutuhan',
		},
		summary: {
			en: 'Have specific pages or features in mind? Share your goals and I will build around your brief.',
			id: 'Butuh struktur halaman atau fitur khusus? Sampaikan kebutuhanmu untuk dirancang sesuai brief.',
		},
		deliverables: [
			{ en: 'Describe what your site needs to accomplish', id: 'Ceritakan tujuan & fitur yang dibutuhkan' },
			{ en: 'Custom layout, fast load & mobile-ready', id: 'Desain kustom, ringan, & rapi di semua layar' },
			{ en: 'Flexible structure & clean code handoff', id: 'Struktur halaman fleksibel & kode siap pakai' },
		],
	},
];

export interface ExperienceItem {
	id: string;
	review: LocalizedText;
	role: LocalizedText;
	organization: string;
	location: string;
	date: string;
	badgeLabel: LocalizedText;
	cardImagePath?: string;
	cardImageFit?: 'cover' | 'contain';
	cardImageLabel?: LocalizedText;
	cardCornerLogoPath?: string;
	cardCornerLogoAlt?: string;
	cardCornerLogoShape?: 'circle' | 'pill';
	responsibilities: LocalizedText[];
}

export const EXPERIENCE_CARDS: ExperienceItem[] = [
	{
		id: 'afe-records',
		role: { en: 'Video Editor Intern', id: 'Magang Video Editor' },
		organization: 'PT Afe Perkasa Abadi (AFE Records)',
		location: 'South Jakarta, Indonesia',
		date: '2025',
		badgeLabel: { en: 'Commercial Music & TV Post-Production', id: 'Pascaproduksi Musik & Program TV' },
		cardImagePath: '/images/me/studio/exp-afe-darkroom.webp',
		cardImageFit: 'cover',
		cardImageLabel: { en: 'POST-PROD SUITE · SOUTH JAKARTA', id: 'RUANG EDITING · JAKARTA SELATAN' },
		cardCornerLogoPath: '/images/me/studio/logo-afe-corps.webp',
		cardCornerLogoAlt: 'AFE Corps logo',
		cardCornerLogoShape: 'circle',
		review: {
			en: 'Contributed to music video editing, TV rough cuts, and multi-cam podcast post-production.',
			id: 'Mengerjakan editing video musik, rough cut program TV, serta pascaproduksi podcast multi-kamera.',
		},
		responsibilities: [
			{
				en: 'Full post-production on "Giantkilling – Dunia Fantasi" MV: editing, lip-sync, & grading.',
				id: 'Pascaproduksi penuh MV "Giantkilling – Dunia Fantasi": editing, lip-sync, & color grading.',
			},
			{
				en: 'Assembled early cuts (rough cuts) for TV ("Di Luar Nurul"), 4-cam podcast ("Kong Nongkrong"), & vertical Reels.',
				id: 'Menyusun potongan awal (rough cut) program TV ("Di Luar Nurul"), podcast 4 kamera ("Kong Nongkrong"), & Reels.',
			},
			{
				en: 'Synced visual pacing tightly to musical rhythm with the director.',
				id: 'Menyelaraskan tempo gambar dengan ritme musik langsung bersama sutradara.',
			},
		],
	},
	{
		id: 'isi-padang-panjang',
		role: { en: 'B.A. Television and Film (Cum Laude)', id: 'Sarjana (S-1) Televisi & Film (Cum Laude)' },
		organization: 'Institut Seni Indonesia (ISI) Padang Panjang',
		location: 'Padang Panjang, Indonesia',
		date: '2022 – 2026',
		badgeLabel: { en: 'GPA 3.76 / 4.00 · Film Craft & Visual Storytelling', id: 'IPK 3,76 / 4,00 · Tata Bahasa Visual & Cerita' },
		cardImagePath: '/images/me/studio/exp-isi-wisuda.webp',
		cardImageFit: 'cover',
		cardImageLabel: { en: 'COMMENCEMENT · ISI PADANG PANJANG', id: 'WISUDA S.SN · ISI PADANG PANJANG' },
		review: {
			en: 'Cum Laude Film & TV graduate pairing cinema craft with code-driven motion & web tools.',
			id: 'Lulusan Cum Laude TV & Film yang memadukan sinematografi dengan motion berbasis kode & web.',
		},
		responsibilities: [
			{
				en: 'Studied montage rhythm, visual framing, cinematography, and multi-draft scripting.',
				id: 'Mendalami teknik montase, framing sinematografi, dan penulisan skenario film.',
			},
			{
				en: 'On-set credits: Screenwriter ("95% Chance to Live") & VT Operator ("HALTE +62").',
				id: 'Kredit produksi nyata: Penulis Naskah ("95% Chance to Live") & VT Operator ("HALTE +62").',
			},
			{
				en: 'Built interactive WebGL, Canvas 2D, and React motion graphics tools.',
				id: 'Mengembangkan animasi grafis (motion graphics) memakai WebGL, Canvas 2D, & React.',
			},
		],
	},
	{
		id: 'ish-telkom',
		role: { en: 'Data Validation Staff (RDS Project)', id: 'Staf Validasi Data (Proyek RDS)' },
		organization: 'PT Infomedia Solusi Humanika (ISH) · ATR/BPN Kota Jambi',
		location: 'Jambi, Indonesia',
		date: '2021',
		badgeLabel: { en: '100% Data Accuracy & Operational Discipline', id: 'Akurasi Data 100% & Disiplin Operasional' },
		cardImagePath: '/images/me/studio/exp-atrbpn-jambi.webp',
		cardImageFit: 'cover',
		cardImageLabel: { en: 'RDS DIGITIZATION · ATR/BPN JAMBI', id: 'PROYEK RDS · ATR/BPN JAMBI' },
		cardCornerLogoPath: '/images/me/exp-1.png',
		cardCornerLogoAlt: 'ISH & Telkom Indonesia logo',
		cardCornerLogoShape: 'pill',
		review: {
			en: 'Audited physical land certificates against digital records with 100% accuracy.',
			id: 'Memvalidasi arsip sertifikat tanah fisik ke sistem digital dengan akurasi 100%.',
		},
		responsibilities: [
			{
				en: 'Audited document completeness for the ATR/BPN Jambi digitization (RDS) project.',
				id: 'Memverifikasi kelengkapan dokumen arsip pada proyek digitalisasi ATR/BPN Kota Jambi.',
			},
			{
				en: 'Reconciled physical records against the central database with zero duplication.',
				id: 'Rekonsiliasi data fisik dan database pusat dengan akurasi 100% tanpa duplikasi.',
			},
			{
				en: 'Delivered daily progress reports and resolved data anomalies directly with the project manager.',
				id: 'Menyusun laporan progres harian serta menyelesaikan temuan anomali data langsung bersama manajer proyek.',
			},
		],
	},
];

export interface FilmCreditItem {
	year: string;
	title: string;
	role: LocalizedText;
	desc: LocalizedText;
	url: string;
	thumbPath?: string;
	thumbFit?: 'cover' | 'contain';
}

export const FILM_CREDITS: FilmCreditItem[] = [
	{
		year: '2025',
		title: 'Sigit Wardana – "Luka Tak Berdarah"',
		role: { en: 'Supporting Talent · Official Music Video (AFE Pictures)', id: 'Talent Pendukung · Video Musik Resmi (AFE Pictures)' },
		desc: {
			en: 'Stepped in front of the camera for Sigit Wardana’s commercial MV at Hotel Oria Jakarta, sharpening on-set camera blocking & shot continuity.',
			id: 'Tampil di depan kamera pada produksi MV resmi Sigit Wardana di Hotel Oria Jakarta, melatih kepekaan blocking kamera & kesinambungan gambar saat editing.',
		},
		url: 'https://www.youtube.com/watch?v=NVlzmhpmyWY',
		thumbPath: '/images/me/studio/credit-luka-tak-berdarah.webp',
		thumbFit: 'cover',
	},
	{
		year: '2024',
		title: '95% Chance to Live',
		role: { en: 'Screenwriter · Short Film (Drama / Thriller)', id: 'Penulis Naskah · Film Pendek (Drama / Thriller)' },
		desc: {
			en: 'Six-draft narrative exploring the psychological tension of a bank employee trapped inside a warehouse.',
			id: 'Naskah film pendek yang dikembangkan dalam 6 draf mengenai tekanan psikologis seorang pegawai bank yang terjebak di dalam gudang.',
		},
		url: 'https://bit.ly/4lstKmC',
		thumbPath: '/images/me/studio/credit-95-chance-poster.webp',
		thumbFit: 'contain',
	},
	{
		year: '2023',
		title: 'HALTE +62: Teka Teki Thukul',
		role: { en: 'Live Video Operator (VT Playback) · TV Talk Show', id: 'Operator Video Siaran (VT Playback) · Program Talkshow TV' },
		desc: {
			en: 'Operated live video cues (VT playback) during the TV show episode highlighting political art & activist-poet Widji Thukul.',
			id: 'Mengoperasikan tayangan video sisipan (VT playback) secara live saat produksi acara TV tentang karya penyair Widji Thukul.',
		},
		url: 'https://www.youtube.com/watch?v=zHv657K9ML8',
		thumbPath: '/images/me/studio/credit-halte62.webp',
		thumbFit: 'cover',
	},
];

export interface FieldArchivePhoto {
	id: string;
	imagePath: string;
	tag: LocalizedText;
	title: LocalizedText;
	caption: LocalizedText;
}

export const FIELD_ARCHIVE_PHOTOS: FieldArchivePhoto[] = [
	{
		id: 'multicam-podcast',
		imagePath: '/images/me/studio/gallery-multicam-podcast.webp',
		tag: { en: 'POST-PROD', id: 'PASCA-PROD' },
		title: { en: '4-Camera Podcast Assembly', id: 'Editing Podcast 4 Kamera' },
		caption: {
			en: 'Syncing & color-matching multi-cam episodes ("Kong Nongkrong") on Premiere Pro at AFE Records.',
			id: 'Menyelaraskan multi-kamera & warna episode podcast ("Kong Nongkrong") di Premiere Pro AFE Records.',
		},
	},
	{
		id: 'control-room-dslr',
		imagePath: '/images/me/studio/gallery-control-room-dslr.webp',
		tag: { en: 'TV STUDIO', id: 'STUDIO TV' },
		title: { en: 'Live Control Room Playback', id: 'Ruang Kendali Siaran TV' },
		caption: {
			en: 'Operating live VT cue playback & audio console coordination during campus TV show production.',
			id: 'Mengoperasikan cue VT playback & koordinasi konsol audio saat produksi program TV studio.',
		},
	},
	{
		id: 'mv-closeup-4k',
		imagePath: '/images/me/studio/gallery-mv-closeup-4k.webp',
		tag: { en: 'MV SET · 4K', id: 'SYUTING MV · 4K' },
		title: { en: 'On-Set Camera Presence', id: 'Pengalaman di Depan Kamera' },
		caption: {
			en: '4K frame from Sigit Wardana’s "Luka Tak Berdarah" MV, experiencing pacing & acting directly on set.',
			id: 'Cuplikan frame 4K dari MV "Luka Tak Berdarah" Sigit Wardana saat merasakan ritme akting & kamera langsung di set.',
		},
	},
	{
		id: 'wisuda-bench',
		imagePath: '/images/me/studio/gallery-wisuda-bench.webp',
		tag: { en: 'B.A. FILM', id: 'S.SN FILM' },
		title: { en: 'ISI Padang Panjang Graduate', id: 'Lulusan ISI Padang Panjang' },
		caption: {
			en: 'B.A. in Television & Film (Cum Laude, GPA 3.76) framed by the campus’s iconic Rumah Gadang roofs.',
			id: 'Sarjana Televisi & Film (Cum Laude, IPK 3,76) di halaman kampus ikonik ISI Padang Panjang.',
		},
	},
	{
		id: 'wisuda-toga',
		imagePath: '/images/me/studio/gallery-wisuda-toga.webp',
		tag: { en: 'GRADUATION', id: 'WISUDA 2026' },
		title: { en: 'Commencement Walk', id: 'Momen Kelulusan Resmi' },
		caption: {
			en: 'Four years of cinema grammar, screenwriting drafts, and production discipline completed in 2026.',
			id: 'Menuntaskan 4 tahun studi tata bahasa sinema, penulisan skenario, dan disiplin produksi film pada 2026.',
		},
	},
	{
		id: 'wisuda-diploma',
		imagePath: '/images/me/studio/gallery-wisuda-diploma.webp',
		tag: { en: 'CUM LAUDE', id: 'CUM LAUDE' },
		title: { en: 'S.Sn Degree Folder & Sash', id: 'Map Ijazah & Selempang S.Sn' },
		caption: {
			en: 'Formal academic foundation backing every storyboard, hook structure, and visual essay I craft.',
			id: 'Fondasi akademis yang menopang setiap penyusunan storyboard, struktur hook, dan esai visual.',
		},
	},
	{
		id: 'wisuda-books',
		imagePath: '/images/me/studio/gallery-wisuda-books.webp',
		tag: { en: 'FILM THEORY', id: 'TEORI VISUAL' },
		title: { en: 'Visual Methodologies & Scriptcraft', id: 'Riset Visual & Penulisan Naskah' },
		caption: {
			en: 'Between Gillian Rose’s Visual Methodologies and Syd Field’s Screenwriting: turning film theory into crisp cuts.',
			id: 'Antara buku Visual Methodologies & Foundations of Screenwriting: teori yang diterjemahkan langsung ke meja editing.',
		},
	},
];

export interface CertificateItem {
	title: LocalizedText;
	meta: LocalizedText;
	issuer: string;
}

export const CERTIFICATES: CertificateItem[] = [
	{
		title: { en: 'English Proficiency (TOEFL)', id: 'Kemampuan Bahasa Inggris (TOEFL)' },
		meta: { en: 'Score: 610', id: 'Skor: 610' },
		issuer: 'Brighten English',
	},
	{
		title: { en: 'Certified Developer: Generative AI', id: 'Certified Developer: Generative AI' },
		meta: { en: 'Cloud AI', id: 'Cloud AI' },
		issuer: 'Alibaba Cloud',
	},
	{
		title: { en: 'Certified Associate: System Operator', id: 'Certified Associate: System Operator' },
		meta: { en: '+ 9 Fundamentals Certs', id: '+ 9 Sertifikat Dasar' },
		issuer: 'Alibaba Cloud',
	},
	{
		title: { en: 'Backend Development Track', id: 'Program Backend Development' },
		meta: { en: '21 Courses Completed', id: '21 Kelas Selesai' },
		issuer: 'Codepolitan',
	},
	{
		title: { en: 'Short Film Screenplay Competition', id: 'Kompetisi Penulisan Skenario Film Pendek' },
		meta: { en: '2021 Participant Award', id: 'Peserta 2021' },
		issuer: 'Citra Film School',
	},
];

export interface WebProject {
	id: string;
	name: string;
	subtitle: LocalizedText;
	description: LocalizedText;
	imagePath: string;
	imageFit?: 'cover' | 'contain';
	imageBg?: string;
	customArtwork?: 'portfolio-site' | 'pixora-showcase' | 'igniter-showcase';
	isCurrentSite?: boolean;
	statusBadge?: LocalizedText;
	statusTone?: 'mint' | 'mustard' | 'coral' | 'cobalt' | 'cream';
	ctaLabel?: LocalizedText;
	url?: string;
	tags: string[];
}

export const WEB_PROJECTS: WebProject[] = [
	{
		id: 'kristianto-portfolio',
		name: 'Kristianto Portfolio',
		subtitle: {
			en: 'Interactive Film & Creative Web Studio',
			id: 'Website Portofolio Video & Web Interaktif',
		},
		description: {
			en: `This very website: built with tactile retro styling, interactive canvas patch cords, custom Web Audio SFX, bilingual switching, and a ${VIDEO_WORKS.length}-work video player.`,
			id: `Website yang sedang kamu kunjungi ini: dilengkapi kabel interaktif di bagian atas, lab suara Web Audio, sakelar dwibahasa EN/ID, serta pemutar ${VIDEO_WORKS.length} karya video.`,
		},
		imagePath: '',
		customArtwork: 'portfolio-site',
		isCurrentSite: true,
		url: '#hero',
		tags: ['React 19', 'TypeScript', 'Canvas Physics', 'Web Audio SFX'],
	},
	{
		id: 'igniter',
		name: 'IGNITER',
		subtitle: {
			en: 'Startup Pitching & Collaboration Platform',
			id: 'Platform Pitching Startup & Kolaborasi',
		},
		description: {
			en: 'Startup pitching platform with Next.js 15, Tailwind CSS, GitHub OAuth, and Sanity CMS curation.',
			id: 'Platform pitching startup berbasis Next.js 15, Tailwind CSS, login GitHub, dan Sanity CMS.',
		},
		imagePath: '/images/me/igniter/igniter-home.webp',
		customArtwork: 'igniter-showcase',
		url: 'https://igniter-theta.vercel.app/',
		tags: ['Next.js 15', 'TypeScript', 'Sanity CMS', 'Tailwind CSS'],
	},
	{
		id: 'objekta',
		name: 'Objekta',
		subtitle: {
			en: 'Modern National News Portal',
			id: 'Portal Berita Nasional Modern',
		},
		description: {
			en: 'Structured Indonesian newsroom featuring 60-second summaries, balanced fact-and-perspective views, and live market indicators built on Next.js 16 and Supabase.',
			id: 'Portal berita nasional modern dengan ringkasan Inti 60-Detik, pemisahan fakta dan sudut pandang, serta denyut pasar berbasis Next.js 16 dan Supabase.',
		},
		imagePath: '/images/me/objekta/objekta-home.webp',
		statusBadge: { en: 'IN DEV', id: 'DIKEMBANGKAN' },
		statusTone: 'cobalt',
		ctaLabel: { en: 'Preview Live Site', id: 'Lihat Pratinjau' },
		url: 'https://objekta-web.vercel.app/',
		tags: ['Next.js 16', 'Supabase', 'Editorial UI'],
	},
	{
		id: 'pixora',
		name: 'Pixora',
		subtitle: {
			en: 'Cross-Platform Movie Discovery App',
			id: 'Aplikasi Eksplorasi Film Lintas Platform',
		},
		description: {
			en: 'Mobile movie browser built with Expo, React Native, NativeWind, and Appwrite trending analytics.',
			id: 'Aplikasi eksplorasi film mobile berbasis Expo, React Native, NativeWind, dan analitik tren Appwrite.',
		},
		imagePath: '/images/me/pixora/pixora-home.webp',
		customArtwork: 'pixora-showcase',
		tags: ['React Native', 'Expo', 'TypeScript', 'Appwrite'],
	},
	{
		id: 'kristianto-v1',
		name: 'Portfolio V1',
		subtitle: {
			en: 'Previous 3D Isometric Portfolio (Archive)',
			id: 'Portofolio Lama 3D Isometrik (Arsip)',
		},
		description: {
			en: 'My earlier dark-mode developer portfolio featuring a 3D isometric workspace hero, kept online as a visual milestone before rebuilding into this studio desk site.',
			id: 'Versi portofolio lama bernuansa gelap dengan ilustrasi ruang kerja 3D isometrik, disimpan sebagai arsip evolusi desain sebelum beralih ke tampilan studio saat ini.',
		},
		imagePath: '/images/me/kristianto-v1/kristianto-v1-home.webp',
		imageFit: 'contain',
		imageBg: '#000000',
		statusBadge: { en: 'ARCHIVE V1', id: 'ARSIP V1' },
		statusTone: 'coral',
		ctaLabel: { en: 'Open Archive Site', id: 'Buka Arsip V1' },
		url: 'https://kristianto-dev.vercel.app/',
		tags: ['React', '3D Hero', 'Archive'],
	},
];

export const CREATIVE_TOOLS: { name: string; category: LocalizedText; logoKey: StackLogoId }[] = [
	{
		name: 'Adobe Premiere Pro',
		category: { en: 'Video Editing & Pacing', id: 'Editing Video & Ritme' },
		logoKey: 'premiere',
	},
	{
		name: 'Adobe After Effects',
		category: { en: 'Motion Graphics & Visual FX', id: 'Motion Graphics & Efek Visual' },
		logoKey: 'after-effects',
	},
	{
		name: 'DaVinci Resolve',
		category: { en: 'Editing, Fusion & Color', id: 'Editing, Fusion & Warna' },
		logoKey: 'davinci-resolve',
	},
	{
		name: 'CapCut',
		category: { en: 'Fast Vertical Edits (9:16)', id: 'Edit Cepat Vertikal (9:16)' },
		logoKey: 'capcut',
	},
	{
		name: 'Adobe Photoshop',
		category: { en: 'Thumbnails & Graphic Design', id: 'Thumbnail & Desain Grafis' },
		logoKey: 'photoshop',
	},
	{
		name: 'Remotion 4.0',
		category: { en: 'Code-Driven Video (React)', id: 'Video Berbasis Kode (React)' },
		logoKey: 'remotion',
	},
	{
		name: 'Canvas 2D & WebGL2',
		category: { en: '2D Animation & Shaders', id: 'Animasi 2D & Shader' },
		logoKey: 'canvas-webgl',
	},
	{
		name: 'Three.js',
		category: { en: '3D Web & Animated Scenes', id: 'Web 3D & Adegan Animasi' },
		logoKey: 'three',
	},
	{
		name: 'FFmpeg Audio/Video',
		category: { en: 'Audio Mixing & Final Export', id: 'Mixing Audio & Ekspor Final' },
		logoKey: 'ffmpeg',
	},
];

export const WEB_TECH_STACK: { name: string; sub: LocalizedText; logoKey: StackLogoId }[] = [
	{
		name: 'React',
		sub: { en: 'Interactive Web UI', id: 'Antarmuka Web Interaktif' },
		logoKey: 'react',
	},
	{
		name: 'Next.js',
		sub: { en: 'Fullstack Web Framework', id: 'Framework Web Fullstack' },
		logoKey: 'nextjs',
	},
	{
		name: 'TypeScript',
		sub: { en: 'Type-Safe JavaScript', id: 'JavaScript dengan Type-Safety' },
		logoKey: 'typescript',
	},
	{
		name: 'Node.js',
		sub: { en: 'Backend JS Runtime', id: 'Runtime Backend JavaScript' },
		logoKey: 'nodejs',
	},
	{
		name: 'Express.js',
		sub: { en: 'REST API Server', id: 'Server REST API' },
		logoKey: 'expressjs',
	},
	{
		name: 'PostgreSQL',
		sub: { en: 'Relational Database', id: 'Database Relasional SQL' },
		logoKey: 'postgresql',
	},
	{
		name: 'MongoDB',
		sub: { en: 'Document Database', id: 'Database Berbasis Dokumen' },
		logoKey: 'mongodb',
	},
	{
		name: 'Three.js',
		sub: { en: '3D Web Experiences', id: 'Pengalaman Web 3D' },
		logoKey: 'three',
	},
	{
		name: 'Python',
		sub: { en: 'Automation & Scripting', id: 'Otomasi & Skrip' },
		logoKey: 'python',
	},
	{
		name: 'Git',
		sub: { en: 'Version Control', id: 'Kontrol Versi Kode' },
		logoKey: 'git',
	},
];
