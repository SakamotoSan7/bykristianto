import {
	memo,
	useCallback,
	useEffect,
	useMemo,
	useRef,
	useState,
	type PointerEvent as ReactPointerEvent,
} from 'react';
import { useLanguage } from '../context/useLanguage';
import { useScrollLock } from '../utils/scrollLock';
import { copyTextToClipboard, getVideoShareUrl } from '../utils/videoLinks';
import type {
	LocalizedText,
	VideoBreakdownImage,
	VideoCategoryConfig,
	VideosCatalogFile,
	VideoWork,
} from '../data/portfolioData';

interface LocalAssetsList {
	videos: string[];
	thumbnails: string[];
	btsImages?: string[];
}

type EditorTab = 'media' | 'copy' | 'details' | 'bts' | 'all';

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
	'w-full px-3.5 py-2.5 rounded-lg border border-zinc-300 bg-white text-sm text-zinc-950 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-amber-400/50 focus:border-zinc-900';
const LABEL_CLS = 'block text-xs font-bold text-zinc-800 mb-1.5';

interface VideoCardProps {
	video: VideoWork;
	index: number;
	cat?: VideoCategoryConfig;
	lang: 'en' | 'id';
	canDragReorder: boolean;
	isBeingEdited: boolean;
	isDraggingThis: boolean;
	isDropTarget: boolean;
	prevIndex: number | null;
	nextIndex: number | null;
	copiedVideoId: string | null;
	didDragRef: React.MutableRefObject<boolean>;
	onPointerDown: (idx: number, e: ReactPointerEvent<HTMLDivElement>) => void;
	onOpenEditor: (idx: number, tab?: EditorTab) => void;
	onReorder: (fromIdx: number, toIdx: number) => void;
	onCopyLink: (videoId: string) => void;
}

const VideoCard = memo(function VideoCard({
	video,
	index,
	cat,
	lang,
	canDragReorder,
	isBeingEdited,
	isDraggingThis,
	isDropTarget,
	prevIndex,
	nextIndex,
	copiedVideoId,
	didDragRef,
	onPointerDown,
	onOpenEditor,
	onReorder,
	onCopyLink,
}: VideoCardProps) {
	const cardTitle = video.title[lang] || video.title.en || video.title.id || video.id;
	const cardSummary = video.styleTagline[lang] || video.styleTagline.en || video.styleTagline.id;
	const projectLabel =
		video.projectBadge?.[lang] ||
		video.projectBadge?.en ||
		video.projectBadge?.id ||
		(lang === 'id' ? 'Sampel Editing' : 'Editing Sample');
	const btsCount = video.breakdownImages?.length ?? 0;

	return (
		<div
			data-video-index={index}
			onPointerDown={(e) => onPointerDown(index, e)}
			onClick={() => {
				if (didDragRef.current) return;
				onOpenEditor(index, 'media');
			}}
			style={{ contain: 'layout style' }}
			className={`group rounded-xl bg-white border transition-colors overflow-hidden flex flex-col select-none touch-pan-y ${
				canDragReorder ? 'cursor-grab active:cursor-grabbing' : 'cursor-pointer'
			} ${
				isDraggingThis
					? 'opacity-35 border-dashed border-zinc-500'
					: isDropTarget
						? 'ring-2 ring-amber-400 border-amber-500 shadow-md'
						: isBeingEdited
							? 'ring-2 ring-amber-400 border-zinc-950 shadow-md'
							: 'border-zinc-300 hover:border-zinc-900 shadow-xs hover:shadow-md'
			}`}
		>
			{/* Media Thumbnail */}
			<div className='relative aspect-video bg-zinc-950 overflow-hidden flex items-center justify-center'>
				{video.aspectRatio === '9:16' ? (
					<div className='h-full aspect-[9/16] overflow-hidden border-x border-white/15 bg-black'>
						<img
							src={video.thumbnailPath}
							alt={cardTitle}
							loading='lazy'
							decoding='async'
							draggable={false}
							className='w-full h-full object-cover pointer-events-none'
						/>
					</div>
				) : (
					<img
						src={video.thumbnailPath}
						alt={cardTitle}
						loading='lazy'
						decoding='async'
						draggable={false}
						className='w-full h-full object-cover pointer-events-none'
					/>
				)}

				<div className='absolute top-2 left-2 flex items-center gap-1'>
					<span className='px-2 py-0.5 rounded-md bg-zinc-950/90 text-[#FFD426] font-mono text-[11px] font-extrabold'>
						#{String(index + 1).padStart(2, '0')}
					</span>
					{canDragReorder && (
						<span
							className='px-1.5 py-0.5 rounded-md bg-zinc-950/80 text-zinc-200 font-mono text-[10px] font-bold'
							title={
								lang === 'id'
									? 'Tarik di bagian mana saja untuk urutkan'
									: 'Drag anywhere on card to reorder'
							}
						>
							⋮⋮
						</span>
					)}
				</div>

				{btsCount > 0 && (
					<button
						type='button'
						onClick={(e) => {
							e.stopPropagation();
							onOpenEditor(index, 'bts');
						}}
						title={
							lang === 'id'
								? 'Langsung buka tab screenshot BTS'
								: 'Open BTS screenshots tab'
						}
						className='absolute top-2 right-2 px-2 py-0.5 rounded-md bg-[#3886C0] hover:bg-[#2c6fa1] text-white font-mono text-[10px] font-extrabold border border-zinc-950/60 cursor-pointer'
					>
						BTS · {btsCount}
					</button>
				)}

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

					<p className='text-xs text-zinc-600 leading-snug line-clamp-1'>{cardSummary}</p>
				</div>
			</div>

			{/* Action Footer */}
			<div
				className='px-3 py-2 bg-[#F7F4ED] border-t border-zinc-200 flex items-center justify-between gap-2'
				onClick={(e) => e.stopPropagation()}
			>
				<div className='flex items-center gap-1'>
					<button
						type='button'
						disabled={!canDragReorder || prevIndex === null}
						onClick={() => prevIndex !== null && onReorder(index, prevIndex)}
						className='px-2.5 py-1 rounded-md bg-white hover:bg-zinc-200 border border-zinc-300 text-zinc-900 text-xs font-extrabold cursor-pointer disabled:opacity-35 disabled:cursor-not-allowed'
						title={lang === 'id' ? 'Geser ke kiri/atas' : 'Move earlier'}
					>
						←
					</button>
					<button
						type='button'
						disabled={!canDragReorder || nextIndex === null}
						onClick={() => nextIndex !== null && onReorder(index, nextIndex)}
						className='px-2.5 py-1 rounded-md bg-white hover:bg-zinc-200 border border-zinc-300 text-zinc-900 text-xs font-extrabold cursor-pointer disabled:opacity-35 disabled:cursor-not-allowed'
						title={lang === 'id' ? 'Geser ke kanan/bawah' : 'Move later'}
					>
						→
					</button>
				</div>

				<div className='flex items-center gap-1.5 min-w-0'>
					<span className='hidden sm:inline-block truncate max-w-[82px] text-[10px] font-bold uppercase tracking-wide text-zinc-500'>
						{projectLabel}
					</span>
					<button
						type='button'
						onClick={() => onCopyLink(video.id)}
						title={getVideoShareUrl(video.id)}
						className={`shrink-0 px-2 py-1 rounded-md border text-[11px] font-bold cursor-pointer transition-colors ${
							copiedVideoId === video.id
								? 'bg-emerald-400 border-emerald-600 text-zinc-950'
								: 'bg-white hover:bg-zinc-200 border-zinc-300 text-zinc-800'
						}`}
					>
						{copiedVideoId === video.id ? '✓' : lang === 'id' ? 'Link' : 'Link'}
					</button>
					<button
						type='button'
						onClick={() => onOpenEditor(index, 'media')}
						className='shrink-0 px-3 py-1 rounded-md bg-zinc-950 hover:bg-zinc-800 text-white text-xs font-bold cursor-pointer'
					>
						Edit
					</button>
				</div>
			</div>
		</div>
	);
});

export default function LocalCatalogAdmin() {
	const { lang, t } = useLanguage();

	const [isOpen, setIsOpen] = useState(() => {
		if (typeof window === 'undefined') return false;
		return new URLSearchParams(window.location.search).get('admin') === '1';
	});
	const [view, setView] = useState<'gallery' | 'categories'>('gallery');
	const [catalog, setCatalog] = useState<VideosCatalogFile | null>(null);
	const [isDirty, setIsDirty] = useState(false);
	const [assets, setAssets] = useState<LocalAssetsList>({
		videos: [],
		thumbnails: [],
		btsImages: [],
	});

	const [ratioFilter, setRatioFilter] = useState<'ALL' | '9:16' | '16:9'>('9:16');
	const [categoryFilter, setCategoryFilter] = useState<string>('ALL');
	const [search, setSearch] = useState('');
	const [editingIdx, setEditingIdx] = useState<number | null>(null);
	const [editorTab, setEditorTab] = useState<EditorTab>('media');
	const [editLang, setEditLang] = useState<'id' | 'en'>(lang);
	const [showThumbPicker, setShowThumbPicker] = useState(false);
	const [openBtsGalleryIdx, setOpenBtsGalleryIdx] = useState<number | null>(null);
	const [uploadingBtsIdx, setUploadingBtsIdx] = useState<number | null>(null);

	const [dragIdx, setDragIdx] = useState<number | null>(null);
	const [dropTargetIdx, setDropTargetIdx] = useState<number | null>(null);
	const didDragRef = useRef(false);
	const gridScrollRef = useRef<HTMLDivElement | null>(null);
	const drawerScrollRef = useRef<HTMLDivElement | null>(null);
	const dragGhostRef = useRef<HTMLDivElement | null>(null);
	const dragPointerRef = useRef<{ x: number; y: number } | null>(null);
	const pendingDragRef = useRef<{ idx: number; startX: number; startY: number } | null>(null);
	const dragIdxRef = useRef<number | null>(null);
	const dropTargetIdxRef = useRef<number | null>(null);
	const reorderVideosRef = useRef<(fromIdx: number, toIdx: number) => void>(() => {});
	const detachDragListenersRef = useRef<(() => void) | null>(null);

	const [saving, setSaving] = useState(false);
	const [copiedVideoId, setCopiedVideoId] = useState<string | null>(null);
	const [notice, setNotice] = useState<{ kind: 'ok' | 'err'; text: string } | null>(null);

	useScrollLock(isOpen);

	const handleCopyVideoLink = useCallback(
		async (videoId: string) => {
			const url = getVideoShareUrl(videoId);
			const ok = await copyTextToClipboard(url);
			if (ok) {
				setCopiedVideoId(videoId);
				setNotice({
					kind: 'ok',
					text: t({
						en: `Direct link copied: ${url}`,
						id: `Link langsung disalin: ${url}`,
					}),
				});
				window.setTimeout(() => {
					setCopiedVideoId((cur) => (cur === videoId ? null : cur));
				}, 1800);
			}
		},
		[t]
	);

	const mutateCatalog = useCallback(
		(updater: (prev: VideosCatalogFile) => VideosCatalogFile) => {
			setCatalog((prev) => {
				if (!prev) return prev;
				return updater(prev);
			});
			setIsDirty(true);
		},
		[]
	);

	const loadData = useCallback(async () => {
		try {
			const [catRes, assetsRes] = await Promise.all([
				fetch('/__studio-api/catalog'),
				fetch('/__studio-api/local-assets'),
			]);
			if (!catRes.ok) throw new Error(`HTTP ${catRes.status}`);
			const catJson = (await catRes.json()) as VideosCatalogFile;
			setCatalog(catJson);
			setIsDirty(false);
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
		setOpenBtsGalleryIdx(null);
		if (drawerScrollRef.current) drawerScrollRef.current.scrollTop = 0;
	}, [editingIdx]);

	useEffect(() => {
		if (drawerScrollRef.current) drawerScrollRef.current.scrollTop = 0;
	}, [editorTab]);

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

	// Clean up any active drag listeners on unmount
	useEffect(() => {
		return () => {
			detachDragListenersRef.current?.();
		};
	}, []);

	const startDragTracking = useCallback(() => {
		detachDragListenersRef.current?.();

		let rafId = 0;
		let hitTestPending = false;
		let activeWheelAttached = false;

		const updateGhostPosition = (x: number, y: number) => {
			const ghost = dragGhostRef.current;
			if (!ghost) return;
			ghost.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;
		};

		const updateHitTarget = (clientX: number, clientY: number) => {
			const el = document.elementFromPoint(clientX, clientY);
			const card = el?.closest('[data-video-index]') as HTMLElement | null;
			const raw = card?.getAttribute('data-video-index');
			const nextTarget = raw !== undefined && raw !== null ? Number.parseInt(raw, 10) : null;
			const safeTarget = nextTarget !== null && !Number.isNaN(nextTarget) ? nextTarget : null;
			if (dropTargetIdxRef.current !== safeTarget) {
				dropTargetIdxRef.current = safeTarget;
				setDropTargetIdx(safeTarget);
			}
		};

		const onWheel = (e: WheelEvent) => {
			const el = gridScrollRef.current;
			if (!el || dragIdxRef.current === null) return;
			e.preventDefault();
			el.scrollTop += e.deltaY;
			const ptr = dragPointerRef.current;
			if (ptr) updateHitTarget(ptr.x, ptr.y);
		};

		const EDGE_PX = 120;
		const tick = () => {
			if (dragIdxRef.current === null) {
				rafId = 0;
				return;
			}
			const ptr = dragPointerRef.current;
			const el = gridScrollRef.current;
			if (ptr) {
				if (hitTestPending) {
					hitTestPending = false;
					updateHitTarget(ptr.x, ptr.y);
				}
				if (el) {
					const rect = el.getBoundingClientRect();
					let delta = 0;
					if (ptr.y < rect.top + EDGE_PX) {
						const ratio = Math.min(1.5, Math.max(0.15, (rect.top + EDGE_PX - ptr.y) / EDGE_PX));
						delta = -Math.round(5 + 22 * ratio * ratio);
					} else if (ptr.y > rect.bottom - EDGE_PX) {
						const ratio = Math.min(
							1.5,
							Math.max(0.15, (ptr.y - (rect.bottom - EDGE_PX)) / EDGE_PX)
						);
						delta = Math.round(5 + 22 * ratio * ratio);
					}
					if (delta !== 0) {
						const before = el.scrollTop;
						el.scrollTop += delta;
						if (el.scrollTop !== before) updateHitTarget(ptr.x, ptr.y);
					}
				}
			}
			rafId = window.requestAnimationFrame(tick);
		};

		const cleanup = () => {
			if (rafId) {
				window.cancelAnimationFrame(rafId);
				rafId = 0;
			}
			window.removeEventListener('pointermove', onPointerMove);
			window.removeEventListener('pointerup', finishDrag);
			window.removeEventListener('pointercancel', finishDrag);
			if (activeWheelAttached) {
				window.removeEventListener('wheel', onWheel);
				activeWheelAttached = false;
			}
			document.body.style.cursor = '';
			document.body.style.userSelect = '';
			detachDragListenersRef.current = null;
		};

		const finishDrag = () => {
			const from = dragIdxRef.current;
			const to = dropTargetIdxRef.current;
			pendingDragRef.current = null;
			dragPointerRef.current = null;
			cleanup();
			if (from !== null && to !== null && from !== to) {
				reorderVideosRef.current(from, to);
			}
			if (from !== null) {
				dragIdxRef.current = null;
				dropTargetIdxRef.current = null;
				setDragIdx(null);
				setDropTargetIdx(null);
				window.setTimeout(() => {
					didDragRef.current = false;
				}, 0);
			}
		};

		const onPointerMove = (e: PointerEvent) => {
			const pending = pendingDragRef.current;
			if (pending && dragIdxRef.current === null) {
				const dx = e.clientX - pending.startX;
				const dy = e.clientY - pending.startY;
				if (Math.hypot(dx, dy) < 6) return;
				didDragRef.current = true;
				dragIdxRef.current = pending.idx;
				dragPointerRef.current = { x: e.clientX, y: e.clientY };
				setDragIdx(pending.idx);
				document.body.style.cursor = 'grabbing';
				document.body.style.userSelect = 'none';
				if (!activeWheelAttached) {
					window.addEventListener('wheel', onWheel, { passive: false });
					activeWheelAttached = true;
				}
				if (!rafId) rafId = window.requestAnimationFrame(tick);
				window.requestAnimationFrame(() => updateGhostPosition(e.clientX, e.clientY));
				hitTestPending = true;
				return;
			}
			if (dragIdxRef.current === null) return;
			dragPointerRef.current = { x: e.clientX, y: e.clientY };
			updateGhostPosition(e.clientX, e.clientY);
			hitTestPending = true;
		};

		window.addEventListener('pointermove', onPointerMove, { passive: true });
		window.addEventListener('pointerup', finishDrag);
		window.addEventListener('pointercancel', finishDrag);
		detachDragListenersRef.current = cleanup;
	}, []);

	const categoryById = useMemo(() => {
		const map = new Map<string, VideoCategoryConfig>();
		catalog?.categories.forEach((cat) => map.set(cat.id, cat));
		return map;
	}, [catalog]);

	const ratioCounts = useMemo(() => {
		if (!catalog) return { all: 0, reels: 0, yt: 0 };
		let reels = 0;
		let yt = 0;
		for (const v of catalog.videos) {
			if (v.aspectRatio === '9:16') reels++;
			else yt++;
		}
		return { all: catalog.videos.length, reels, yt };
	}, [catalog]);

	const categoryCountsForRatio = useMemo(() => {
		const map = new Map<string, number>();
		if (!catalog) return map;
		for (const v of catalog.videos) {
			if (ratioFilter !== 'ALL' && v.aspectRatio !== ratioFilter) continue;
			map.set(v.category, (map.get(v.category) ?? 0) + 1);
		}
		return map;
	}, [catalog, ratioFilter]);

	const visibleItems = useMemo(() => {
		if (!catalog) return [];
		const q = search.trim().toLowerCase();
		return catalog.videos
			.map((video, index) => ({ video, index }))
			.filter(({ video }) => {
				if (ratioFilter !== 'ALL' && video.aspectRatio !== ratioFilter) return false;
				if (categoryFilter !== 'ALL' && video.category !== categoryFilter) return false;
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
	}, [catalog, ratioFilter, categoryFilter, search, categoryById]);

	const canDragReorder = !search.trim() && categoryFilter === 'ALL';

	const activeVideo =
		editingIdx !== null && catalog ? (catalog.videos[editingIdx] ?? null) : null;

	const activeVisiblePos = useMemo(() => {
		if (editingIdx === null) return -1;
		return visibleItems.findIndex((item) => item.index === editingIdx);
	}, [editingIdx, visibleItems]);

	const openEditorFor = useCallback(
		(idx: number, tab: EditorTab = 'media', openGallery = false) => {
			setEditLang(lang);
			setEditorTab(tab);
			setEditingIdx(idx);
			setShowThumbPicker(openGallery);
		},
		[lang]
	);

	const updateActiveVideo = useCallback(
		(updater: (prev: VideoWork) => VideoWork) => {
			if (editingIdx === null) return;
			mutateCatalog((prev) => {
				if (!prev.videos[editingIdx]) return prev;
				const nextVideos = [...prev.videos];
				nextVideos[editingIdx] = updater(nextVideos[editingIdx]);
				return { ...prev, videos: nextVideos };
			});
		},
		[editingIdx, mutateCatalog]
	);

	const reorderVideos = useCallback(
		(fromIdx: number, toIdx: number) => {
			if (fromIdx === toIdx) return;
			mutateCatalog((prev) => {
				if (
					fromIdx < 0 ||
					toIdx < 0 ||
					fromIdx >= prev.videos.length ||
					toIdx >= prev.videos.length
				) {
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
			setEditingIdx((cur) => (cur === fromIdx ? toIdx : cur));
		},
		[mutateCatalog]
	);

	useEffect(() => {
		reorderVideosRef.current = reorderVideos;
	}, [reorderVideos]);

	const handleCardPointerDown = useCallback(
		(idx: number, e: ReactPointerEvent<HTMLDivElement>) => {
			if (!canDragReorder || e.button !== 0) return;
			const target = e.target as HTMLElement | null;
			if (target?.closest('button, a, input, select, textarea')) return;
			pendingDragRef.current = { idx, startX: e.clientX, startY: e.clientY };
			startDragTracking();
		},
		[canDragReorder, startDragTracking]
	);

	const handleAddVideo = () => {
		if (!catalog) return;
		const defaultCat = catalog.categories[0]?.id ?? 'editorial';
		const blank = createBlankVideo(1, defaultCat);
		mutateCatalog((prev) => {
			const nextVideos = [blank, ...prev.videos].map((item, i) => ({
				...item,
				badgeNumber: String(i + 1).padStart(2, '0'),
			}));
			return { ...prev, videos: nextVideos };
		});
		setView('gallery');
		setRatioFilter('ALL');
		setCategoryFilter('ALL');
		setSearch('');
		setEditLang(lang);
		setEditorTab('media');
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
		mutateCatalog((prev) => ({
			...prev,
			videos: prev.videos
				.filter((_, i) => i !== idx)
				.map((item, i) => ({
					...item,
					badgeNumber: String(i + 1).padStart(2, '0'),
				})),
		}));
		if (editingIdx === idx) {
			setEditingIdx(null);
		} else if (editingIdx !== null && editingIdx > idx) {
			setEditingIdx(editingIdx - 1);
		}
	};

	const handleAddCategory = () => {
		mutateCatalog((prev) => ({
			...prev,
			categories: [
				...prev.categories,
				{
					id: `category-${prev.categories.length + 1}`,
					label: { en: 'New Category', id: 'Kategori Baru' },
					dotColor: '#F59E0B',
				},
			],
		}));
	};

	const moveCategory = (idx: number, dir: -1 | 1) => {
		const target = idx + dir;
		mutateCatalog((prev) => {
			if (target < 0 || target >= prev.categories.length) return prev;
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
		mutateCatalog((prev) => ({
			...prev,
			categories: prev.categories.filter((_, i) => i !== idx),
		}));
	};

	const handleAddBtsTab = () => {
		updateActiveVideo((v) => {
			const cur = v.breakdownImages ?? [];
			const nextShot: VideoBreakdownImage = {
				src: '',
				label: { en: 'Timeline', id: 'Timeline' },
				caption: { en: '', id: '' },
			};
			return { ...v, breakdownImages: [...cur, nextShot] };
		});
		const nextIdx = (activeVideo?.breakdownImages ?? []).length;
		setOpenBtsGalleryIdx(nextIdx);
	};

	const handleUpdateBtsTab = (
		shotIdx: number,
		updater: (shot: VideoBreakdownImage) => VideoBreakdownImage
	) => {
		updateActiveVideo((v) => {
			const cur = v.breakdownImages ?? [];
			const next = cur.map((shot, i) => (i === shotIdx ? updater(shot) : shot));
			return { ...v, breakdownImages: next };
		});
	};

	const handleMoveBtsTab = (shotIdx: number, dir: -1 | 1) => {
		const target = shotIdx + dir;
		updateActiveVideo((v) => {
			const cur = v.breakdownImages ?? [];
			if (target < 0 || target >= cur.length) return v;
			const next = [...cur];
			[next[shotIdx], next[target]] = [next[target], next[shotIdx]];
			return { ...v, breakdownImages: next };
		});
		if (openBtsGalleryIdx === shotIdx) setOpenBtsGalleryIdx(target);
		else if (openBtsGalleryIdx === target) setOpenBtsGalleryIdx(shotIdx);
	};

	const handleDeleteBtsTab = (shotIdx: number) => {
		updateActiveVideo((v) => {
			const next = (v.breakdownImages ?? []).filter((_, i) => i !== shotIdx);
			return { ...v, breakdownImages: next.length > 0 ? next : undefined };
		});
		setOpenBtsGalleryIdx(null);
	};

	const handleUploadBtsFile = async (shotIdx: number, file: File) => {
		const allowedTypes = ['image/webp', 'image/png', 'image/jpeg', 'image/jpg'];
		if (!allowedTypes.includes(file.type)) {
			setNotice({
				kind: 'err',
				text: t({
					en: 'Only PNG, JPG, or WebP images can be uploaded.',
					id: 'Hanya gambar PNG, JPG, atau WebP yang bisa di-upload.',
				}),
			});
			return;
		}
		if (file.size > 5 * 1024 * 1024) {
			setNotice({
				kind: 'err',
				text: t({
					en: 'Image is larger than 5 MB. Please compress it first.',
					id: 'Ukuran gambar lebih dari 5 MB. Kompres dulu ya.',
				}),
			});
			return;
		}

		setUploadingBtsIdx(shotIdx);
		setNotice(null);
		try {
			const dataUrl = await new Promise<string>((resolve, reject) => {
				const reader = new FileReader();
				reader.onload = () => resolve(String(reader.result ?? ''));
				reader.onerror = () => reject(new Error('Failed to read image file'));
				reader.readAsDataURL(file);
			});
			const res = await fetch('/__studio-api/upload-bts', {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({ fileName: file.name, dataUrl }),
			});
			const body = (await res.json()) as {
				ok?: boolean;
				path?: string;
				fileName?: string;
				error?: string;
			};
			if (!res.ok || !body.ok || !body.path) {
				throw new Error(body.error || `HTTP ${res.status}`);
			}
			const savedPath = body.path;
			setAssets((prev) => ({
				...prev,
				btsImages: Array.from(new Set([...(prev.btsImages ?? []), savedPath])).sort(),
			}));
			handleUpdateBtsTab(shotIdx, (shot) => ({ ...shot, src: savedPath }));
			setOpenBtsGalleryIdx(null);
			setNotice({
				kind: 'ok',
				text: t({
					en: `Uploaded ${body.fileName} to public/images/bts/. Remember to click Save!`,
					id: `Berhasil upload ${body.fileName} ke public/images/bts/. Jangan lupa klik Simpan!`,
				}),
			});
		} catch (err) {
			setNotice({
				kind: 'err',
				text: t({
					en: `BTS upload failed: ${String(err)}`,
					id: `Upload BTS gagal: ${String(err)}`,
				}),
			});
		} finally {
			setUploadingBtsIdx(null);
		}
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
			setIsDirty(false);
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

	const showSection = (tab: Exclude<EditorTab, 'all'>) =>
		editorTab === 'all' || editorTab === tab;

	if (!isOpen) {
		return (
			<button
				type='button'
				onClick={() => setIsOpen(true)}
				className='fixed bottom-3 right-3 z-[95] px-3.5 py-2 rounded-lg border-2 border-zinc-950 bg-[#FFD426] hover:bg-[#F5C518] text-zinc-950 font-sans text-xs font-extrabold shadow-[3px_3px_0_#070809] cursor-pointer transition-colors'
				title={t({
					en: 'Local Video Manager (never included in live website)',
					id: 'Pengelola Video Lokal (tidak pernah muncul di website live)',
				})}
			>
				{t({ en: 'DEV · Manage Videos', id: 'DEV · Kelola Video' })}
			</button>
		);
	}

	const btsCountActive = activeVideo?.breakdownImages?.length ?? 0;

	return (
		<div
			role='dialog'
			aria-modal='true'
			className='fixed inset-0 z-[200] bg-black/88 p-1.5 sm:p-3 flex items-center justify-center overflow-hidden overscroll-none'
		>
			<div className='relative w-[97vw] max-w-[1680px] h-[95dvh] bg-[#E7E2D8] text-zinc-950 border-2 border-zinc-950 rounded-2xl shadow-2xl flex flex-col overflow-hidden font-sans'>
				{/* Top Bar */}
				<header className='shrink-0 px-4 sm:px-6 py-3 bg-[#14181F] text-white border-b-2 border-zinc-950 flex flex-wrap items-center justify-between gap-3'>
					<div className='flex flex-wrap items-center gap-3'>
						<h2 className='font-display font-extrabold text-base sm:text-xl text-white tracking-tight'>
							{t({ en: 'Manage Videos', id: 'Kelola Video' })}
						</h2>

						{/* Main View Switcher */}
						<div className='inline-flex rounded-lg bg-zinc-900 p-1 border border-zinc-700'>
							<button
								type='button'
								onClick={() => setView('gallery')}
								className={`px-3.5 py-1.5 rounded-md text-xs sm:text-sm font-bold cursor-pointer transition-colors ${
									view === 'gallery'
										? 'bg-white text-zinc-950'
										: 'text-zinc-300 hover:text-white'
								}`}
							>
								{t({
									en: `Videos (${catalog?.videos.length ?? 0})`,
									id: `Video (${catalog?.videos.length ?? 0})`,
								})}
							</button>
							<button
								type='button'
								onClick={() => setView('categories')}
								className={`px-3.5 py-1.5 rounded-md text-xs sm:text-sm font-bold cursor-pointer transition-colors ${
									view === 'categories'
										? 'bg-white text-zinc-950'
										: 'text-zinc-300 hover:text-white'
								}`}
							>
								{t({
									en: `Categories (${catalog?.categories.length ?? 0})`,
									id: `Kategori (${catalog?.categories.length ?? 0})`,
								})}
							</button>
						</div>

						{isDirty ? (
							<span className='inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-amber-400 text-zinc-950 text-xs font-extrabold'>
								<span className='size-2 rounded-full bg-zinc-950' />
								{t({ en: 'Unsaved Changes', id: 'Belum Disimpan' })}
							</span>
						) : (
							catalog && (
								<span className='inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/35 text-xs font-bold text-emerald-200'>
									<span className='size-2 rounded-full bg-emerald-400' />
									{t({ en: 'Saved', id: 'Tersimpan' })}
								</span>
							)
						)}
					</div>

					<div className='flex flex-wrap items-center gap-2'>
						<button
							type='button'
							onClick={handleAddVideo}
							className='px-4 py-2 rounded-lg bg-[#FFD426] hover:bg-[#F5C518] text-zinc-950 border border-amber-200 text-xs sm:text-sm font-extrabold cursor-pointer transition-colors'
						>
							{t({ en: '+ Add Video', id: '+ Tambah Video' })}
						</button>

						<button
							type='button'
							disabled={saving || !catalog}
							onClick={handleSave}
							className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-extrabold border cursor-pointer transition-colors disabled:opacity-50 ${
								isDirty
									? 'bg-emerald-400 hover:bg-emerald-300 text-zinc-950 border-emerald-200'
									: 'bg-zinc-900 hover:bg-zinc-800 text-zinc-300 border-zinc-700'
							}`}
						>
							{saving
								? t({ en: 'Saving...', id: 'Menyimpan...' })
								: isDirty
									? t({ en: 'Save Changes', id: 'Simpan' })
									: t({ en: 'Saved ✓', id: 'Tersimpan ✓' })}
						</button>

						<button
							type='button'
							onClick={() => void loadData()}
							className='px-3 py-2 rounded-lg bg-transparent hover:bg-zinc-800 text-zinc-300 hover:text-white border border-zinc-700 text-xs sm:text-sm font-semibold cursor-pointer transition-colors'
							title={t({ en: 'Reload from disk', id: 'Muat ulang dari disk' })}
						>
							↻
						</button>

						<button
							type='button'
							onClick={() => setIsOpen(false)}
							className='inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-white border border-white/20 text-xs sm:text-sm font-bold cursor-pointer transition-colors'
						>
							<span aria-hidden='true'>✕</span>
							{t({ en: 'Close', id: 'Tutup' })}
						</button>
					</div>
				</header>

				{notice && (
					<div
						className={`shrink-0 px-6 py-2.5 text-xs sm:text-sm font-bold border-b-2 flex items-center justify-between gap-3 ${
							notice.kind === 'ok'
								? 'bg-emerald-100 text-emerald-950 border-emerald-400'
								: 'bg-red-100 text-red-950 border-red-400'
						}`}
					>
						<span>{notice.text}</span>
						<button
							type='button'
							onClick={() => setNotice(null)}
							className='px-2 py-0.5 rounded bg-black/10 hover:bg-black/20 text-xs cursor-pointer'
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
					<div className='flex-1 overflow-y-auto overscroll-contain p-5 sm:p-8 max-w-5xl mx-auto w-full space-y-4'>
						<div className='p-5 rounded-xl bg-white border border-zinc-300 shadow-xs flex flex-wrap items-center justify-between gap-3'>
							<div>
								<h3 className='font-display font-extrabold text-lg text-zinc-950'>
									{t({ en: 'Video Style Categories', id: 'Kategori Gaya Video' })}
								</h3>
								<p className='text-sm text-zinc-600 mt-0.5'>
									{t({
										en: 'Edit category tab names, dot colors, or display order.',
										id: 'Ubah nama tab filter kategori, warna titik, atau urutannya.',
									})}
								</p>
							</div>
							<button
								type='button'
								onClick={handleAddCategory}
								className='px-4 py-2 rounded-lg bg-[#FFD426] hover:bg-[#F5C518] border-2 border-zinc-950 text-zinc-950 text-sm font-extrabold cursor-pointer'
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
										className='p-4 sm:p-5 bg-white border border-zinc-300 rounded-xl shadow-xs space-y-3'
									>
										<div className='flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-zinc-200'>
											<div className='inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-100 border border-zinc-300'>
												<span
													className='size-2.5 rounded-full border border-zinc-900'
													style={{ backgroundColor: cat.dotColor }}
												/>
												<span className='text-sm font-extrabold text-zinc-900'>
													{cat.label[lang] || cat.label.en || cat.label.id}
												</span>
											</div>
											<span className='text-xs font-mono font-bold text-zinc-600'>
												{t({ en: `${usedCount} video(s)`, id: `${usedCount} video` })}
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
														mutateCatalog((prev) => ({
															...prev,
															categories: prev.categories.map((c, i) =>
																i === idx ? { ...c, label: { ...c.label, id: e.target.value } } : c
															),
														}))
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
														mutateCatalog((prev) => ({
															...prev,
															categories: prev.categories.map((c, i) =>
																i === idx ? { ...c, label: { ...c.label, en: e.target.value } } : c
															),
														}))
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
														mutateCatalog((prev) => ({
															...prev,
															categories: prev.categories.map((c, i) =>
																i === idx ? { ...c, dotColor: e.target.value } : c
															),
														}))
													}
													className='w-full h-[42px] p-1 bg-white border border-zinc-300 rounded-lg cursor-pointer'
												/>
											</div>
											<div className='md:col-span-3 flex items-center justify-end gap-1.5'>
												<button
													type='button'
													disabled={idx === 0}
													onClick={() => moveCategory(idx, -1)}
													className='px-3 py-2.5 bg-zinc-100 hover:bg-zinc-200 border border-zinc-300 rounded-lg text-sm font-extrabold cursor-pointer disabled:opacity-35'
													title={t({ en: 'Move up', id: 'Geser ke atas' })}
												>
													↑
												</button>
												<button
													type='button'
													disabled={idx === catalog.categories.length - 1}
													onClick={() => moveCategory(idx, 1)}
													className='px-3 py-2.5 bg-zinc-100 hover:bg-zinc-200 border border-zinc-300 rounded-lg text-sm font-extrabold cursor-pointer disabled:opacity-35'
													title={t({ en: 'Move down', id: 'Geser ke bawah' })}
												>
													↓
												</button>
												<button
													type='button'
													onClick={() => handleDeleteCategory(idx)}
													className='px-3.5 py-2.5 bg-white hover:bg-red-50 text-red-700 border border-red-300 rounded-lg text-xs font-bold cursor-pointer'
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
					<div className='relative flex-1 min-h-0 flex flex-col'>
						{/* Toolbar */}
						<div className='shrink-0 px-4 sm:px-6 py-3 bg-[#F4F0E8] border-b border-zinc-300 space-y-2.5'>
							<div className='flex flex-wrap items-center justify-between gap-3'>
								{/* Ratio Tabs (Reels default, All far right) */}
								<div className='flex flex-wrap items-center gap-1.5'>
									{(
										[
											{ val: '9:16', label: `Reels (${ratioCounts.reels})` },
											{ val: '16:9', label: `YouTube (${ratioCounts.yt})` },
											{
												val: 'ALL',
												label: t({
													en: `All (${ratioCounts.all})`,
													id: `Semua (${ratioCounts.all})`,
												}),
											},
										] as const
									).map((tabItem) => (
										<button
											key={tabItem.val}
											type='button'
											onClick={() => {
												setRatioFilter(tabItem.val);
												setCategoryFilter('ALL');
											}}
											className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-bold border transition-colors cursor-pointer ${
												ratioFilter === tabItem.val
													? 'bg-zinc-950 text-white border-zinc-950'
													: 'bg-white border-zinc-300 text-zinc-800 hover:border-zinc-500'
											}`}
										>
											{tabItem.label}
										</button>
									))}
								</div>

								<div className='flex flex-wrap items-center gap-2.5 flex-1 justify-end'>
									<span className='hidden xl:inline-flex items-center px-3 py-1.5 rounded-md bg-white border border-zinc-300 text-xs font-medium text-zinc-600'>
										{canDragReorder
											? t({
													en: 'Drag card to reorder · Click card to edit · Click BTS pill for screenshots',
													id: 'Tarik kartu untuk urutkan · Klik kartu untuk edit · Klik badge BTS untuk screenshot',
												})
											: t({
													en: 'Clear filters/search to drag-reorder',
													id: 'Reset filter/cari untuk mengurutkan',
												})}
									</span>
									<div className='relative w-full sm:w-72'>
										<input
											type='text'
											value={search}
											onChange={(e) => setSearch(e.target.value)}
											placeholder={t({
												en: 'Search title or category...',
												id: 'Cari judul atau kategori...',
											})}
											className='w-full px-3.5 py-2 pr-8 rounded-lg bg-white border border-zinc-300 text-sm font-medium text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:border-zinc-900'
										/>
										{search && (
											<button
												type='button'
												onClick={() => setSearch('')}
												className='absolute right-2 top-1/2 -translate-y-1/2 px-1.5 py-0.5 rounded bg-zinc-200 hover:bg-zinc-300 text-zinc-800 text-xs font-bold cursor-pointer'
												aria-label='Clear search'
											>
												×
											</button>
										)}
									</div>
								</div>
							</div>

							{/* Quick Category Filter Pills */}
							<div className='flex flex-wrap items-center gap-1.5'>
								<button
									type='button'
									onClick={() => setCategoryFilter('ALL')}
									className={`px-3 py-1 rounded-full text-xs font-bold border cursor-pointer transition-colors ${
										categoryFilter === 'ALL'
											? 'bg-[#FFD426] text-zinc-950 border-zinc-950'
											: 'bg-white text-zinc-700 border-zinc-300 hover:border-zinc-500'
									}`}
								>
									{t({ en: 'All Categories', id: 'Semua Kategori' })}
								</button>
								{catalog.categories.map((cat) => {
									const count = categoryCountsForRatio.get(cat.id) ?? 0;
									if (count === 0) return null;
									const active = categoryFilter === cat.id;
									return (
										<button
											key={cat.id}
											type='button'
											onClick={() => setCategoryFilter(active ? 'ALL' : cat.id)}
											className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold border cursor-pointer transition-colors ${
												active
													? 'bg-zinc-950 text-white border-zinc-950'
													: 'bg-white text-zinc-700 border-zinc-300 hover:border-zinc-500'
											}`}
										>
											<span
												className='size-2 rounded-full border border-black/20'
												style={{ backgroundColor: cat.dotColor }}
											/>
											<span>{cat.label[lang] || cat.label.en || cat.label.id}</span>
											<span className={active ? 'text-zinc-300' : 'text-zinc-400'}>{count}</span>
										</button>
									);
								})}
							</div>
						</div>

						{/* Card Grid */}
						<div className='relative flex-1 min-h-0 flex flex-col'>
							{dragIdx !== null && (
								<>
									<div
										aria-hidden='true'
										className='pointer-events-none absolute inset-x-0 top-0 z-10 h-12 bg-amber-400/20 border-b border-amber-500/40 flex items-center justify-center'
									>
										<span className='px-3 py-0.5 rounded-full bg-zinc-950/90 text-amber-300 text-xs font-bold'>
											{t({
												en: '↑ Hold near top or scroll wheel to scroll up',
												id: '↑ Tahan di tepi atas atau putar scroll untuk naik',
											})}
										</span>
									</div>
									<div
										aria-hidden='true'
										className='pointer-events-none absolute inset-x-0 bottom-0 z-10 h-12 bg-amber-400/20 border-t border-amber-500/40 flex items-center justify-center'
									>
										<span className='px-3 py-0.5 rounded-full bg-zinc-950/90 text-amber-300 text-xs font-bold'>
											{t({
												en: '↓ Hold near bottom or scroll wheel to scroll down',
												id: '↓ Tahan di tepi bawah atau putar scroll untuk turun',
											})}
										</span>
									</div>
								</>
							)}

							<div
								ref={gridScrollRef}
								className='flex-1 overflow-y-auto overscroll-contain p-4 sm:p-6'
							>
								{visibleItems.length === 0 ? (
									<div className='max-w-md mx-auto my-12 p-6 rounded-xl bg-white border border-zinc-300 text-center space-y-3'>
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
												setCategoryFilter('ALL');
												setSearch('');
											}}
											className='px-4 py-2 rounded-lg bg-zinc-950 text-white text-xs font-bold cursor-pointer'
										>
											{t({ en: 'Reset Filters', id: 'Reset Filter' })}
										</button>
									</div>
								) : (
									<div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-4'>
										{visibleItems.map(({ video, index }, visiblePos) => (
											<VideoCard
												key={`${video.id}-${index}`}
												video={video}
												index={index}
												cat={categoryById.get(video.category)}
												lang={lang}
												canDragReorder={canDragReorder}
												isBeingEdited={editingIdx === index}
												isDraggingThis={dragIdx === index}
												isDropTarget={dropTargetIdx === index && dragIdx !== index}
												prevIndex={visiblePos > 0 ? visibleItems[visiblePos - 1].index : null}
												nextIndex={
													visiblePos < visibleItems.length - 1
														? visibleItems[visiblePos + 1].index
														: null
												}
												copiedVideoId={copiedVideoId}
												didDragRef={didDragRef}
												onPointerDown={handleCardPointerDown}
												onOpenEditor={openEditorFor}
												onReorder={reorderVideos}
												onCopyLink={(id) => void handleCopyVideoLink(id)}
											/>
										))}
									</div>
								)}
							</div>
						</div>
					</div>
				)}

				{/* WIDE, TABBED EDIT DRAWER */}
				{activeVideo && editingIdx !== null && (
					<div
						className='absolute inset-0 z-30 bg-zinc-950/60 flex justify-end'
						onClick={() => setEditingIdx(null)}
					>
						<aside
							className='w-full max-w-4xl h-full bg-[#EFECE5] border-l-2 border-zinc-950 shadow-2xl flex flex-col overflow-hidden'
							onClick={(e) => e.stopPropagation()}
						>
							{/* Drawer Header + Prev/Next Video */}
							<div className='shrink-0 px-5 sm:px-6 py-3.5 bg-[#14181F] text-white border-b-2 border-zinc-950 flex flex-wrap items-center justify-between gap-3'>
								<div className='min-w-0 flex-1'>
									<div className='flex items-center gap-2'>
										<span className='px-2 py-0.5 rounded bg-[#FFD426] text-zinc-950 font-mono text-xs font-extrabold'>
											#{String(editingIdx + 1).padStart(2, '0')}
										</span>
										<span className='text-xs font-mono font-bold text-zinc-300'>
											{activeVideo.aspectRatio === '9:16' ? 'Reels (9:16)' : 'YouTube (16:9)'} ·{' '}
											{activeVideo.durationLabel}
										</span>
									</div>
									<h3 className='mt-1 font-display font-extrabold text-base sm:text-lg text-white truncate'>
										{activeVideo.title[lang] ||
											activeVideo.title.en ||
											activeVideo.title.id ||
											activeVideo.id}
									</h3>
								</div>

								<div className='flex items-center gap-1.5 shrink-0'>
									<button
										type='button'
										onClick={() => void handleCopyVideoLink(activeVideo.id)}
										title={getVideoShareUrl(activeVideo.id)}
										className={`px-3 py-1.5 rounded-lg border text-xs font-extrabold cursor-pointer transition-colors ${
											copiedVideoId === activeVideo.id
												? 'bg-emerald-400 border-emerald-200 text-zinc-950'
												: 'bg-[#FFD426] hover:bg-[#F5C518] border-amber-200 text-zinc-950'
										}`}
									>
										{copiedVideoId === activeVideo.id
											? t({ en: '✓ Copied', id: '✓ Disalin' })
											: t({ en: 'Copy Link', id: 'Salin Link' })}
									</button>
									<button
										type='button'
										disabled={activeVisiblePos <= 0}
										onClick={() => {
											if (activeVisiblePos > 0) {
												setEditingIdx(visibleItems[activeVisiblePos - 1].index);
											}
										}}
										className='px-3 py-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-white border border-zinc-600 text-xs font-bold cursor-pointer disabled:opacity-35 disabled:cursor-not-allowed'
										title={t({ en: 'Previous video', id: 'Video sebelumnya' })}
									>
										← {t({ en: 'Prev', id: 'Sblm' })}
									</button>
									<button
										type='button'
										disabled={activeVisiblePos < 0 || activeVisiblePos >= visibleItems.length - 1}
										onClick={() => {
											if (activeVisiblePos >= 0 && activeVisiblePos < visibleItems.length - 1) {
												setEditingIdx(visibleItems[activeVisiblePos + 1].index);
											}
										}}
										className='px-3 py-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-white border border-zinc-600 text-xs font-bold cursor-pointer disabled:opacity-35 disabled:cursor-not-allowed'
										title={t({ en: 'Next video', id: 'Video berikutnya' })}
									>
										{t({ en: 'Next', id: 'Lanjut' })} →
									</button>
									<button
										type='button'
										onClick={() => setEditingIdx(null)}
										aria-label={t({ en: 'Close editor', id: 'Tutup editor' })}
										className='ml-1 inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white border border-white/20 text-xs font-bold cursor-pointer'
									>
										<span aria-hidden='true'>✕</span>
										{t({ en: 'Close', id: 'Tutup' })}
									</button>
								</div>
							</div>

							{/* Clear Section Navigation Tabs */}
							<nav
								role='tablist'
								aria-label={t({ en: 'Edit sections', id: 'Bagian edit' })}
								className='shrink-0 px-4 sm:px-6 py-2.5 bg-[#F7F4ED] border-b border-zinc-300 flex flex-wrap items-center gap-1.5'
							>
								{(
									[
										{ id: 'media', label: t({ en: '1. Media & Format', id: '1. Media & Format' }) },
										{ id: 'copy', label: t({ en: '2. Card Copy & Labels', id: '2. Teks & Label' }) },
										{ id: 'details', label: t({ en: '3. Story & Tech', id: '3. Cerita & Teknis' }) },
										{
											id: 'bts',
											label: t({
												en: `4. BTS Screenshots (${btsCountActive})`,
												id: `4. Screenshot BTS (${btsCountActive})`,
											}),
										},
										{ id: 'all', label: t({ en: 'Show All', id: 'Semua' }) },
									] as const
								).map((tabItem) => {
									const active = editorTab === tabItem.id;
									return (
										<button
											key={tabItem.id}
											type='button'
											role='tab'
											aria-selected={active}
											onClick={() => setEditorTab(tabItem.id)}
											className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-extrabold border cursor-pointer transition-colors ${
												active
													? tabItem.id === 'bts'
														? 'bg-[#3886C0] text-white border-zinc-950'
														: 'bg-zinc-950 text-white border-zinc-950'
													: 'bg-white text-zinc-800 border-zinc-300 hover:border-zinc-600'
											}`}
										>
											{tabItem.label}
										</button>
									);
								})}
							</nav>

							{/* Tabbed Drawer Body */}
							<div
								ref={drawerScrollRef}
								className='flex-1 overflow-y-auto overscroll-contain p-5 sm:p-6 space-y-5'
							>
								{/* 1. MEDIA & FORMAT */}
								{showSection('media') && (
									<section className='rounded-xl bg-white border border-zinc-300 overflow-hidden shadow-xs'>
										<div className='px-5 py-3 bg-[#F7F4ED] border-b border-zinc-200 flex items-center justify-between gap-2'>
											<span className='text-sm font-extrabold text-zinc-900'>
												{t({ en: 'Thumbnail, Video File & Format', id: 'Thumbnail, File Video & Format' })}
											</span>
											<span className='text-xs font-mono font-bold text-zinc-600'>
												{activeVideo.aspectRatio === '9:16' ? 'Reels' : 'YouTube'}
											</span>
										</div>
										<div className='p-5 space-y-5'>
											<div className='flex flex-col sm:flex-row sm:items-center gap-4'>
												<div className='w-44 aspect-video rounded-lg border border-zinc-300 bg-zinc-950 overflow-hidden shrink-0 flex items-center justify-center'>
													<img
														src={activeVideo.thumbnailPath}
														alt=''
														decoding='async'
														className={
															activeVideo.aspectRatio === '9:16'
																? 'h-full aspect-[9/16] object-cover border-x border-white/15'
																: 'w-full h-full object-cover'
														}
													/>
												</div>
												<div className='flex-1 min-w-0 space-y-2.5'>
													<div className='flex flex-wrap items-center justify-between gap-2'>
														<span className='text-xs font-bold text-zinc-800'>
															{t({ en: 'Poster Thumbnail', id: 'Thumbnail Poster' })}
														</span>
														<button
															type='button'
															onClick={() => setShowThumbPicker((s) => !s)}
															className='px-3 py-1.5 rounded-lg bg-[#FFD426] hover:bg-[#F5C518] border border-zinc-950 text-zinc-950 text-xs font-extrabold cursor-pointer'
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
														className={`${INPUT_CLS} font-mono text-xs`}
													/>
												</div>
											</div>

											{showThumbPicker && assets.thumbnails.length > 0 && (
												<div className='p-3 rounded-lg bg-zinc-100 border border-zinc-300 grid grid-cols-4 sm:grid-cols-6 gap-2 max-h-56 overflow-y-auto'>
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
																<img
																	src={thumbPath}
																	alt=''
																	loading='lazy'
																	decoding='async'
																	className='w-full h-full object-contain'
																/>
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

											<div className='grid grid-cols-1 sm:grid-cols-3 gap-4'>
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
																className={`py-2.5 rounded-lg text-xs font-extrabold border cursor-pointer transition-colors ${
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
														{t({ en: 'Spoken Language', id: 'Bahasa Audio' })}
													</span>
													<div className='grid grid-cols-2 gap-1.5'>
														{(['EN', 'ID'] as const).map((spokenLang) => (
															<button
																key={spokenLang}
																type='button'
																onClick={() =>
																	updateActiveVideo((v) => ({ ...v, language: spokenLang }))
																}
																className={`py-2.5 rounded-lg text-xs font-extrabold border cursor-pointer transition-colors ${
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
											</div>
										</div>
									</section>
								)}

								{/* 2. CARD COPY & LABELS */}
								{showSection('copy') && (
									<section className='rounded-xl bg-white border border-zinc-300 overflow-hidden shadow-xs'>
										<div className='px-5 py-3 bg-[#F7F4ED] border-b border-zinc-200 flex flex-wrap items-center justify-between gap-2'>
											<span className='text-sm font-extrabold text-zinc-900'>
												{t({ en: 'Card Copy & Category Labels', id: 'Teks Kartu & Label Kategori' })}
											</span>
											<div className='inline-flex rounded-lg bg-zinc-200 p-0.5 border border-zinc-300'>
												{(['en', 'id'] as const).map((langKey) => {
													const hasTitle = Boolean(activeVideo.title[langKey]?.trim());
													return (
														<button
															key={langKey}
															type='button'
															onClick={() => setEditLang(langKey)}
															className={`inline-flex items-center gap-1.5 px-3.5 py-1 rounded-md text-xs font-bold cursor-pointer ${
																editLang === langKey
																	? 'bg-zinc-950 text-white'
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

										<div className='p-5 space-y-4'>
											<div className='grid grid-cols-1 sm:grid-cols-2 gap-4'>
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

											<div>
												<span className={LABEL_CLS}>
													{t({ en: 'Category Filter Tab', id: 'Kategori Filter' })}
												</span>
												<div className='flex flex-wrap gap-2'>
													{catalog?.categories.map((cat) => {
														const active = activeVideo.category === cat.id;
														return (
															<button
																key={cat.id}
																type='button'
																onClick={() =>
																	updateActiveVideo((v) => ({ ...v, category: cat.id }))
																}
																className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-bold border cursor-pointer transition-colors ${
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
													{t({
														en: 'Project Type Label (Shown on Card)',
														id: 'Label Jenis Proyek (Tampil di Kartu)',
													})}
												</span>
												<div className='flex flex-wrap gap-2'>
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
																className={`px-3.5 py-2 rounded-full text-xs font-bold border cursor-pointer transition-colors ${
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
								)}

								{/* 3. STORY & TECHNICAL DETAILS */}
								{showSection('details') && (
									<section className='rounded-xl bg-white border border-zinc-300 overflow-hidden shadow-xs'>
										<div className='px-5 py-3 bg-[#F7F4ED] border-b border-zinc-200 flex flex-wrap items-center justify-between gap-2'>
											<span className='text-sm font-extrabold text-zinc-900'>
												{t({
													en: 'Popup Case Study & Technical Details',
													id: 'Detail Studi Kasus Popup & Teknis',
												})}
											</span>
											<div className='inline-flex rounded-lg bg-zinc-200 p-0.5 border border-zinc-300'>
												{(['en', 'id'] as const).map((langKey) => (
													<button
														key={langKey}
														type='button'
														onClick={() => setEditLang(langKey)}
														className={`px-3 py-1 rounded-md text-xs font-bold cursor-pointer ${
															editLang === langKey
																? 'bg-zinc-950 text-white'
																: 'text-zinc-700 hover:text-zinc-950'
														}`}
													>
														{langKey === 'en' ? 'English' : 'Indonesia'}
													</button>
												))}
											</div>
										</div>

										<div className='p-5 space-y-4'>
											<div className='grid grid-cols-1 sm:grid-cols-2 gap-4'>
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

											<div className='grid grid-cols-1 sm:grid-cols-2 gap-4'>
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

											<div className='grid grid-cols-1 sm:grid-cols-2 gap-4'>
												<div>
													<label className={LABEL_CLS}>{`Hook (${editLang.toUpperCase()})`}</label>
													<textarea
														rows={3}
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
														rows={3}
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
											</div>

											<div className='grid grid-cols-1 sm:grid-cols-2 gap-4'>
												<div>
													<label className={LABEL_CLS}>
														{t({
															en: `Visual Craft (${editLang.toUpperCase()})`,
															id: `Teknik Visual (${editLang.toUpperCase()})`,
														})}
													</label>
													<textarea
														rows={3}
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
														rows={3}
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
																		en:
																			editLang === 'en'
																				? e.target.value
																				: (v.disclaimer?.en ?? e.target.value),
																		id:
																			editLang === 'id'
																				? e.target.value
																				: (v.disclaimer?.id ?? e.target.value),
																	}
																: null,
														}))
													}
													className={INPUT_CLS}
												/>
											</div>
										</div>
									</section>
								)}

								{/* 4. BEHIND-THE-SCENES (BTS) SCREENSHOTS */}
								{showSection('bts') && (
									<section className='rounded-xl bg-white border border-zinc-300 overflow-hidden shadow-xs'>
										<div className='px-5 py-3 bg-[#F7F4ED] border-b border-zinc-200 flex flex-wrap items-center justify-between gap-2'>
											<div className='flex items-center gap-2'>
												<span className='text-sm font-extrabold text-zinc-900'>
													{t({
														en: 'Behind-the-Scenes (BTS) Tabs',
														id: 'Tab Balik Layar (BTS)',
													})}
												</span>
												<span className='px-2 py-0.5 rounded bg-zinc-200 text-zinc-800 font-mono text-xs font-bold'>
													{btsCountActive}
												</span>
											</div>
											<button
												type='button'
												onClick={handleAddBtsTab}
												className='px-3.5 py-1.5 rounded-lg bg-[#FFD426] hover:bg-[#F5C518] border border-zinc-950 text-zinc-950 text-xs font-extrabold cursor-pointer'
											>
												{t({ en: '+ Add BTS Tab', id: '+ Tambah Tab BTS' })}
											</button>
										</div>

										<div className='p-5 space-y-4'>
											{(activeVideo.breakdownImages ?? []).length === 0 ? (
												<div className='p-6 rounded-xl bg-zinc-50 border border-dashed border-zinc-300 text-center space-y-2'>
													<p className='text-sm font-bold text-zinc-700'>
														{t({
															en: 'No BTS screenshots attached to this video yet.',
															id: 'Belum ada screenshot BTS di video ini.',
														})}
													</p>
													<p className='text-xs text-zinc-500'>
														{t({
															en: 'Add Timeline, Fusion Nodes, Color Page, or Before/After screenshots to display tabs inside this video popup.',
															id: 'Tambahkan screenshot Timeline, Node Fusion, Color Page, atau Before/After agar muncul sebagai tab di popup video.',
														})}
													</p>
												</div>
											) : (
												(activeVideo.breakdownImages ?? []).map((shot, shotIdx, arr) => {
													const isGalleryOpen = openBtsGalleryIdx === shotIdx;
													const isUploading = uploadingBtsIdx === shotIdx;
													const btsList = assets.btsImages ?? [];
													return (
														<div
															key={`bts-${shotIdx}`}
															className='rounded-xl border border-zinc-300 bg-[#FAF8F3] p-4 space-y-3'
														>
															<div className='flex items-center justify-between gap-2'>
																<div className='flex items-center gap-2 min-w-0'>
																	<span className='px-2 py-0.5 rounded bg-[#3886C0] text-white font-mono text-xs font-extrabold shrink-0'>
																		BTS #{String(shotIdx + 1).padStart(2, '0')}
																	</span>
																	<span className='text-sm font-bold text-zinc-900 truncate'>
																		{shot.label[lang] ||
																			shot.label.en ||
																			shot.label.id ||
																			t({ en: 'Untitled Tab', id: 'Tab Tanpa Label' })}
																	</span>
																</div>
																<div className='flex items-center gap-1.5 shrink-0'>
																	<button
																		type='button'
																		disabled={shotIdx === 0}
																		onClick={() => handleMoveBtsTab(shotIdx, -1)}
																		className='px-2.5 py-1 rounded bg-white hover:bg-zinc-200 border border-zinc-300 text-xs font-extrabold cursor-pointer disabled:opacity-35 disabled:cursor-not-allowed'
																		title={t({ en: 'Move up', id: 'Geser naik' })}
																	>
																		↑
																	</button>
																	<button
																		type='button'
																		disabled={shotIdx === arr.length - 1}
																		onClick={() => handleMoveBtsTab(shotIdx, 1)}
																		className='px-2.5 py-1 rounded bg-white hover:bg-zinc-200 border border-zinc-300 text-xs font-extrabold cursor-pointer disabled:opacity-35 disabled:cursor-not-allowed'
																		title={t({ en: 'Move down', id: 'Geser turun' })}
																	>
																		↓
																	</button>
																	<button
																		type='button'
																		onClick={() => handleDeleteBtsTab(shotIdx)}
																		className='px-2.5 py-1 rounded bg-white hover:bg-red-50 text-red-700 border border-red-300 text-xs font-bold cursor-pointer'
																	>
																		{t({ en: 'Remove', id: 'Hapus' })}
																	</button>
																</div>
															</div>

															<div className='flex flex-col sm:flex-row sm:items-start gap-4'>
																<div className='w-full sm:w-52 aspect-video rounded-lg border border-zinc-300 bg-zinc-950 overflow-hidden shrink-0 flex items-center justify-center'>
																	{shot.src ? (
																		<img
																			src={shot.src}
																			alt=''
																			decoding='async'
																			className='w-full h-full object-contain'
																		/>
																	) : (
																		<span className='text-xs font-mono text-zinc-400'>
																			{t({ en: 'No image', id: 'Belum ada' })}
																		</span>
																	)}
																</div>

																<div className='flex-1 min-w-0 space-y-2.5'>
																	<div className='flex flex-wrap items-center gap-2'>
																		<button
																			type='button'
																			onClick={() =>
																				setOpenBtsGalleryIdx(isGalleryOpen ? null : shotIdx)
																			}
																			className='px-3 py-1.5 rounded-lg bg-white hover:bg-zinc-100 border border-zinc-300 text-zinc-900 text-xs font-bold cursor-pointer'
																		>
																			{isGalleryOpen
																				? t({ en: 'Close Folder', id: 'Tutup Galeri' })
																				: t({ en: 'Pick from BTS Folder', id: 'Pilih dari Folder BTS' })}
																		</button>

																		<label className='px-3 py-1.5 rounded-lg bg-zinc-950 hover:bg-zinc-800 text-white text-xs font-bold cursor-pointer inline-flex items-center'>
																			{isUploading
																				? t({ en: 'Uploading...', id: 'Mengunggah...' })
																				: t({ en: 'Upload Photo', id: 'Upload Foto' })}
																			<input
																				type='file'
																				accept='image/webp,image/png,image/jpeg'
																				disabled={isUploading}
																				className='hidden'
																				onChange={(e) => {
																					const picked = e.target.files?.[0];
																					if (picked) void handleUploadBtsFile(shotIdx, picked);
																					e.target.value = '';
																				}}
																			/>
																		</label>
																	</div>

																	<input
																		type='text'
																		value={shot.src}
																		onChange={(e) =>
																			handleUpdateBtsTab(shotIdx, (s) => ({
																				...s,
																				src: e.target.value,
																			}))
																		}
																		placeholder='/images/bts/file-name.webp'
																		className={`${INPUT_CLS} py-2 text-xs font-mono`}
																	/>

																	<div className='grid grid-cols-1 sm:grid-cols-2 gap-2.5'>
																		<div>
																			<label className='block text-xs font-bold text-zinc-700 mb-1'>
																				{t({ en: 'Tab Label (EN)', id: 'Label Tab (EN)' })}
																			</label>
																			<input
																				type='text'
																				value={shot.label.en}
																				onChange={(e) =>
																					handleUpdateBtsTab(shotIdx, (s) => ({
																						...s,
																						label: { ...s.label, en: e.target.value },
																					}))
																				}
																				placeholder='Timeline / Fusion Nodes'
																				className={`${INPUT_CLS} py-2 text-xs`}
																			/>
																		</div>
																		<div>
																			<label className='block text-xs font-bold text-zinc-700 mb-1'>
																				{t({ en: 'Tab Label (ID)', id: 'Label Tab (ID)' })}
																			</label>
																			<input
																				type='text'
																				value={shot.label.id}
																				onChange={(e) =>
																					handleUpdateBtsTab(shotIdx, (s) => ({
																						...s,
																						label: { ...s.label, id: e.target.value },
																					}))
																				}
																				placeholder='Timeline / Node Fusion'
																				className={`${INPUT_CLS} py-2 text-xs`}
																			/>
																		</div>
																	</div>
																</div>
															</div>

															{isGalleryOpen && (
																<div className='p-2.5 rounded-lg bg-zinc-100 border border-zinc-300 grid grid-cols-2 sm:grid-cols-4 gap-2 max-h-60 overflow-y-auto'>
																	{btsList.length === 0 ? (
																		<p className='col-span-full text-xs text-zinc-500 p-1'>
																			{t({
																				en: 'Folder public/images/bts/ is empty. Click Upload Photo to add one.',
																				id: 'Folder public/images/bts/ kosong. Klik Upload Foto untuk menambahkan.',
																			})}
																		</p>
																	) : (
																		btsList.map((imgPath) => {
																			const selected = shot.src === imgPath;
																			const shortName = imgPath.split('/').pop() ?? imgPath;
																			return (
																				<button
																					key={imgPath}
																					type='button'
																					onClick={() => {
																						handleUpdateBtsTab(shotIdx, (s) => ({
																							...s,
																							src: imgPath,
																						}));
																						setOpenBtsGalleryIdx(null);
																					}}
																					className={`rounded-md overflow-hidden border-2 bg-zinc-950 text-left cursor-pointer ${
																						selected
																							? 'border-amber-500 ring-2 ring-amber-400'
																							: 'border-zinc-300 hover:border-zinc-900'
																					}`}
																					title={shortName}
																				>
																					<div className='aspect-video bg-zinc-950 overflow-hidden'>
																						<img
																							src={imgPath}
																							alt=''
																							loading='lazy'
																							decoding='async'
																							className='w-full h-full object-contain'
																						/>
																					</div>
																					<span className='block px-1.5 py-1 bg-white text-[10px] font-mono text-zinc-700 truncate'>
																						{shortName}
																					</span>
																				</button>
																			);
																		})
																	)}
																</div>
															)}

															<div className='grid grid-cols-1 sm:grid-cols-2 gap-2.5'>
																<div>
																	<label className='block text-xs font-bold text-zinc-700 mb-1'>
																		{t({ en: 'Caption (EN)', id: 'Keterangan (EN)' })}
																	</label>
																	<textarea
																		rows={2}
																		value={shot.caption.en}
																		onChange={(e) =>
																			handleUpdateBtsTab(shotIdx, (s) => ({
																				...s,
																				caption: { ...s.caption, en: e.target.value },
																			}))
																		}
																		placeholder='Short technical note shown under the screenshot'
																		className={`${INPUT_CLS} py-2 text-xs leading-relaxed resize-y`}
																	/>
																</div>
																<div>
																	<label className='block text-xs font-bold text-zinc-700 mb-1'>
																		{t({ en: 'Caption (ID)', id: 'Keterangan (ID)' })}
																	</label>
																	<textarea
																		rows={2}
																		value={shot.caption.id}
																		onChange={(e) =>
																			handleUpdateBtsTab(shotIdx, (s) => ({
																				...s,
																				caption: { ...s.caption, id: e.target.value },
																			}))
																		}
																		placeholder='Keterangan teknis singkat di bawah gambar'
																		className={`${INPUT_CLS} py-2 text-xs leading-relaxed resize-y`}
																	/>
																</div>
															</div>
														</div>
													);
												})
											)}
										</div>
									</section>
								)}
							</div>

							{/* Drawer Footer */}
							<div className='shrink-0 px-5 sm:px-6 py-3.5 bg-white border-t-2 border-zinc-300 flex flex-wrap items-center justify-between gap-2'>
								<button
									type='button'
									onClick={() => handleDeleteVideo(editingIdx)}
									className='px-3.5 py-2 rounded-lg bg-white hover:bg-red-50 text-red-700 border border-red-300 text-xs sm:text-sm font-bold cursor-pointer'
								>
									{t({ en: 'Delete This Video', id: 'Hapus Video Ini' })}
								</button>
								<div className='flex items-center gap-2'>
									{isDirty && (
										<button
											type='button'
											disabled={saving}
											onClick={handleSave}
											className='px-4 py-2 rounded-lg bg-emerald-400 hover:bg-emerald-300 text-zinc-950 border border-emerald-600 text-xs sm:text-sm font-extrabold cursor-pointer disabled:opacity-50'
										>
											{saving
												? t({ en: 'Saving...', id: 'Menyimpan...' })
												: t({ en: 'Save Changes', id: 'Simpan' })}
										</button>
									)}
									<button
										type='button'
										onClick={() => setEditingIdx(null)}
										className='px-4 py-2 rounded-lg bg-zinc-950 hover:bg-zinc-800 text-white text-xs sm:text-sm font-bold cursor-pointer'
									>
										{t({ en: 'Done Editing', id: 'Selesai Edit' })}
									</button>
								</div>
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

			{/* Direct-DOM drag ghost (zero React re-renders per mousemove) */}
			{dragIdx !== null && catalog?.videos[dragIdx] && (
				<div
					ref={dragGhostRef}
					aria-hidden='true'
					className='pointer-events-none fixed left-0 top-0 z-[260] w-60 rounded-xl bg-white border-2 border-zinc-950 shadow-2xl overflow-hidden flex items-center gap-2.5 p-2 will-change-transform'
					style={{ transform: 'translate3d(-9999px, -9999px, 0)' }}
				>
					<div className='shrink-0 w-10 aspect-[9/16] rounded-md bg-zinc-950 overflow-hidden'>
						<img
							src={catalog.videos[dragIdx].thumbnailPath}
							alt=''
							className='w-full h-full object-cover'
						/>
					</div>
					<div className='min-w-0 flex-1'>
						<span className='inline-block px-1.5 py-0.5 rounded bg-zinc-950 text-[#FFD426] font-mono text-[10px] font-extrabold'>
							#{String(dragIdx + 1).padStart(2, '0')}
						</span>
						<p className='mt-0.5 text-xs font-extrabold text-zinc-950 line-clamp-2 leading-tight'>
							{catalog.videos[dragIdx].title[lang] ||
								catalog.videos[dragIdx].title.en ||
								catalog.videos[dragIdx].id}
						</p>
					</div>
				</div>
			)}
		</div>
	);
}
