import { useState } from 'react';
import {
	ArrowUpRightIcon,
	ChevronLeftIcon,
	ChevronRightIcon,
	DownloadIcon,
} from '../components/Icons';
import TitleHeader from '../components/TitleHeader';
import { useLanguage } from '../context/useLanguage';
import { useDesignVariant } from '../context/DesignVariantContext';
import {
	HandInkedSparkles,
	MarginCallout,
	PeekingStarburst,
	PhotoCornerMount,
} from '../components/HandcraftArt';
import { SpaghettiBackdropArt } from '../components/SpaghettiBackdropArt';
import {
	CERTIFICATES,
	EXPERIENCE_CARDS,
	FIELD_ARCHIVE_PHOTOS,
	FILM_CREDITS,
	getLocalizedCvLink,
	PUBLIC_CONTACT,
} from '../data/portfolioData';

const ExperienceSection = () => {
	const { lang, t } = useLanguage();
	const { isDark, isHandcraft } = useDesignVariant();
	const hasThickBezel = isHandcraft;
	const [archiveIdx, setArchiveIdx] = useState(0);
	const [archiveTab, setArchiveTab] = useState<'credits' | 'certs'>('credits');

	const totalPhotos = FIELD_ARCHIVE_PHOTOS.length;
	const activePhoto = FIELD_ARCHIVE_PHOTOS[archiveIdx] ?? FIELD_ARCHIVE_PHOTOS[0];

	const handlePrevPhoto = () => {
		setArchiveIdx((prev) => (prev - 1 + totalPhotos) % totalPhotos);
	};

	const handleNextPhoto = () => {
		setArchiveIdx((prev) => (prev + 1) % totalPhotos);
	};

	return (
		<section
			id='experience'
			className='substrate-studio-slate relative overflow-x-clip py-16 sm:py-24 scroll-mt-20'
		>
			<SpaghettiBackdropArt section='experience' />
			<div className='max-w-7xl mx-auto px-5 md:px-10 relative z-10'>
				<TitleHeader
					figCode='FIG.04'
					sub={t({
						en: 'CREDITS & CREDENTIALS',
						id: 'REKAM JEJAK & SERTIFIKAT',
					})}
					title={t({
						en: 'Experience, Film Credits & Credentials',
						id: 'Pengalaman, Kredit Film & Sertifikat',
					})}
					badgeColor='yellow'
					onDarkMat={isDark}
					description={t({
						en: 'Film & TV education, studio post-production experience, and verified certifications.',
						id: 'Pendidikan film, pengalaman pascaproduksi studio, dan sertifikasi resmi.',
					})}
				/>

				{/* Top Editorial Profile + Interactive Field Archive Row */}
				<div className='mt-12 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch'>
					{/* Left Plate: Creator Profile Dossier */}
					<div className='lg:col-span-7 ds-editorial-surface overflow-hidden flex flex-col'>
						<div className='flex items-center justify-between gap-2 px-5 py-2.5 bg-[var(--bg-card-subtle)] border-b border-[var(--border-subtle)]'>
							<div className='flex items-center gap-2 min-w-0 flex-1'>
								<span className='size-2 rounded-full bg-[var(--accent-primary)] inline-block shrink-0' />
								<span className='font-mono text-[11px] font-black text-[var(--ink-primary)] tracking-wider truncate'>
									{t({ en: 'EDITOR PROFILE', id: 'PROFIL EDITOR' })}
								</span>
							</div>
							<span className='px-2 py-0.5 rounded-[3px] bg-[var(--ink-primary)] text-[var(--accent-highlight)] font-mono text-[10px] font-black shrink-0 select-none'>
								ID / EN
							</span>
						</div>

						<div className='p-5 sm:p-6 bg-[var(--bg-card)] flex-1 flex items-center'>
							<div className='grid grid-cols-1 sm:grid-cols-12 gap-5 items-center w-full'>
								<figure className='sm:col-span-5 rounded-[var(--radius-control)] border border-[var(--border-color)] bg-[#14171D] overflow-hidden'>
									<div className='aspect-[4/5] w-full overflow-hidden'>
										<img
											src='/images/me/studio/profile-afe-desk.webp'
											alt={t({
												en: 'Kristianto at a video editing workstation',
												id: 'Kristianto di meja kerja video editing',
											})}
											loading='lazy'
											className='w-full h-full object-cover object-top'
										/>
									</div>
									<figcaption className='px-2.5 py-1.5 border-t border-[var(--border-color)] bg-[#111111] font-mono text-[10px] font-bold flex items-center justify-between gap-2'>
										<span className='text-[#F7F2E7] truncate'>KRISTIANTO, S.SN</span>
										<span className='text-[var(--accent-highlight)] shrink-0'>EDITING DESK</span>
									</figcaption>
								</figure>

								<div className='sm:col-span-7 space-y-3.5'>
									<div>
										<h3 className='ds-heading-editorial text-2xl sm:text-[28px] leading-tight text-[var(--ink-primary)]'>
											Kristianto
										</h3>
										<p className='font-mono text-xs font-bold text-[var(--accent-primary)] mt-0.5'>
											{t({
												en: 'Video Editor & Creative Technologist',
												id: 'Video Editor & Creative Video Producer',
											})}
										</p>
									</div>

									<p className='text-sm text-[var(--ink-secondary)] leading-relaxed'>
										{t({
											en: 'Cum Laude Television & Film graduate (GPA 3.76, ISI Padang Panjang) with post-production experience across music videos, TV, and digital content. Pairs cinematic pacing and verified storytelling with code-driven Canvas 2D / WebGL2 motion.',
											id: 'Lulusan Cum Laude S-1 Televisi & Film (IPK 3,76, ISI Padang Panjang) dengan pengalaman pascaproduksi video musik, TV, dan konten digital. Memadukan ritme editing sinematik dengan animasi berbasis kode (Canvas 2D / WebGL2).',
										})}
									</p>

									{/* Focused CTA Hierarchy + Subtle Text Links */}
									<div className='flex flex-wrap items-center gap-3 pt-1'>
										<a
											href='#contact'
											data-sfx='keycap'
											className='ds-btn-primary inline-flex items-center gap-1.5 px-4 py-2 font-display font-black text-xs'
										>
											{t({ en: 'Discuss a Project', id: 'Diskusi Proyek' })}
										</a>
										{(() => {
											const cv = getLocalizedCvLink(lang);
											return (
												<a
													href={cv.href}
													target='_blank'
													rel='noopener noreferrer'
													data-sfx='keycap'
													className='ds-btn-secondary inline-flex items-center gap-1.5 px-3.5 py-2 font-mono font-black text-xs'
												>
													<DownloadIcon className='size-3.5 shrink-0' />
													<span>{cv.label}</span>
												</a>
											);
										})()}
										<a
											href={PUBLIC_CONTACT.linkedin}
											target='_blank'
											rel='noopener noreferrer'
											data-sfx='portal'
											className='inline-flex items-center gap-1 font-mono font-bold text-xs text-[var(--accent-secondary)] hover:text-[var(--accent-primary)] underline underline-offset-4 transition-colors'
										>
											<span>LinkedIn</span>
											<ArrowUpRightIcon className='size-3.5' />
										</a>
										<a
											href={PUBLIC_CONTACT.instagram}
											target='_blank'
											rel='noopener noreferrer'
											data-sfx='portal'
											className='inline-flex items-center gap-1 font-mono font-bold text-xs text-[var(--accent-secondary)] hover:text-[var(--accent-primary)] underline underline-offset-4 transition-colors'
										>
											<span>Instagram</span>
											<ArrowUpRightIcon className='size-3.5' />
										</a>
									</div>
								</div>
							</div>
						</div>
					</div>

					{/* Right Plate: Interactive Behind-The-Scenes & Milestone Photo Switcher */}
					<div className='lg:col-span-5 relative flex flex-col'>
						{isHandcraft && (
							<>
								<PeekingStarburst
									className='hidden sm:block absolute -top-9 -right-7 w-20 h-20 z-0'
									fill='#EFE8D8'
								/>
								<MarginCallout
									onDarkMat={isDark}
									direction='down-right'
									label={t({
										en: 'Real studio & set archive',
										id: 'Arsip asli studio & set',
									})}
									className='hidden md:inline-flex absolute -top-11 left-8 z-20'
								/>
								<PhotoCornerMount
									corner='top-left'
									className='hidden sm:block absolute -top-1.5 -left-1.5 w-8 h-8 z-20'
								/>
								<PhotoCornerMount
									corner='top-right'
									className='hidden sm:block absolute -top-1.5 -right-1.5 w-8 h-8 z-20'
								/>
								<HandInkedSparkles
									className='hidden sm:block absolute -bottom-6 -left-5 w-12 h-10 z-20'
									fill='#EFE8D8'
								/>
							</>
						)}
					<div
						className={`relative z-10 flex-1 overflow-hidden flex flex-col ${
							hasThickBezel ? 'ds-handcraft-frame-mustard' : 'ds-editorial-surface'
						}`}
					>
						<div className={hasThickBezel ? 'ds-handcraft-inner-paper flex-1 flex flex-col overflow-hidden' : 'flex-1 flex flex-col'}>
						<div className='flex items-center justify-between gap-2 px-4 py-2.5 bg-[var(--bg-card-subtle)] border-b border-[var(--border-subtle)]'>
							<div className='flex items-center gap-2 min-w-0 flex-1'>
								<span className='size-2 rounded-full bg-[var(--accent-secondary)] inline-block shrink-0' />
								<span className='font-mono text-[11px] font-black text-[var(--ink-primary)] tracking-wider truncate'>
									{t({ en: 'FIELD ARCHIVE', id: 'ARSIP LAPANGAN' })}
								</span>
							</div>
							<span className='px-2 py-0.5 rounded-[3px] bg-[var(--ink-primary)] text-[var(--bg-card)] font-mono text-[10px] font-black ds-tabular shrink-0 select-none'>
								{String(archiveIdx + 1).padStart(2, '0')} / {String(totalPhotos).padStart(2, '0')}
							</span>
						</div>

						<div className='p-4 sm:p-5 bg-[var(--bg-card)] flex-1 flex flex-col justify-between gap-3.5'>
							<div className='relative aspect-[4/3] w-full rounded-[var(--radius-control)] border border-[var(--border-color)] substrate-carbon overflow-hidden'>
								<img
									src={activePhoto.imagePath}
									alt=''
									aria-hidden='true'
									loading='lazy'
									decoding='async'
									className='absolute inset-0 w-full h-full object-cover scale-110 opacity-25 blur-md pointer-events-none select-none'
								/>
								<img
									src={activePhoto.imagePath}
									alt={t(activePhoto.title)}
									loading='lazy'
									className='relative z-10 w-full h-full object-contain p-2'
								/>
								<span className='ds-tape absolute top-2.5 left-2.5 z-20 px-2 py-0.5 rounded-[3px] font-mono text-[10px] font-black'>
									{t(activePhoto.tag)}
								</span>
							</div>

							<div className='space-y-3'>
								<div className='pt-1 space-y-1'>
									<h3 className='font-display font-extrabold text-sm sm:text-base text-[var(--ink-primary)] leading-snug'>
										{t(activePhoto.title)}
									</h3>
									<p className='text-xs text-[var(--ink-secondary)] leading-relaxed'>
										{t(activePhoto.caption)}
									</p>
								</div>

								<div className='flex items-center justify-between gap-2 pt-2 border-t border-dashed border-[var(--border-subtle)]'>
									<button
										type='button'
										onClick={handlePrevPhoto}
										data-sfx='shutter'
										aria-label={t({ en: 'Previous archive photo', id: 'Foto arsip sebelumnya' })}
										className='ds-btn-secondary inline-flex items-center gap-1 px-2.5 py-1 font-mono text-[11px] font-black cursor-pointer'
									>
										<ChevronLeftIcon className='size-3.5' />
										<span>PREV</span>
									</button>

									<div className='flex items-center gap-1.5' role='tablist' aria-label='Archive photos'>
										{FIELD_ARCHIVE_PHOTOS.map((photo, idx) => (
											<button
												key={photo.id}
												type='button'
												onClick={() => setArchiveIdx(idx)}
												data-sfx='shutter'
												aria-label={`${t(photo.title)} (${idx + 1}/${totalPhotos})`}
												aria-current={idx === archiveIdx ? 'true' : undefined}
												className={`h-2.5 rounded-sm border border-[var(--border-color)] transition-all cursor-pointer ${
													idx === archiveIdx
														? 'w-6 bg-[var(--accent-primary)]'
														: 'w-2.5 bg-[var(--bg-card-subtle)] hover:bg-[var(--accent-highlight)]'
												}`}
											/>
										))}
									</div>

									<button
										type='button'
										onClick={handleNextPhoto}
										data-sfx='shutter'
										aria-label={t({ en: 'Next archive photo', id: 'Foto arsip berikutnya' })}
										className='ds-btn-secondary inline-flex items-center gap-1 px-2.5 py-1 font-mono text-[11px] font-black cursor-pointer'
									>
										<span>NEXT</span>
										<ChevronRightIcon className='size-3.5' />
									</button>
								</div>
							</div>
						</div>
					</div>
					</div>
					</div>
				</div>

				{/* Main 3 Experience & Education Cards */}
				<div className='mt-8 grid grid-cols-1 lg:grid-cols-3 gap-6'>
					{EXPERIENCE_CARDS.map((card) => (
						<article
							key={card.id}
							className='ds-editorial-surface overflow-hidden flex flex-col justify-between'
						>
							<div>
								<div className='flex items-center justify-between gap-2 px-4 py-2.5 bg-[var(--bg-card-subtle)] border-b border-[var(--border-subtle)]'>
									<span className='px-2 py-0.5 rounded-[3px] bg-[var(--accent-highlight)] border border-[var(--border-color)] font-mono text-[10px] font-black text-[#111111] uppercase truncate select-none'>
										{t(card.badgeLabel)}
									</span>
									<span className='font-mono text-[11px] font-black text-[var(--accent-secondary)] ds-tabular shrink-0'>
										{card.date}
									</span>
								</div>

								{card.cardImagePath && (
									<figure className='border-b border-[var(--border-subtle)] overflow-hidden bg-[#14171D]'>
										<div
											className={`relative aspect-[3/2] w-full overflow-hidden ${
												card.cardImageFit === 'contain' ? 'bg-white p-4' : 'bg-[#14171D]'
											}`}
										>
											<img
												src={card.cardImagePath}
												alt={card.cardImageLabel ? t(card.cardImageLabel) : t(card.role)}
												loading='lazy'
												className={`w-full h-full ${
													card.cardImageFit === 'contain' ? 'object-contain' : 'object-cover'
												}`}
											/>
											{card.cardCornerLogoPath && (
												<div
													className={
														card.cardCornerLogoShape === 'circle'
															? 'absolute bottom-2.5 left-2.5 z-10 w-10 h-10 sm:w-[42px] sm:h-[42px] rounded-full bg-white p-0.5 overflow-hidden flex items-center justify-center'
															: 'absolute bottom-2.5 left-2.5 z-10 h-10 sm:h-[42px] max-w-[116px] rounded-[4px] bg-white px-2 py-1.5 overflow-hidden flex items-center justify-center'
													}
												>
													<img
														src={card.cardCornerLogoPath}
														alt={card.cardCornerLogoAlt ?? card.organization}
														loading='lazy'
														className={
															card.cardCornerLogoShape === 'circle'
																? 'w-full h-full object-contain rounded-full'
																: 'w-full h-full object-contain'
														}
													/>
												</div>
											)}
										</div>
										{card.cardImageLabel && (
											<figcaption className='px-3 py-1 border-t border-[var(--border-color)] bg-[#111111] text-[#F7F2E7] font-mono text-[10px] font-bold tracking-wide truncate'>
												{t(card.cardImageLabel)}
											</figcaption>
										)}
									</figure>
								)}

								<div className='p-5 sm:p-6 space-y-3.5'>
									<div>
										<h3 className='font-display font-extrabold text-xl text-[var(--ink-primary)]'>
											{t(card.role)}
										</h3>
										<p className='text-sm font-black text-[var(--accent-primary)] mt-0.5'>
											{card.organization}
										</p>
									</div>

									<p className='text-[13.5px] text-[var(--ink-secondary)] italic leading-relaxed border-l-[3px] border-[var(--accent-secondary)] pl-3'>
										&ldquo;{t(card.review)}&rdquo;
									</p>

									<ul className='space-y-2 pt-3 border-t border-dashed border-[var(--border-subtle)]'>
										{card.responsibilities.map((item) => (
											<li
												key={item.en}
												className='flex items-start gap-2.5 text-xs sm:text-[13px] text-[var(--ink-primary)] leading-snug'
											>
												<span className='size-1.5 rounded-full bg-[var(--accent-secondary)] shrink-0 mt-1.5' aria-hidden='true' />
												<span>{t(item)}</span>
											</li>
										))}
									</ul>
								</div>
							</div>

							<div className='px-5 sm:px-6 pb-4 pt-3 border-t border-dashed border-[var(--border-subtle)] font-mono text-[11px] font-bold text-[var(--ink-muted)]'>
								{card.location}
							</div>
						</article>
					))}
				</div>

				{/* Unified Tabbed Archival Ledger: Film Credits & Verified Certs */}
				<div className='mt-8 ds-editorial-surface overflow-hidden'>
					<div className='flex flex-wrap items-center justify-between gap-3 px-5 py-3 bg-[var(--bg-card-subtle)] border-b border-[var(--border-subtle)]'>
						<div className='flex items-center gap-2 min-w-0 flex-1'>
							<span className='size-2 rounded-full bg-[var(--accent-primary)] inline-block shrink-0' />
							<span className='font-mono text-[11px] font-black text-[var(--ink-primary)] tracking-wider uppercase truncate'>
								{t({ en: 'ARCHIVE LEDGER · CREDITS & CERTIFICATIONS', id: 'CATATAN ARSIP · KREDIT & SERTIFIKAT' })}
							</span>
						</div>

						<div
							role='tablist'
							aria-label={t({ en: 'Credits and Certifications', id: 'Kredit Film & Sertifikasi' })}
							className='flex flex-wrap items-center gap-1.5'
						>
							<button
								type='button'
								role='tab'
								data-sfx='paper'
								aria-selected={archiveTab === 'credits'}
								aria-pressed={archiveTab === 'credits'}
								onClick={() => setArchiveTab('credits')}
								className={`px-3 py-1 rounded-[var(--radius-control)] font-mono text-[11px] font-black border transition-colors cursor-pointer ${
									archiveTab === 'credits'
										? 'bg-[var(--ink-primary)] text-[var(--accent-highlight)] border-[var(--ink-primary)]'
										: 'bg-[var(--bg-card)] text-[var(--ink-primary)] border-[var(--border-color)] hover:bg-[var(--bg-accent-soft)]'
								}`}
							>
								{t({
									en: `Film Credits (${FILM_CREDITS.length})`,
									id: `Kredit Film (${FILM_CREDITS.length})`,
								})}
							</button>

							<button
								type='button'
								role='tab'
								data-sfx='paper'
								aria-selected={archiveTab === 'certs'}
								aria-pressed={archiveTab === 'certs'}
								onClick={() => setArchiveTab('certs')}
								className={`px-3 py-1 rounded-[var(--radius-control)] font-mono text-[11px] font-black border transition-colors cursor-pointer ${
									archiveTab === 'certs'
										? 'bg-[var(--ink-primary)] text-[var(--accent-highlight)] border-[var(--ink-primary)]'
										: 'bg-[var(--bg-card)] text-[var(--ink-primary)] border-[var(--border-color)] hover:bg-[var(--bg-accent-soft)]'
								}`}
							>
								{t({
									en: `Verified Certs (${CERTIFICATES.length})`,
									id: `Sertifikat Resmi (${CERTIFICATES.length})`,
								})}
							</button>
						</div>
					</div>

					<div className='p-5 sm:p-6 bg-[var(--bg-card)]'>
						{archiveTab === 'credits' ? (
							<div className='divide-y divide-dashed divide-[var(--border-subtle)]'>
								{FILM_CREDITS.map((credit) => {
									const isContained = credit.thumbFit === 'contain';
									return (
										<div
											key={credit.title}
											className='py-4 first:pt-0 last:pb-0 flex flex-col sm:flex-row items-start gap-4'
										>
											{credit.thumbPath && (
												<a
													href={credit.url}
													target='_blank'
													rel='noopener noreferrer'
													data-sfx='portal'
													aria-label={credit.title}
													className={`group relative shrink-0 w-full sm:w-48 md:w-52 ${
														isContained ? 'aspect-[4/3] sm:aspect-[16/10]' : 'aspect-video sm:aspect-[16/10]'
													} rounded-[var(--radius-control)] border border-[var(--border-color)] overflow-hidden bg-[#14171D] hover:-translate-y-0.5 transition-transform`}
												>
													{isContained && (
														<img
															src={credit.thumbPath}
															alt=''
															aria-hidden='true'
															loading='lazy'
															decoding='async'
															className='absolute inset-0 w-full h-full object-cover scale-110 opacity-25 blur-sm pointer-events-none select-none'
														/>
													)}
													<img
														src={credit.thumbPath}
														alt={credit.title}
														loading='lazy'
														className={`relative z-10 w-full h-full ${
															isContained ? 'object-contain p-1' : 'object-cover'
														} group-hover:scale-[1.03] transition-transform duration-200`}
													/>
												</a>
											)}

											<div className='min-w-0 flex-1 w-full space-y-1.5'>
												<div className='flex items-start justify-between gap-2'>
													<a
														href={credit.url}
														target='_blank'
														rel='noopener noreferrer'
														data-sfx='portal'
														className='font-display font-extrabold text-base text-[var(--ink-primary)] hover:text-[var(--accent-primary)] underline decoration-1 underline-offset-4 transition-colors inline-flex items-center gap-1'
													>
														<span>{credit.title}</span>
														<span className='text-xs'>↗</span>
													</a>
													<span className='shrink-0 font-mono text-xs font-black text-[var(--accent-secondary)] ds-tabular select-none'>
														{credit.year}
													</span>
												</div>
												<p className='font-mono text-[11px] text-[var(--accent-secondary)] font-bold'>
													{t(credit.role)}
												</p>
												<p className='text-xs sm:text-[13px] text-[var(--ink-secondary)] leading-relaxed max-w-2xl'>
													{t(credit.desc)}
												</p>
											</div>
										</div>
									);
								})}
							</div>
						) : (
							<div className='grid grid-cols-1 md:grid-cols-2 gap-3.5'>
								{CERTIFICATES.map((cert) => (
									<div
										key={cert.title.en}
										className='rounded-[var(--radius-control)] border border-[var(--border-subtle)] bg-[var(--bg-card-subtle)] p-4 flex flex-col justify-between gap-1.5'
									>
										<div className='flex items-center justify-between gap-2'>
											<span className='font-mono text-[11px] font-black text-[var(--accent-secondary)] uppercase'>
												{cert.issuer}
											</span>
											<span className='font-mono text-[10px] font-black text-[var(--accent-primary)] ds-tabular select-none shrink-0'>
												{t(cert.meta)}
											</span>
										</div>
										<p className='font-display font-bold text-sm text-[var(--ink-primary)] leading-snug'>
											{t(cert.title)}
										</p>
									</div>
								))}
							</div>
						)}
					</div>
				</div>
			</div>
		</section>
	);
};

export default ExperienceSection;
