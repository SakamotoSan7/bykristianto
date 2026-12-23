import TitleHeader from '../components/TitleHeader';
import { ArrowUpRightIcon } from '../components/Icons';
import { StackLogoIcon } from '../components/StackLogos';
import { IgniterShowcaseArtwork, PixoraShowcaseArtwork, PortfolioSiteArtwork } from '../components/SpaghettiArt';
import { useLanguage } from '../context/useLanguage';
import { useDesignVariant } from '../context/DesignVariantContext';
import { HandCutOctaBadge, HandDrawnBrowserSketch } from '../components/HandcraftArt';
import { SpaghettiBackdropArt } from '../components/SpaghettiBackdropArt';
import {
	CREATIVE_TOOLS,
	WEB_PROJECTS,
	WEB_TECH_STACK,
} from '../data/portfolioData';

const WINDOW_BAR_COLORS = ['#FFD426', '#4D9DE0', '#C94A34', '#5CE62E', '#FD6141'];

const ShowcaseSection = () => {
	const { t } = useLanguage();
	const { isDark } = useDesignVariant();

	return (
		<section
			id='web-builds'
			className='substrate-grid-paper relative overflow-x-clip py-16 sm:py-24 scroll-mt-20'
		>
			<SpaghettiBackdropArt section='web-builds' />
			<div className='max-w-7xl mx-auto px-5 md:px-10 relative z-10'>
				<TitleHeader
					figCode='FIG.05'
					sub={t({
						en: 'WEB BUILDS & TOOLS',
						id: 'PROYEK WEB & TOOLS',
					})}
					title={t({
						en: 'Web Builds & Production Stack',
						id: 'Proyek Web & Daftar Tools Produksi',
					})}
					badgeColor='green'
					onDarkMat={isDark}
					rightSlot={<HandDrawnBrowserSketch className='hidden lg:block w-24 h-20 rotate-2 shrink-0' />}
					description={t({
						en: 'Web projects and daily production tools.',
						id: 'Proyek web pilihan dan tools produksi harian.',
					})}
				/>

				{/* 5 Web Builds: 3 featured upright plates + 2 wide horizontal plates on desktop (zero hidden items) */}
				<div className='mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-7'>
					{WEB_PROJECTS.map((project, idx) => {
						const dotHex = WINDOW_BAR_COLORS[idx % WINDOW_BAR_COLORS.length];
						const isWideRow = idx >= 3;
						const badgeTone =
							project.statusTone ?? (project.isCurrentSite ? 'mint' : 'mustard');
						const badgeText = project.statusBadge
							? t(project.statusBadge)
							: project.isCurrentSite
								? t({ en: 'THIS SITE', id: 'WEB INI' })
								: project.url
									? t({ en: 'LIVE', id: 'ONLINE' })
									: t({ en: 'CASE STUDY', id: 'STUDI KASUS' });
						const mediaNode = (
							<div
								style={project.imageBg ? { backgroundColor: project.imageBg } : undefined}
								className={`relative w-full overflow-hidden bg-[#121212] ${
									isWideRow
										? 'aspect-[19/17] lg:aspect-auto lg:h-full lg:min-h-[250px] border-b lg:border-b-0 lg:border-r border-[var(--border-subtle)]'
										: 'aspect-[19/17] border-b border-[var(--border-subtle)]'
								}`}
							>
								{project.customArtwork === 'portfolio-site' ? (
									<PortfolioSiteArtwork className='w-full h-full block scale-[0.94] group-hover:scale-100 origin-center transition-transform duration-300 ease-out' />
								) : project.customArtwork === 'pixora-showcase' ? (
									<PixoraShowcaseArtwork className='w-full h-full block' />
								) : project.customArtwork === 'igniter-showcase' ? (
									<IgniterShowcaseArtwork className='w-full h-full block' />
								) : (
									<img
										src={project.imagePath}
										alt={project.name}
										loading='lazy'
										decoding='async'
										className={`w-full h-full transition-transform duration-500 group-hover:scale-[1.03] ${
											project.imageFit === 'contain'
												? 'object-contain object-center p-2'
												: 'object-cover object-top'
										}`}
									/>
								)}
							</div>
						);
						const bodyNode = (
							<div className='p-5 space-y-2.5'>
								<h3 className='font-display font-extrabold text-2xl text-[var(--ink-primary)] leading-tight'>
									{project.name}
								</h3>

								<p className='text-xs sm:text-sm text-[var(--ink-secondary)] leading-relaxed'>
									{t(project.description)}
								</p>

								<div className='flex flex-wrap gap-1.5 pt-1'>
									<span className='px-2 py-0.5 rounded-[3px] bg-[var(--bg-card-subtle)] border border-[var(--border-subtle)] font-mono text-[10px] font-black text-[var(--accent-secondary)] uppercase select-none'>
										{t(project.subtitle)}
									</span>
									{project.tags.map((tag) => (
										<span
											key={tag}
											className='px-2 py-0.5 rounded-[3px] bg-[var(--bg-card-subtle)] border border-[var(--border-subtle)] font-mono text-[10px] font-bold text-[var(--ink-muted)] select-none'
										>
											{tag}
										</span>
									))}
								</div>
							</div>
						);
						const ctaNode = (
							<div className='px-5 pb-5 pt-2'>
								{project.isCurrentSite ? (
									<a
										href='#hero'
										data-sfx='nav'
										className='ds-btn-secondary w-full py-2.5 px-4 font-display font-bold text-xs sm:text-sm inline-flex items-center justify-center gap-1.5'
									>
										<span>
											{t({
												en: 'You Are Here · Back to Top ↑',
												id: 'Sedang Dibuka · Ke Atas ↑',
											})}
										</span>
									</a>
								) : project.url ? (
									<a
										href={project.url}
										target='_blank'
										rel='noopener noreferrer'
										data-sfx='portal'
										className='ds-btn-primary w-full py-2.5 px-4 font-display font-black text-xs sm:text-sm inline-flex items-center justify-center gap-1.5'
									>
										<span>
											{project.ctaLabel
												? t(project.ctaLabel)
												: t({ en: 'Open Live Site', id: 'Buka Live Site' })}
										</span>
										<ArrowUpRightIcon className='size-4' />
									</a>
								) : (
									<div className='w-full py-2.5 px-4 rounded-[var(--radius-control)] border border-[var(--border-subtle)] bg-[var(--bg-card-subtle)] text-[var(--ink-muted)] font-mono font-bold text-xs text-center'>
										{t({
											en: 'Mobile App Case Study',
											id: 'Studi Kasus Aplikasi Mobile',
										})}
									</div>
								)}
							</div>
						);

						return (
							<article
								key={project.id}
								className={`group ds-editorial-surface overflow-hidden flex flex-col transition-transform duration-200 hover:-translate-y-0.5 ${
									isWideRow
										? idx === WEB_PROJECTS.length - 1
											? 'md:col-span-2 lg:col-span-3'
											: 'lg:col-span-3'
										: 'lg:col-span-2'
								}`}
							>
								{/* Minimal Editorial Browser Header */}
								<div className='shrink-0 flex items-center justify-between gap-2 px-4 py-2.5 bg-[var(--bg-card-subtle)] border-b border-[var(--border-subtle)]'>
									<div className='flex items-center gap-2 min-w-0 flex-1'>
										<span
											className='size-2.5 rounded-full border border-[var(--border-color)] inline-block shrink-0'
											style={{ backgroundColor: dotHex }}
										/>
										<span className='font-mono text-[11px] font-black text-[var(--ink-primary)] truncate'>
											{project.name}
										</span>
									</div>
									<HandCutOctaBadge
										tone={badgeTone}
										className='font-mono text-[10px] font-black shrink-0'
									>
										{badgeText}
									</HandCutOctaBadge>
								</div>

								{isWideRow ? (
									<div className='flex-1 flex flex-col lg:grid lg:grid-cols-12'>
										<div className='lg:col-span-6 min-h-0'>{mediaNode}</div>
										<div className='lg:col-span-6 flex flex-col justify-between'>
											{bodyNode}
											{ctaNode}
										</div>
									</div>
								) : (
									<div className='flex-1 flex flex-col justify-between'>
										<div>
											{mediaNode}
											{bodyNode}
										</div>
										{ctaNode}
									</div>
								)}
							</article>
						);
					})}
				</div>

				{/* Studio Config Index Panels */}
				<div className='mt-12 grid grid-cols-1 lg:grid-cols-12 gap-6'>
					{/* Creative & Motion Suite */}
					<div className='lg:col-span-7 ds-editorial-surface overflow-hidden'>
						<div className='flex items-center justify-between gap-2 px-5 py-2.5 bg-[var(--bg-card-subtle)] border-b border-[var(--border-subtle)]'>
							<div className='flex items-center gap-2 min-w-0 flex-1'>
								<span className='size-2 rounded-full bg-[var(--accent-primary)] shrink-0' />
								<span className='font-mono text-[11px] font-black text-[var(--ink-primary)] uppercase tracking-wider truncate'>
									{t({ en: 'CREATIVE SUITE', id: 'TOOLS KREATIF' })}
								</span>
							</div>
							<span className='font-mono text-[10px] font-bold text-[var(--ink-muted)] ds-tabular'>
								{CREATIVE_TOOLS.length} TOOLS
							</span>
						</div>

						<div className='p-5 sm:p-6'>
							<h3 className='font-display font-extrabold text-xl text-[var(--ink-primary)] pb-3 mb-3 border-b border-dashed border-[var(--border-subtle)]'>
								{t({ en: 'Video, Motion & Audio Tools', id: 'Tools Video, Motion & Audio' })}
							</h3>

							<div className='grid grid-cols-1 sm:grid-cols-2 gap-1.5'>
								{CREATIVE_TOOLS.map((tool) => (
									<div
										key={tool.name}
										className='rounded-[var(--radius-control)] px-2.5 py-2 flex items-center gap-3 hover:bg-[var(--bg-card-subtle)] transition-colors select-none'
									>
										<StackLogoIcon id={tool.logoKey} className='size-8 shrink-0' />
										<div className='min-w-0'>
											<p className='font-display font-extrabold text-sm text-[var(--ink-primary)] leading-tight'>
												{tool.name}
											</p>
											<p className='font-mono text-[11px] font-bold text-[var(--ink-muted)] leading-snug mt-0.5'>
												{t(tool.category)}
											</p>
										</div>
									</div>
								))}
							</div>
						</div>
					</div>

					{/* Engineering Stack Icons */}
					<div className='lg:col-span-5 ds-editorial-surface overflow-hidden flex flex-col justify-between'>
						<div>
							<div className='flex items-center justify-between gap-2 px-5 py-2.5 bg-[var(--bg-card-subtle)] border-b border-[var(--border-subtle)]'>
								<div className='flex items-center gap-2 min-w-0 flex-1'>
									<span className='size-2 rounded-full bg-[var(--accent-secondary)] shrink-0' />
									<span className='font-mono text-[11px] font-black text-[var(--ink-primary)] uppercase tracking-wider truncate'>
										{t({ en: 'WEB STACK', id: 'STACK WEB' })}
									</span>
								</div>
								<span className='font-mono text-[10px] font-bold text-[var(--ink-muted)] ds-tabular'>
									{WEB_TECH_STACK.length} TECH
								</span>
							</div>

							<div className='p-5 sm:p-6'>
								<h3 className='font-display font-extrabold text-xl text-[var(--ink-primary)] pb-3 mb-3 border-b border-dashed border-[var(--border-subtle)]'>
									{t({ en: 'Web Development Stack', id: 'Teknologi Pengembangan Web' })}
								</h3>

								<div className='grid grid-cols-1 sm:grid-cols-2 gap-1.5'>
									{WEB_TECH_STACK.map((stack) => (
										<div
											key={stack.name}
											className='rounded-[var(--radius-control)] px-2.5 py-2 flex items-center gap-2.5 min-w-0 hover:bg-[var(--bg-card-subtle)] transition-colors select-none'
										>
											<StackLogoIcon id={stack.logoKey} className='size-8 shrink-0' />
											<div className='min-w-0'>
												<p className='font-display font-extrabold text-xs sm:text-[13px] text-[var(--ink-primary)] leading-tight'>
													{stack.name}
												</p>
												<p className='font-mono text-[10px] font-bold text-[var(--ink-muted)] leading-snug mt-0.5'>
													{t(stack.sub)}
												</p>
											</div>
										</div>
									))}
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>
		</section>
	);
};

export default ShowcaseSection;
