import { useCallback, useEffect, useMemo, useRef, useState, type DragEvent } from 'react';
import { useLanguage } from '../context/useLanguage';
import { useScrollLock } from '../utils/scrollLock';
import type {
	LocalizedText,
	VideoCategoryConfig,
	VideosCatalogFile,
	VideoWork,
} from '../data/portfolioData';

interface LocalAssetsList {
	videos: string[];
	thumbnails: string[];
}

const PROJECT_LABEL_PRESETS: readonly { badge: LocalizedText }[] = [
	{ badge: { en: 'Studio Original', id: 'Karya Studio' } },
	{ badge: { en: 'Editing Sample', id: 'Sampel Editing' } },
	{ badge: { en: 'Product Reel', id: 'Reel Produk' } },
	{ badge: { en: 'Commissioned Edit', id: 'Edit Pesanan' } },
];

function emptyLocalized(): LocalizedText {
	return { en: '', id: '' };
}

function createBlankVideo(nextIndex: number, defaultCategory: string): VideoWork {
	const num = String(nextIndex).padStart(2, '0');
	return {
		id: `new-video-${Date.now().toString(36)}`,
		badgeNumber: num,
		style: 'Custom Edit',
		styleTagline: { en: 'Short 1-line summary for card', id: 'Ringkasan singkat 1 baris untuk kartu' },
		renderTech: 'DaVinci Resolve · Motion',
		category: defaultCategory,
		language: 'EN',
		aspectRatio: '9:16',
		title: { en: 'New Portfolio Video', id: 'Video Portofolio Baru' },
		durationSeconds: 60,
		durationLabel: '01:00',
		resolution: '1080 × 1920 · 30fps',
		fileName: '',
		videoUrl: null,
		thumbnailPath: '/thumbnails/',
		subtitlePath: null,
		featured: false,
		projectBadge: { en: 'Editing Sample', id: 'Sampel Editing' },
		disclaimer: null,
		caseStudy: {
			hook: emptyLocalized(),
			storyAngle: emptyLocalized(),
			visualCraft: emptyLocalized(),
			audioDesign: emptyLocalized(),
			idealFor: emptyLocalized(),
		},
	};
}

const INPUT_CLS =
	'w-full px-3 py-2 rounded-lg border border-zinc-300 bg-white text-sm text-zinc-950 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-amber-400/50 focus:border-zinc-900 transition-colors';
const LABEL_CLS = 'block text-xs font-bold text-zinc-800 mb-1.5';

export default function LocalCatalogAdmin() {
	const { lang, t } = useLanguage();

	const [isOpen, setIsOpen] = useState(() => {
		if (typeof window === 'undefined') return false;
		return new URLSearchParams(window.location.search).get('admin') === '1';
	});
	const [view, setView] = useState<'gallery' | 'categories'>('gallery');
	const [catalog, setCatalog] = useState<VideosCatalogFile | null>(null);
	const [savedSnapshot, setSavedSnapshot] = useState('');
	const [assets, setAssets] = useState<LocalAssetsList>({ videos: [], thumbnails: [] });

	const [ratioFilter, setRatioFilter] = useState<'ALL' | '9:16' | '16:9'>('ALL');
	const [search, setSearch] = useState('');
	const [editingIdx, setEditingIdx] = useState<number | null>(null);
	const [editLang, setEditLang] = useState<'id' | 'en'>(lang);
	const [showThumbPicker, setShowThumbPicker] = useState(false);

	const [dragIdx, setDragIdx] = useState<number | null>(null);
	const [dropTargetIdx, setDropTargetIdx] = useState<number | null>(null);
	const didDragRef = useRef(false);

	const [saving, setSaving] = useState(false);
	const [notice, setNotice] = useState<{ kind: 'ok' | 'err'; text: string } | null>(null);

	useScrollLock(isOpen);

	const loadData = useCallback(async () => {
		try {
			const [catRes, assetsRes] = await Promise.all([
				fetch('/__studio-api/catalog'),
				fetch('/__studio-api/local-assets'),
			]);
			if (!catRes.ok) throw new Error(`HTTP ${catRes.status}`);
			const catJson = (await catRes.json()) as VideosCatalogFile;
			setCatalog(catJson);
			setSavedSnapshot(JSON.stringify(catJson));
			if (assetsRes.ok) {
				setAssets((await assetsRes.json()) as LocalAssetsList);
			}
			setNotice(null);
		} catch (err) {
			setNotice({
				kind: 'err',
				text: t({
					en: `Failed to load catalog: ${String(err)}`,
					id: `Gagal memuat katalog: ${String(err)}`,
				}),
			});
		}
	}, [t]);

	useEffect(() => {
		if (isOpen && !catalog) {
			void loadData();
		}
	}, [isOpen, catalog, loadData]);

	useEffect(() => {
		if (!isOpen) return;
		const onKeyDown = (e: KeyboardEvent) => {
			if (e.key !== 'Escape') return;
			if (editingIdx !== null) {
				setEditingIdx(null);
			} else {
				setIsOpen(false);
			}
		};
		window.addEventListener('keydown', onKeyDown);
		return () => window.removeEventListener('keydown', onKeyDown);
	}, [isOpen, editingIdx]);

	const isDirty = useMemo(() => {
		if (!catalog) return false;
		return JSON.stringify(catalog) !== savedSnapshot;
	}, [catalog, savedSnapshot]);

	const categoryById = useMemo(() => {
		const map = new Map<string, VideoCategoryConfig>();
		catalog?.categories.forEach((cat) => map.set(cat.id, cat));
		return map;
	}, [catalog]);

	const visibleItems = useMemo(() => {
		if (!catalog) return [];
		const q = search.trim().toLowerCase();
		return catalog.videos
			.map((video, index) => ({ video, index }))
			.filter(({ video }) => {
				if (ratioFilter !== 'ALL' && video.aspectRatio !== ratioFilter) return false;
				if (!q) return true;
				const catLabelEn = categoryById.get(video.category)?.label.en.toLowerCase() ?? '';
				const catLabelId = categoryById.get(video.category)?.label.id.toLowerCase() ?? '';
				return (
					video.id.toLowerCase().includes(q) ||
					video.title.en.toLowerCase().includes(q) ||
					video.title.id.toLowerCase().includes(q) ||
					video.style.toLowerCase().includes(q) ||
					catLabelEn.includes(q) ||
					catLabelId.includes(q)
				);
			});
	}, [catalog, ratioFilter, search, categoryById]);

	const canDragReorder = !search.trim();

	const activeVideo =
		editingIdx !== null && catalog ? (catalog.videos[editingIdx] ?? null) : null;

	const openEditorFor = (idx: number, openGallery = false) => {
		setEditLang(lang);
		setEditingIdx(idx);
		setShowThumbPicker(openGallery);
	};

	const updateActiveVideo = (updater: (prev: VideoWork) => VideoWork) => {
		if (editingIdx === null) return;
		setCatalog((prev) => {
			if (!prev || !prev.videos[editingIdx]) return prev;
			const nextVideos = [...prev.videos];
			nextVideos[editingIdx] = updater(nextVideos[editingIdx]);
			return { ...prev, videos: nextVideos };
		});
	};

	const reorderVideos = (fromIdx: number, toIdx: number) => {
		if (fromIdx === toIdx) return;
		setCatalog((prev) => {
			if (!prev) return prev;
			if (fromIdx < 0 || toIdx < 0 || fromIdx >= prev.videos.length || toIdx >= prev.videos.length) {
				return prev;
			}
			const next = [...prev.videos];
			const [moved] = next.splice(fromIdx, 1);
			next.splice(toIdx, 0, moved);
			return {
				...prev,
				videos: next.map((item, i) => ({
					...item,
					badgeNumber: String(i + 1).padStart(2, '0'),
				})),
			};
		});
		if (editingIdx === fromIdx) {
			setEditingIdx(toIdx);
		}
	};

	const handleDragStart = (idx: number, e: DragEvent<HTMLDivElement>) => {
		didDragRef.current = true;
		setDragIdx(idx);
		e.dataTransfer.effectAllowed = 'move';
		e.dataTransfer.setData('text/plain', String(idx));
	};

	const handleDropOnCard = (targetIdx: number, e: DragEvent<HTMLDivElement>) => {
		e.preventDefault();
		const sourceIdx = dragIdx ?? Number.parseInt(e.dataTransfer.getData('text/plain'), 10);
		if (!Number.isNaN(sourceIdx) && sourceIdx !== targetIdx) {
			reorderVideos(sourceIdx, targetIdx);
		}
		setDragIdx(null);
		setDropTargetIdx(null);
		window.setTimeout(() => {
			didDragRef.current = false;
		}, 0);
	};

	const handleAddVideo = () => {
		if (!catalog) return;
		const defaultCat = catalog.categories[0]?.id ?? 'editorial';
		const blank = createBlankVideo(1, defaultCat);
		setCatalog((prev) => {
			if (!prev) return prev;
			const nextVideos = [blank, ...prev.videos].map((item, i) => ({
				...item,
				badgeNumber: String(i + 1).padStart(2, '0'),
			}));
			return { ...prev, videos: nextVideos };
		});
		setView('gallery');
		setRatioFilter('ALL');
		setSearch('');
		setEditLang(lang);
		setEditingIdx(0);
		setShowThumbPicker(true);
	};

	const handleDeleteVideo = (idx: number) => {
		if (!catalog) return;
		const target = catalog.videos[idx];
		const displayTitle = target.title[lang] || target.title.en || target.title.id || target.id;
		const confirmMsg = t({
			en: `Delete video "${displayTitle}"?`,
			id: `Hapus video "${displayTitle}"?`,
		});
		if (!window.confirm(confirmMsg)) return;
		const nextVideos = catalog.videos
			.filter((_, i) => i !== idx)
			.map((item, i) => ({
				...item,
				badgeNumber: String(i + 1).padStart(2, '0'),
			}));
		setCatalog({ ...catalog, videos: nextVideos });
		if (editingIdx === idx) {
			setEditingIdx(null);
		} else if (editingIdx !== null && editingIdx > idx) {
			setEditingIdx(editingIdx - 1);
		}
	};

	const handleAddCategory = () => {
		setCatalog((prev) => {
			if (!prev) return prev;
			const newCat: VideoCategoryConfig = {
				id: `category-${prev.categories.length + 1}`,
				label: { en: 'New Category', id: 'Kategori Baru' },
				dotColor: '#F59E0B',
			};
			return { ...prev, categories: [...prev.categories, newCat] };
		});
	};

	const moveCategory = (idx: number, dir: -1 | 1) => {
		const target = idx + dir;
		setCatalog((prev) => {
			if (!prev || target < 0 || target >= prev.categories.length) return prev;
			const next = [...prev.categories];
			[next[idx], next[target]] = [next[target], next[idx]];
			return { ...prev, categories: next };
		});
	};

	const handleDeleteCategory = (idx: number) => {
		if (!catalog) return;
		const target = catalog.categories[idx];
		const labelText = target.label[lang] || target.label.en || target.label.id;
		const usedCount = catalog.videos.filter((v) => v.category === target.id).length;
		if (usedCount > 0) {
			window.alert(
				t({
					en: `Category "${labelText}" is still used by ${usedCount} video(s). Move those videos to another category first.`,
					id: `Kategori "${labelText}" masih dipakai oleh ${usedCount} video. Pindahkan dulu videonya ke kategori lain.`,
				})
			);
			return;
		}
		if (
			!window.confirm(
				t({
					en: `Delete category "${labelText}"?`,
					id: `Hapus kategori "${labelText}"?`,
				})
			)
		) {
			return;
		}
		setCatalog({
			...catalog,
			categories: catalog.categories.filter((_, i) => i !== idx),
		});
	};

	const handleSave = async () => {
		if (!catalog) return;
		const normalized: VideosCatalogFile = {
			...catalog,
			videos: catalog.videos.map((item, i) => ({
				...item,
				badgeNumber: String(i + 1).padStart(2, '0'),
			})),
		};
		setSaving(true);
		setNotice(null);
		try {
			const res = await fetch('/__studio-api/catalog', {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify(normalized),
			});
			const body = (await res.json()) as { ok?: boolean; count?: number; error?: string };
			if (!res.ok || !body.ok) throw new Error(body.error || `HTTP ${res.status}`);
			setCatalog(normalized);
			setSavedSnapshot(JSON.stringify(normalized));
			const count = body.count ?? normalized.videos.length;
			setNotice({
				kind: 'ok',
				text: t({
					en: `Saved! ${count} videos & ${normalized.categories.length} categories written to catalog.`,
					id: `Tersimpan! ${count} video & ${normalized.categories.length} kategori sudah ditulis ke katalog.`,
				}),
			});
		} catch (err) {
			setNotice({
				kind: 'err',
				text: t({
					en: `Failed to save: ${String(err)}`,
					id: `Gagal menyimpan: ${String(err)}`,
				}),
			});
		} finally {
			setSaving(false);
		}
	};

	if (!isOpen) {
		return (
			<button
				type='button'
				onClick={() => setIsOpen(true)}
				className='fixed bottom-3 right-3 z-[95] px-3.5 py-2 rounded-lg border-2 border-zinc-950 bg-[#FFD426] hover:bg-[#F5C518] text-zinc-950 font-sans text-xs font-extrabold shadow-[3px_3px_0_#070809] cursor-pointer transition-all hover:-translate-y-0.5'
				title={t({
					en: 'Local Video Manager (never included in live website)',
					id: 'Pengelola Video Lokal (tidak pernah muncul di website live)',
				})}
			>
				{t({ en: 'DEV · Manage Videos', id: 'DEV · Kelola Video' })}
			</button>
		);
	}

	return (
		<div
			role='dialog'
			aria-modal='true'
			className='fixed inset-0 z-[200] bg-black/80 backdrop-blur-sm p-2 sm:p-4 flex items-center justify-center overflow-hidden overscroll-none'
		>
			<div className='relative w-full max-w-6xl h-[92dvh] bg-[#E7E2D8] text-zinc-950 border-2 border-zinc-950 rounded-2xl shadow-2xl flex flex-col overflow-hidden font-sans'>
				{/* Dark High-Contrast Top Bar */}
				<header className='shrink-0 px-4 sm:px-6 py-3 bg-[#14181F] text-white border-b-2 border-zinc-950 flex flex-wrap items-center justify-between gap-3'>
					<div className='flex flex-wrap items-center gap-2.5'>
						<h2 className='font-display font-extrabold text-base sm:text-lg text-white tracking-tight'>
							{t({ en: 'Manage Video Portfolio', id: 'Kelola Video Portfolio' })}
						</h2>
						{isDirty ? (
							<span className='inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-amber-400 text-zinc-950 text-[11px] font-extrabold'>
								<span className='size-1.5 rounded-full bg-zinc-950 animate-pulse' />
								{t({ en: 'Local · Unsaved Changes', id: 'Lokal · Belum Disimpan' })}
							</span>
						) : (
							catalog && (
								<span className='inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-400/35 text-[11px] font-bold text-emerald-200'>
									<span className='size-1.5 rounded-full bg-emerald-400' />
									{t({ en: 'Local · All Saved', id: 'Lokal · Tersimpan' })}
								</span>
							)
						)}
					</div>

					<div className='flex flex-wrap items-center gap-2'>
						{/* Segmented View Switcher */}
						<div className='inline-flex rounded-lg bg-zinc-900 p-1 border border-zinc-700'>
							<button
								type='button'
								onClick={() => setView('gallery')}
								className={`px-3 py-1 rounded-md text-xs font-bold cursor-pointer transition-colors ${
									view === 'gallery'
										? 'bg-white text-zinc-950 shadow-xs'
										: 'text-zinc-300 hover:text-white'
								}`}
							>
								{t({
									en: `Videos (${catalog?.videos.length ?? 0})`,
									id: `Galeri Video (${catalog?.videos.length ?? 0})`,
								})}
							</button>
							<button
								type='button'
								onClick={() => setView('categories')}
								className={`px-3 py-1 rounded-md text-xs font-bold cursor-pointer transition-colors ${
									view === 'categories'
										? 'bg-white text-zinc-950 shadow-xs'
										: 'text-zinc-300 hover:text-white'
								}`}
							>
								{t({
									en: `Categories (${catalog?.categories.length ?? 0})`,
									id: `Kategori (${catalog?.categories.length ?? 0})`,
								})}
							</button>
						</div>

						<button
							type='button'
							onClick={handleAddVideo}
							className='px-3.5 py-1.5 rounded-lg bg-[#FFD426] hover:bg-[#F5C518] text-zinc-950 border border-amber-200 text-xs font-extrabold cursor-pointer transition-colors'
						>
							{t({ en: '+ Add Video', id: '+ Tambah Video' })}
						</button>

						<button
							type='button'
							disabled={saving || !catalog}
							onClick={handleSave}
							className={`px-3.5 py-1.5 rounded-lg text-xs font-extrabold border cursor-pointer transition-colors disabled:opacity-50 ${
								isDirty
									? 'bg-emerald-400 hover:bg-emerald-300 text-zinc-950 border-emerald-200 shadow-sm'
									: 'bg-zinc-900 hover:bg-zinc-800 text-zinc-300 border-zinc-700'
							}`}
						>
							{saving
								? t({ en: 'Saving...', id: 'Menyimpan...' })
								: isDirty
									? t({ en: 'Save Changes', id: 'Simpan Perubahan' })
									: t({ en: 'Saved ✓', id: 'Tersimpan ✓' })}
						</button>

						<button
							type='button'
							onClick={() => void loadData()}
							className='px-2.5 py-1.5 rounded-lg bg-transparent hover:bg-zinc-800 text-zinc-300 hover:text-white border border-zinc-700 text-xs font-semibold cursor-pointer transition-colors'
							title={t({ en: 'Reload from disk', id: 'Muat ulang dari disk' })}
						>
							↻ {t({ en: 'Reload', id: 'Muat Ulang' })}
						</button>

						<button
							type='button'
							onClick={() => setIsOpen(false)}
							className='inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white border border-white/20 text-xs font-bold cursor-pointer transition-colors'
						>
							<span aria-hidden='true'>✕</span>
							{t({ en: 'Close', id: 'Tutup' })}
						</button>
					</div>
				</header>

				{notice && (
					<div
						className={`shrink-0 px-6 py-2.5 text-xs font-bold border-b-2 flex items-center justify-between gap-3 ${
							notice.kind === 'ok'
								? 'bg-emerald-100 text-emerald-950 border-emerald-400'
								: 'bg-red-100 text-red-950 border-red-400'
						}`}
					>
						<span>{notice.text}</span>
						<button
							type='button'
							onClick={() => setNotice(null)}
							className='px-2 py-0.5 rounded bg-black/10 hover:bg-black/20 text-[11px] cursor-pointer'
						>
							×
						</button>
					</div>
				)}

				{!catalog ? (
					<div className='p-10 text-sm font-semibold text-zinc-700'>
						{t({ en: 'Loading video catalog...', id: 'Memuat katalog video...' })}
					</div>
				) : view === 'categories' ? (
					/* CATEGORIES VIEW */
					<div className='flex-1 overflow-y-auto overscroll-contain p-5 sm:p-7 max-w-4xl mx-auto w-full space-y-4'>
						<div className='p-4 rounded-xl bg-white border border-zinc-300 shadow-xs flex flex-wrap items-center justify-between gap-3'>
							<div>
								<h3 className='font-display font-extrabold text-base text-zinc-950'>
									{t({ en: 'Video Style Categories', id: 'Kategori Gaya Video' })}
								</h3>
								<p className='text-xs text-zinc-600 mt-0.5'>
									{t({
										en: 'Edit category tab names, dot colors, or display order.',
										id: 'Ubah nama tab filter kategori, warna titik, atau urutannya.',
									})}
								</p>
							</div>
							<button
								type='button'
								onClick={handleAddCategory}
								className='px-3.5 py-2 rounded-lg bg-[#FFD426] hover:bg-[#F5C518] border-2 border-zinc-950 text-zinc-950 text-xs font-extrabold cursor-pointer'
							>
								{t({ en: '+ Add Category', id: '+ Tambah Kategori' })}
							</button>
						</div>

						<div className='space-y-3'>
							{catalog.categories.map((cat, idx) => {
								const usedCount = catalog.videos.filter((v) => v.category === cat.id).length;
								return (
									<div
										key={`${cat.id}-${idx}`}
										className='p-4 bg-white border border-zinc-300 rounded-xl shadow-xs space-y-3'
									>
										<div className='flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-zinc-200'>
											<div className='inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-100 border border-zinc-300'>
												<span
													className='size-2.5 rounded-full border border-zinc-900'
													style={{ backgroundColor: cat.dotColor }}
												/>
												<span className='text-xs font-extrabold text-zinc-900'>
													{cat.label[lang] || cat.label.en || cat.label.id}
												</span>
											</div>
											<span className='text-xs font-mono font-bold text-zinc-600'>
												{t({
													en: `${usedCount} video(s)`,
													id: `${usedCount} video`,
												})}
											</span>
										</div>

										<div className='grid grid-cols-1 md:grid-cols-12 gap-3 items-end'>
											<div className='md:col-span-4'>
												<label className={LABEL_CLS}>
													{t({ en: 'Category Name (Indonesian)', id: 'Nama Kategori (Indonesia)' })}
												</label>
												<input
													type='text'
													value={cat.label.id}
													onChange={(e) =>
														setCatalog((prev) =>
															prev
																? {
																		...prev,
																		categories: prev.categories.map((c, i) =>
																			i === idx
																				? { ...c, label: { ...c.label, id: e.target.value } }
																				: c
																		),
																	}
																: prev
														)
													}
													className={INPUT_CLS}
												/>
											</div>
											<div className='md:col-span-4'>
												<label className={LABEL_CLS}>
													{t({ en: 'Category Name (English)', id: 'Nama Kategori (English)' })}
												</label>
												<input
													type='text'
													value={cat.label.en}
													onChange={(e) =>
														setCatalog((prev) =>
															prev
																? {
																		...prev,
																		categories: prev.categories.map((c, i) =>
																			i === idx
																				? { ...c, label: { ...c.label, en: e.target.value } }
																				: c
																		),
																	}
																: prev
														)
													}
													className={INPUT_CLS}
												/>
											</div>
											<div className='md:col-span-1'>
												<label className={LABEL_CLS}>
													{t({ en: 'Color', id: 'Warna' })}
												</label>
												<input
													type='color'
													value={cat.dotColor}
													onChange={(e) =>
														setCatalog((prev) =>
															prev
																? {
																		...prev,
																		categories: prev.categories.map((c, i) =>
																			i === idx ? { ...c, dotColor: e.target.value } : c
																		),
																	}
																: prev
														)
													}
													className='w-full h-[38px] p-1 bg-white border border-zinc-300 rounded-lg cursor-pointer'
												/>
											</div>
											<div className='md:col-span-3 flex items-center justify-end gap-1.5'>
												<button
													type='button'
													disabled={idx === 0}
													onClick={() => moveCategory(idx, -1)}
													className='px-2.5 py-2 bg-zinc-100 hover:bg-zinc-200 border border-zinc-300 rounded-lg text-xs font-extrabold cursor-pointer disabled:opacity-35'
													title={t({ en: 'Move up', id: 'Geser ke atas' })}
												>
													↑
												</button>
												<button
													type='button'
													disabled={idx === catalog.categories.length - 1}
													onClick={() => moveCategory(idx, 1)}
													className='px-2.5 py-2 bg-zinc-100 hover:bg-zinc-200 border border-zinc-300 rounded-lg text-xs font-extrabold cursor-pointer disabled:opacity-35'
													title={t({ en: 'Move down', id: 'Geser ke bawah' })}
												>
													↓
												</button>
												<button
													type='button'
													onClick={() => handleDeleteCategory(idx)}
													className='px-3 py-2 bg-white hover:bg-red-50 text-red-700 border border-red-300 rounded-lg text-xs font-bold cursor-pointer'
												>
													{t({ en: 'Delete', id: 'Hapus' })}
												</button>
											</div>
										</div>
									</div>
								);
							})}
						</div>
					</div>
				) : (
					/* GALLERY GRID VIEW */
					<div className='flex-1 min-h-0 flex flex-col'>
						{/* Crisp Sub-Toolbar */}
						<div className='shrink-0 px-4 sm:px-6 py-3 bg-[#F4F0E8] border-b border-zinc-300 flex flex-wrap items-center justify-between gap-3'>
							<div className='flex flex-wrap items-center gap-1.5'>
								{(
									[
										{
											val: 'ALL',
											label: t({
												en: `All (${catalog.videos.length})`,
												id: `Semua (${catalog.videos.length})`,
											}),
										},
										{
											val: '9:16',
											label: `Reels (${catalog.videos.filter((v) => v.aspectRatio === '9:16').length})`,
										},
										{
											val: '16:9',
											label: `YouTube (${catalog.videos.filter((v) => v.aspectRatio === '16:9').length})`,
										},
									] as const
								).map((tabItem) => (
									<button
										key={tabItem.val}
										type='button'
										onClick={() => setRatioFilter(tabItem.val)}
										className={`px-3.5 py-1.5 rounded-lg text-xs font-bold border transition-colors cursor-pointer ${
											ratioFilter === tabItem.val
												? 'bg-zinc-950 text-white border-zinc-950 shadow-xs'
												: 'bg-white border-zinc-300 text-zinc-800 hover:border-zinc-500'
										}`}
									>
										{tabItem.label}
									</button>
								))}
							</div>

							<div className='flex flex-wrap items-center gap-2.5 flex-1 justify-end'>
								<span className='hidden xl:inline-flex items-center px-2.5 py-1 rounded-md bg-white/80 border border-zinc-300 text-[11px] font-medium text-zinc-600'>
									{canDragReorder
										? t({
												en: 'Drag any card or use arrows to reorder · Click card to edit',
												id: 'Tarik kartu atau klik panah untuk urutkan · Klik kartu untuk edit',
											})
										: t({
												en: 'Clear search text to drag-reorder cards',
												id: 'Kosongkan pencarian teks untuk mengurutkan kartu',
											})}
								</span>
								<div className='relative w-full sm:w-64'>
									<input
										type='text'
										value={search}
										onChange={(e) => setSearch(e.target.value)}
										placeholder={t({ en: 'Search title or category...', id: 'Cari judul atau kategori...' })}
										className='w-full px-3 py-1.5 pr-8 rounded-lg bg-white border border-zinc-300 text-xs font-medium text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:border-zinc-900'
									/>
									{search && (
										<button
											type='button'
											onClick={() => setSearch('')}
											className='absolute right-2 top-1/2 -translate-y-1/2 px-1.5 py-0.5 rounded bg-zinc-200 hover:bg-zinc-300 text-zinc-800 text-[11px] font-bold cursor-pointer'
											aria-label='Clear search'
										>
											×
										</button>
									)}
								</div>
							</div>
						</div>

						{/* Visual Card Grid on Stone Canvas */}
						<div className='flex-1 overflow-y-auto overscroll-contain p-4 sm:p-6'>
							{visibleItems.length === 0 ? (
								<div className='max-w-md mx-auto my-12 p-6 rounded-xl bg-white border border-zinc-300 text-center space-y-2'>
									<p className='text-sm font-bold text-zinc-800'>
										{t({
											en: 'No videos match your filter or search.',
											id: 'Tidak ada video yang cocok dengan filter atau pencarian ini.',
										})}
									</p>
									<button
										type='button'
										onClick={() => {
											setRatioFilter('ALL');
											setSearch('');
										}}
										className='px-3 py-1.5 rounded-lg bg-zinc-900 text-white text-xs font-bold cursor-pointer'
									>
										{t({ en: 'Reset Filters', id: 'Reset Filter' })}
									</button>
								</div>
							) : (
								<div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4'>
									{visibleItems.map(({ video, index }, visiblePos) => {
										const isBeingEdited = editingIdx === index;
										const isDraggingThis = dragIdx === index;
										const isDropTarget = dropTargetIdx === index && dragIdx !== index;
										const prevVisible = visiblePos > 0 ? visibleItems[visiblePos - 1] : null;
										const nextVisible =
											visiblePos < visibleItems.length - 1 ? visibleItems[visiblePos + 1] : null;
										const cat = categoryById.get(video.category);
										const cardTitle = video.title[lang] || video.title.en || video.title.id || video.id;
										const cardSummary = video.styleTagline[lang] || video.styleTagline.en || video.styleTagline.id;
										const projectLabel =
											video.projectBadge?.[lang] ||
											video.projectBadge?.en ||
											video.projectBadge?.id ||
											t({ en: 'Editing Sample', id: 'Sampel Editing' });

										return (
											<div
												key={`${video.id}-${index}`}
												draggable={canDragReorder}
												onDragStart={(e) => handleDragStart(index, e)}
												onDragOver={(e) => {
													if (!canDragReorder) return;
													e.preventDefault();
													e.dataTransfer.dropEffect = 'move';
													if (dropTargetIdx !== index) setDropTargetIdx(index);
												}}
												onDragLeave={() => {
													if (dropTargetIdx === index) setDropTargetIdx(null);
												}}
												onDrop={(e) => handleDropOnCard(index, e)}
												onDragEnd={() => {
													setDragIdx(null);
													setDropTargetIdx(null);
													window.setTimeout(() => {
														didDragRef.current = false;
													}, 0);
												}}
												onClick={() => {
													if (didDragRef.current) return;
													openEditorFor(index, false);
												}}
												className={`group rounded-xl bg-white border transition-all overflow-hidden flex flex-col select-none ${
													canDragReorder ? 'cursor-grab active:cursor-grabbing' : 'cursor-pointer'
												} ${
													isDraggingThis
														? 'opacity-45 scale-[0.98] border-zinc-400'
														: isDropTarget
															? 'ring-2 ring-amber-400 border-amber-500 scale-[0.98] shadow-md'
															: isBeingEdited
																? 'ring-2 ring-amber-400 border-zinc-950 shadow-md'
																: 'border-zinc-300 hover:border-zinc-900 shadow-xs hover:shadow-md'
												}`}
											>
												{/* Clean Visual Media Thumbnail */}
												<div className='relative aspect-video bg-zinc-950 overflow-hidden flex items-center justify-center'>
													{video.aspectRatio === '9:16' ? (
														<div className='h-full aspect-[9/16] overflow-hidden border-x border-white/15 bg-black'>
															<img
																src={video.thumbnailPath}
																alt={cardTitle}
																draggable={false}
																className='w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300 pointer-events-none'
															/>
														</div>
													) : (
														<img
															src={video.thumbnailPath}
															alt={cardTitle}
															draggable={false}
															className='w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300 pointer-events-none'
														/>
													)}
													<div className='pointer-events-none absolute inset-x-0 top-0 h-10 bg-gradient-to-b from-black/55 to-transparent' />
													<div className='pointer-events-none absolute inset-x-0 bottom-0 h-9 bg-gradient-to-t from-black/60 to-transparent' />

													<div className='absolute top-2 left-2 flex items-center gap-1'>
														<span className='px-2 py-0.5 rounded-md bg-zinc-950/90 text-[#FFD426] font-mono text-[11px] font-extrabold'>
															#{String(index + 1).padStart(2, '0')}
														</span>
														{canDragReorder && (
															<span
																className='px-1.5 py-0.5 rounded-md bg-zinc-950/75 text-zinc-200 font-mono text-[10px] font-bold'
																title={t({ en: 'Drag anywhere on card to reorder', id: 'Tarik di bagian mana saja untuk urutkan' })}
															>
																⋮⋮
															</span>
														)}
													</div>

													<span className='absolute bottom-2 right-2 px-1.5 py-0.5 rounded bg-zinc-950/85 text-white font-mono text-[10px] font-bold'>
														{video.durationLabel}
													</span>
												</div>

												{/* Scannable Card Body */}
												<div className='p-3.5 flex-1 flex flex-col justify-between gap-2 bg-white'>
													<div className='space-y-1.5'>
														<div className='flex items-center justify-between gap-2'>
															<span className='inline-flex items-center gap-1.5 text-[11px] font-bold text-zinc-700 min-w-0'>
																<span
																	className='size-2 rounded-full shrink-0 border border-zinc-900/30'
																	style={{ backgroundColor: cat?.dotColor ?? '#F59E0B' }}
																/>
																<span className='truncate'>
																	{cat?.label[lang] || cat?.label.en || video.category}
																</span>
															</span>
															<span className='shrink-0 px-1.5 py-0.5 rounded bg-zinc-100 border border-zinc-200 font-mono text-[10px] font-bold text-zinc-700'>
																{video.aspectRatio === '9:16' ? 'Reels' : 'YT'} · {video.language}
															</span>
														</div>

														<h3 className='font-display font-extrabold text-sm text-zinc-950 leading-snug line-clamp-2'>
															{cardTitle}
														</h3>

														<p className='text-xs text-zinc-600 leading-snug line-clamp-1'>
															{cardSummary}
														</p>
													</div>
												</div>

												{/* Clean Action Footer (No Delete Button Outside) */}
												<div
													className='px-3 py-2 bg-[#F7F4ED] border-t border-zinc-200 flex items-center justify-between gap-2'
													onClick={(e) => e.stopPropagation()}
												>
													<div className='flex items-center gap-1'>
														<button
															type='button'
															disabled={!canDragReorder || !prevVisible}
															onClick={() => prevVisible && reorderVideos(index, prevVisible.index)}
															className='px-2 py-1 rounded-md bg-white hover:bg-zinc-200 border border-zinc-300 text-zinc-900 text-xs font-extrabold cursor-pointer disabled:opacity-35 disabled:cursor-not-allowed'
															title={t({ en: 'Move earlier', id: 'Geser ke kiri/atas' })}
														>
															←
														</button>
														<button
															type='button'
															disabled={!canDragReorder || !nextVisible}
															onClick={() => nextVisible && reorderVideos(index, nextVisible.index)}
															className='px-2 py-1 rounded-md bg-white hover:bg-zinc-200 border border-zinc-300 text-zinc-900 text-xs font-extrabold cursor-pointer disabled:opacity-35 disabled:cursor-not-allowed'
															title={t({ en: 'Move later', id: 'Geser ke kanan/bawah' })}
														>
															→
														</button>
													</div>

													<div className='flex items-center gap-2 min-w-0'>
														<span className='hidden sm:inline-block truncate max-w-[110px] text-[10px] font-bold uppercase tracking-wide text-zinc-500'>
															{projectLabel}
														</span>
														<button
															type='button'
															onClick={() => openEditorFor(index, false)}
															className='shrink-0 px-3 py-1 rounded-md bg-zinc-950 hover:bg-zinc-800 text-white text-xs font-bold cursor-pointer'
														>
															{t({ en: 'Edit', id: 'Edit' })}
														</button>
													</div>
												</div>
											</div>
										);
									})}
								</div>
							)}
						</div>
					</div>
				)}

				{/* SLIDE-OVER DRAWER EDITOR */}
				{activeVideo && editingIdx !== null && (
					<div
						className='absolute inset-0 z-30 bg-zinc-950/65 backdrop-blur-[2px] flex justify-end'
						onClick={() => setEditingIdx(null)}
					>
						<aside
							className='w-full max-w-xl h-full bg-[#EFECE5] border-l-2 border-zinc-950 shadow-2xl flex flex-col overflow-hidden'
							onClick={(e) => e.stopPropagation()}
						>
							{/* Dark Drawer Header */}
							<div className='shrink-0 px-5 py-3.5 bg-[#14181F] text-white border-b-2 border-zinc-950 flex items-center justify-between gap-3'>
								<div className='min-w-0'>
									<p className='text-[11px] font-mono font-bold uppercase tracking-wider text-amber-300'>
										{t({
											en: `Editing Video #${String(editingIdx + 1).padStart(2, '0')}`,
											id: `Edit Video #${String(editingIdx + 1).padStart(2, '0')}`,
										})}
									</p>
									<h3 className='font-display font-extrabold text-base text-white truncate'>
										{activeVideo.title[lang] || activeVideo.title.en || activeVideo.title.id || activeVideo.id}
									</h3>
								</div>
								<button
									type='button'
									onClick={() => setEditingIdx(null)}
									aria-label={t({ en: 'Close editor', id: 'Tutup editor' })}
									className='shrink-0 inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white border border-white/20 text-xs font-bold cursor-pointer transition-colors'
								>
									<span aria-hidden='true'>✕</span>
									{t({ en: 'Close', id: 'Tutup' })}
								</button>
							</div>

							<div className='flex-1 overflow-y-auto overscroll-contain p-4 sm:p-5 space-y-4'>
								{/* Section 1: Thumbnail & Video Source */}
								<section className='rounded-xl bg-white border border-zinc-300 overflow-hidden shadow-xs'>
									<div className='px-4 py-2.5 bg-[#F7F4ED] border-b border-zinc-200 flex items-center justify-between gap-2'>
										<span className='text-xs font-extrabold uppercase tracking-wider text-zinc-800'>
											{t({ en: '1. Thumbnail & Video Source', id: '1. Thumbnail & Sumber Video' })}
										</span>
										<span className='text-[11px] font-mono font-bold text-zinc-600'>
											{activeVideo.aspectRatio === '9:16' ? 'Reels' : 'YouTube'}
										</span>
									</div>
									<div className='p-4 space-y-4'>
										<div className='flex items-center gap-4'>
											<div className='w-32 aspect-video rounded-lg border border-zinc-300 bg-zinc-950 overflow-hidden shrink-0 flex items-center justify-center'>
												<img
													src={activeVideo.thumbnailPath}
													alt=''
													className={
														activeVideo.aspectRatio === '9:16'
															? 'h-full aspect-[9/16] object-cover border-x border-white/15'
															: 'w-full h-full object-cover'
													}
												/>
											</div>
											<div className='flex-1 min-w-0 space-y-2'>
												<div className='flex items-center justify-between gap-2'>
													<span className='text-xs font-bold text-zinc-800'>
														{t({ en: 'Poster Thumbnail', id: 'Thumbnail Poster' })}
													</span>
													<button
														type='button'
														onClick={() => setShowThumbPicker((s) => !s)}
														className='px-2.5 py-1 rounded-md bg-[#FFD426] hover:bg-[#F5C518] border border-zinc-950 text-zinc-950 text-xs font-extrabold cursor-pointer'
													>
														{showThumbPicker
															? t({ en: 'Close Gallery', id: 'Tutup Galeri' })
															: t({ en: 'Pick from Gallery', id: 'Pilih dari Galeri' })}
													</button>
												</div>
												<input
													type='text'
													value={activeVideo.thumbnailPath}
													onChange={(e) =>
														updateActiveVideo((v) => ({ ...v, thumbnailPath: e.target.value }))
													}
													placeholder='/thumbnails/file-name.webp'
													className={`${INPUT_CLS} py-1.5 text-xs font-mono`}
												/>
											</div>
										</div>

										{showThumbPicker && assets.thumbnails.length > 0 && (
											<div className='p-2.5 rounded-lg bg-zinc-100 border border-zinc-300 grid grid-cols-4 sm:grid-cols-5 gap-2 max-h-48 overflow-y-auto'>
												{assets.thumbnails.map((thumbPath) => {
													const isSelected = activeVideo.thumbnailPath === thumbPath;
													return (
														<button
															key={thumbPath}
															type='button'
															onClick={() => {
																updateActiveVideo((v) => ({ ...v, thumbnailPath: thumbPath }));
																setShowThumbPicker(false);
															}}
															className={`relative aspect-video rounded-md overflow-hidden border-2 bg-zinc-950 cursor-pointer ${
																isSelected
																	? 'border-amber-500 ring-2 ring-amber-400'
																	: 'border-zinc-300 hover:border-zinc-900'
															}`}
															title={thumbPath}
														>
															<img src={thumbPath} alt='' className='w-full h-full object-contain' />
														</button>
													);
												})}
											</div>
										)}

										<div>
											<label className={LABEL_CLS}>
												{t({
													en: 'Video File Name (or paste Vercel Blob / YouTube URL)',
													id: 'Nama File Video (atau tempel URL Vercel Blob / YouTube)',
												})}
											</label>
											<input
												type='text'
												list='gallery-video-files'
												value={activeVideo.videoUrl || activeVideo.fileName}
												onChange={(e) => {
													const val = e.target.value;
													const isFullUrl = /^https?:\/\//i.test(val.trim());
													updateActiveVideo((v) =>
														isFullUrl
															? { ...v, videoUrl: val.trim() }
															: { ...v, fileName: val.trim(), videoUrl: null }
													);
												}}
												placeholder={t({
													en: 'video-name.mp4 or https://...',
													id: 'nama-video.mp4 atau https://...',
												})}
												className={`${INPUT_CLS} font-mono text-xs`}
											/>
										</div>
									</div>
								</section>

								{/* Section 2: Format, Language & Labels */}
								<section className='rounded-xl bg-white border border-zinc-300 overflow-hidden shadow-xs'>
									<div className='px-4 py-2.5 bg-[#F7F4ED] border-b border-zinc-200'>
										<span className='text-xs font-extrabold uppercase tracking-wider text-zinc-800'>
											{t({ en: '2. Format, Language & Labels', id: '2. Format, Bahasa & Label' })}
										</span>
									</div>
									<div className='p-4 space-y-4'>
										<div className='grid grid-cols-2 gap-3'>
											<div>
												<span className={LABEL_CLS}>
													{t({ en: 'Aspect Ratio', id: 'Format Layar' })}
												</span>
												<div className='grid grid-cols-2 gap-1.5'>
													{(['9:16', '16:9'] as const).map((ratio) => (
														<button
															key={ratio}
															type='button'
															onClick={() =>
																updateActiveVideo((v) => ({ ...v, aspectRatio: ratio }))
															}
															className={`py-2 rounded-lg text-xs font-extrabold border cursor-pointer transition-colors ${
																activeVideo.aspectRatio === ratio
																	? 'bg-zinc-950 text-white border-zinc-950'
																	: 'bg-zinc-50 text-zinc-800 border-zinc-300 hover:border-zinc-500'
															}`}
														>
															{ratio === '9:16' ? 'Reels' : 'YouTube'}
														</button>
													))}
												</div>
											</div>

											<div>
												<span className={LABEL_CLS}>
													{t({ en: 'Spoken Language', id: 'Bahasa Audio Video' })}
												</span>
												<div className='grid grid-cols-2 gap-1.5'>
													{(['EN', 'ID'] as const).map((spokenLang) => (
														<button
															key={spokenLang}
															type='button'
															onClick={() =>
																updateActiveVideo((v) => ({ ...v, language: spokenLang }))
															}
															className={`py-2 rounded-lg text-xs font-extrabold border cursor-pointer transition-colors ${
																activeVideo.language === spokenLang
																	? 'bg-zinc-950 text-white border-zinc-950'
																	: 'bg-zinc-50 text-zinc-800 border-zinc-300 hover:border-zinc-500'
															}`}
														>
															{spokenLang === 'EN' ? 'English' : 'Indonesia'}
														</button>
													))}
												</div>
											</div>
										</div>

										<div>
											<span className={LABEL_CLS}>
												{t({ en: 'Category Filter Tab', id: 'Kategori Filter' })}
											</span>
											<div className='flex flex-wrap gap-1.5'>
												{catalog?.categories.map((cat) => {
													const active = activeVideo.category === cat.id;
													return (
														<button
															key={cat.id}
															type='button'
															onClick={() =>
																updateActiveVideo((v) => ({ ...v, category: cat.id }))
															}
															className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold border cursor-pointer transition-colors ${
																active
																	? 'bg-zinc-950 text-white border-zinc-950'
																	: 'bg-zinc-50 text-zinc-800 border-zinc-300 hover:border-zinc-500'
															}`}
														>
															<span
																className='size-2 rounded-full border border-black/20'
																style={{ backgroundColor: cat.dotColor }}
															/>
															{cat.label[lang] || cat.label.en || cat.label.id}
														</button>
													);
												})}
											</div>
										</div>

										<div>
											<span className={LABEL_CLS}>
												{t({ en: 'Project Type Label (Shown on Card)', id: 'Label Jenis Proyek (Tampil di Kartu)' })}
											</span>
											<div className='flex flex-wrap gap-1.5'>
												{PROJECT_LABEL_PRESETS.map((preset) => {
													const active = activeVideo.projectBadge?.en === preset.badge.en;
													return (
														<button
															key={preset.badge.en}
															type='button'
															onClick={() =>
																updateActiveVideo((v) => ({
																	...v,
																	projectBadge: { ...preset.badge },
																}))
															}
															className={`px-3 py-1.5 rounded-full text-xs font-bold border cursor-pointer transition-colors ${
																active
																	? 'bg-[#FFD426] text-zinc-950 border-zinc-950'
																	: 'bg-zinc-50 text-zinc-800 border-zinc-300 hover:border-zinc-500'
															}`}
														>
															{preset.badge[lang]}
														</button>
													);
												})}
											</div>
										</div>
									</div>
								</section>

								{/* Section 3: Website Card Copy (1 Language at a Time) */}
								<section className='rounded-xl bg-white border border-zinc-300 overflow-hidden shadow-xs'>
									<div className='px-4 py-2.5 bg-[#F7F4ED] border-b border-zinc-200 flex flex-wrap items-center justify-between gap-2'>
										<span className='text-xs font-extrabold uppercase tracking-wider text-zinc-800'>
											{t({ en: '3. Website Card Copy', id: '3. Teks di Kartu Website' })}
										</span>
										<div className='inline-flex rounded-lg bg-zinc-200 p-0.5 border border-zinc-300'>
											{(['en', 'id'] as const).map((langKey) => {
												const hasTitle = Boolean(activeVideo.title[langKey]?.trim());
												return (
													<button
														key={langKey}
														type='button'
														onClick={() => setEditLang(langKey)}
														className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-md text-xs font-bold cursor-pointer ${
															editLang === langKey
																? 'bg-zinc-950 text-white shadow-xs'
																: 'text-zinc-700 hover:text-zinc-950'
														}`}
													>
														<span
															className={`size-1.5 rounded-full ${
																hasTitle ? 'bg-emerald-400' : 'bg-amber-400'
															}`}
														/>
														{langKey === 'en' ? 'English' : 'Indonesia'}
													</button>
												);
											})}
										</div>
									</div>

									<div className='p-4 space-y-3.5'>
										<div>
											<label className={LABEL_CLS}>
												{t({
													en: `Video Title (${editLang.toUpperCase()})`,
													id: `Judul Video (${editLang.toUpperCase()})`,
												})}
											</label>
											<input
												type='text'
												value={activeVideo.title[editLang]}
												onChange={(e) =>
													updateActiveVideo((v) => ({
														...v,
														title: { ...v.title, [editLang]: e.target.value },
													}))
												}
												className={INPUT_CLS}
											/>
										</div>

										<div>
											<label className={LABEL_CLS}>
												{t({
													en: `1-Line Card Summary (${editLang.toUpperCase()})`,
													id: `Ringkasan Singkat 1 Baris (${editLang.toUpperCase()})`,
												})}
											</label>
											<input
												type='text'
												value={activeVideo.styleTagline[editLang]}
												onChange={(e) =>
													updateActiveVideo((v) => ({
														...v,
														styleTagline: { ...v.styleTagline, [editLang]: e.target.value },
													}))
												}
												className={INPUT_CLS}
											/>
										</div>

										<div>
											<label className={LABEL_CLS}>
												{t({
													en: `Best For / Target Audience (${editLang.toUpperCase()})`,
													id: `Cocok Untuk Siapa (${editLang.toUpperCase()})`,
												})}
											</label>
											<input
												type='text'
												value={activeVideo.caseStudy.idealFor[editLang]}
												onChange={(e) =>
													updateActiveVideo((v) => ({
														...v,
														caseStudy: {
															...v.caseStudy,
															idealFor: { ...v.caseStudy.idealFor, [editLang]: e.target.value },
														},
													}))
												}
												className={INPUT_CLS}
											/>
										</div>

										<div className='grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1'>
											<div>
												<label className={LABEL_CLS}>
													{t({ en: 'Duration (MM:SS)', id: 'Durasi (MM:SS)' })}
												</label>
												<input
													type='text'
													value={activeVideo.durationLabel}
													onChange={(e) =>
														updateActiveVideo((v) => ({ ...v, durationLabel: e.target.value }))
													}
													className={`${INPUT_CLS} font-mono`}
												/>
											</div>
											<div className='sm:col-span-2'>
												<label className={LABEL_CLS}>
													{t({ en: 'Tools / Technique Tag', id: 'Tools / Teknik Singkat' })}
												</label>
												<input
													type='text'
													value={activeVideo.renderTech}
													onChange={(e) =>
														updateActiveVideo((v) => ({ ...v, renderTech: e.target.value }))
													}
													className={INPUT_CLS}
												/>
											</div>
										</div>
									</div>
								</section>

								{/* Section 4: Collapsed Optional Modal & Technical Details */}
								<details className='rounded-xl border border-zinc-300 bg-white overflow-hidden shadow-xs'>
									<summary className='px-4 py-3 bg-[#F7F4ED] text-xs font-extrabold uppercase tracking-wider text-zinc-800 cursor-pointer select-none'>
										{t({
											en: '4. Modal & Technical Details (Optional)',
											id: '4. Detail Lengkap Modal & Teknis (Opsional)',
										})}
									</summary>
									<div className='p-4 border-t border-zinc-200 space-y-3'>
										<div className='grid grid-cols-2 gap-3'>
											<div>
												<label className={LABEL_CLS}>
													{t({ en: 'Slug ID', id: 'Slug ID' })}
												</label>
												<input
													type='text'
													value={activeVideo.id}
													onChange={(e) =>
														updateActiveVideo((v) => ({ ...v, id: e.target.value }))
													}
													className={`${INPUT_CLS} font-mono text-xs`}
												/>
											</div>
											<div>
												<label className={LABEL_CLS}>
													{t({ en: 'Visual Style Name', id: 'Nama Gaya Visual' })}
												</label>
												<input
													type='text'
													value={activeVideo.style}
													onChange={(e) =>
														updateActiveVideo((v) => ({ ...v, style: e.target.value }))
													}
													className={INPUT_CLS}
												/>
											</div>
										</div>

										<div className='grid grid-cols-2 gap-3'>
											<div>
												<label className={LABEL_CLS}>
													{t({ en: 'Resolution', id: 'Resolusi' })}
												</label>
												<input
													type='text'
													value={activeVideo.resolution}
													onChange={(e) =>
														updateActiveVideo((v) => ({ ...v, resolution: e.target.value }))
													}
													className={`${INPUT_CLS} font-mono text-xs`}
												/>
											</div>
											<div>
												<label className={LABEL_CLS}>
													{t({ en: 'Subtitle File (.vtt)', id: 'File Subtitle (.vtt)' })}
												</label>
												<input
													type='text'
													value={activeVideo.subtitlePath ?? ''}
													onChange={(e) =>
														updateActiveVideo((v) => ({
															...v,
															subtitlePath: e.target.value.trim() || null,
														}))
													}
													className={`${INPUT_CLS} font-mono text-xs`}
												/>
											</div>
										</div>

										<div>
											<label className={LABEL_CLS}>
												{`Hook (${editLang.toUpperCase()})`}
											</label>
											<textarea
												rows={2}
												value={activeVideo.caseStudy.hook[editLang]}
												onChange={(e) =>
													updateActiveVideo((v) => ({
														...v,
														caseStudy: {
															...v.caseStudy,
															hook: { ...v.caseStudy.hook, [editLang]: e.target.value },
														},
													}))
												}
												className={INPUT_CLS}
											/>
										</div>

										<div>
											<label className={LABEL_CLS}>
												{t({
													en: `Story Angle (${editLang.toUpperCase()})`,
													id: `Alur Cerita (${editLang.toUpperCase()})`,
												})}
											</label>
											<textarea
												rows={2}
												value={activeVideo.caseStudy.storyAngle[editLang]}
												onChange={(e) =>
													updateActiveVideo((v) => ({
														...v,
														caseStudy: {
															...v.caseStudy,
															storyAngle: {
																...v.caseStudy.storyAngle,
																[editLang]: e.target.value,
															},
														},
													}))
												}
												className={INPUT_CLS}
											/>
										</div>

										<div>
											<label className={LABEL_CLS}>
												{t({
													en: `Visual Craft (${editLang.toUpperCase()})`,
													id: `Teknik Visual (${editLang.toUpperCase()})`,
												})}
											</label>
											<textarea
												rows={2}
												value={activeVideo.caseStudy.visualCraft[editLang]}
												onChange={(e) =>
													updateActiveVideo((v) => ({
														...v,
														caseStudy: {
															...v.caseStudy,
															visualCraft: {
																...v.caseStudy.visualCraft,
																[editLang]: e.target.value,
															},
														},
													}))
												}
												className={INPUT_CLS}
											/>
										</div>

										<div>
											<label className={LABEL_CLS}>
												{t({
													en: `Audio Design (${editLang.toUpperCase()})`,
													id: `Tata Suara (${editLang.toUpperCase()})`,
												})}
											</label>
											<textarea
												rows={2}
												value={activeVideo.caseStudy.audioDesign[editLang]}
												onChange={(e) =>
													updateActiveVideo((v) => ({
														...v,
														caseStudy: {
															...v.caseStudy,
															audioDesign: {
																...v.caseStudy.audioDesign,
																[editLang]: e.target.value,
															},
														},
													}))
												}
												className={INPUT_CLS}
											/>
										</div>

										<div>
											<label className={LABEL_CLS}>
												{t({
													en: `Credit / Disclaimer Note (${editLang.toUpperCase()}, optional)`,
													id: `Catatan Kredit / Disclaimer (${editLang.toUpperCase()}, opsional)`,
												})}
											</label>
											<input
												type='text'
												value={activeVideo.disclaimer?.[editLang] ?? ''}
												onChange={(e) =>
													updateActiveVideo((v) => ({
														...v,
														disclaimer: e.target.value.trim()
															? {
																	en: editLang === 'en' ? e.target.value : (v.disclaimer?.en ?? e.target.value),
																	id: editLang === 'id' ? e.target.value : (v.disclaimer?.id ?? e.target.value),
																}
															: null,
													}))
												}
												className={INPUT_CLS}
											/>
										</div>
									</div>
								</details>
							</div>

							<div className='shrink-0 px-5 py-3 bg-white border-t-2 border-zinc-300 flex items-center justify-between gap-2'>
								<button
									type='button'
									onClick={() => handleDeleteVideo(editingIdx)}
									className='px-3 py-1.5 rounded-lg bg-white hover:bg-red-50 text-red-700 border border-red-300 text-xs font-bold cursor-pointer'
								>
									{t({ en: 'Delete This Video', id: 'Hapus Video Ini' })}
								</button>
								<button
									type='button'
									onClick={() => setEditingIdx(null)}
									className='px-4 py-1.5 rounded-lg bg-zinc-950 hover:bg-zinc-800 text-white text-xs font-bold cursor-pointer'
								>
									{t({ en: 'Done Editing', id: 'Selesai Edit' })}
								</button>
							</div>
						</aside>
					</div>
				)}

				<datalist id='gallery-video-files'>
					{assets.videos.map((f) => (
						<option key={f} value={f} />
					))}
				</datalist>
			</div>
		</div>
	);
}
