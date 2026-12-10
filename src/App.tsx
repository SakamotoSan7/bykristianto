import { Suspense, lazy, useState } from 'react';
import { LanguageProvider } from './context/LanguageContext';
import { SoundProvider } from './context/SoundContext';
import { DesignVariantProvider } from './context/DesignVariantContext';
import { SpaghettiSvgDefs } from './components/SpaghettiArt';
import { HandcraftSvgDefs, StudioSectionDivider } from './components/HandcraftArt';
import NavBar from './components/NavBar';
import Hero from './sections/Hero';
import StudioDeskSection from './sections/StudioDeskSection';
import VideoPortfolioSection from './sections/VideoPortfolioSection';
import BlueprintProcessSection from './sections/BlueprintProcessSection';
import ServicesSection, { type ServiceTrack } from './sections/ServicesSection';
import ExperienceSection from './sections/ExperienceSection';
import ShowcaseSection from './sections/ShowcaseSection';
import Contact, { type ContactPreselection } from './sections/Contact';
import Footer from './sections/Footer';
import AudioUnlockBar from './components/AudioUnlockBar';
import DesignVariantSwitcher from './components/DesignVariantSwitcher';
import type { CraftLabTab, LocalizedText } from './data/portfolioData';

const LocalCatalogAdmin = import.meta.env.DEV
	? lazy(() => import('./components/LocalCatalogAdmin'))
	: null;

const App = () => {
	const [preselectedTopic, setPreselectedTopic] = useState<ContactPreselection | null>(null);
	const [activeCraftTab, setActiveCraftTab] = useState<CraftLabTab>('compare');
	const [activeServiceTrack, setActiveServiceTrack] = useState<ServiceTrack>('video');

	const handleSelectPackageForContact = (label: LocalizedText) => {
		setPreselectedTopic((prev) => ({
			label,
			seq: (prev?.seq ?? 0) + 1,
		}));
		const contactEl = document.getElementById('contact');
		if (contactEl) {
			contactEl.scrollIntoView({ behavior: 'smooth' });
		}
	};

	const handleSelectCraftTab = (tab: CraftLabTab) => {
		setActiveCraftTab(tab);
	};

	return (
		<DesignVariantProvider>
			<LanguageProvider>
				<SoundProvider>
					<div className='min-h-screen overflow-x-clip bg-[var(--bg-page)] text-[var(--ink-primary)] selection:bg-[var(--accent-highlight)] selection:text-[#111111]'>
						<SpaghettiSvgDefs />
						<HandcraftSvgDefs />
						<NavBar onSelectCraftTab={handleSelectCraftTab} />
					<main className='ds-studio-grid-canvas'>
						<Hero />
						<VideoPortfolioSection onSelectStyleForContact={handleSelectPackageForContact} />
						<StudioSectionDivider
							variant='ruler'
							label={{ en: '01 · STUDIO DESK', id: '01 · MEJA STUDIO' }}
						/>
						<StudioDeskSection onSelectServiceTrack={setActiveServiceTrack} />
						<StudioSectionDivider
							variant='perforation'
							label={{ en: '02 · WORKFLOW & CRAFT LAB', id: '02 · ALUR & LAB KREATIF' }}
						/>
						<BlueprintProcessSection
							activeTab={activeCraftTab}
							onTabChange={setActiveCraftTab}
						/>
						<StudioSectionDivider
							variant='clapper-ticks'
							label={{ en: '03 · PACKAGES & SERVICES', id: '03 · PAKET & JASA' }}
						/>
						<ServicesSection
							activeTrack={activeServiceTrack}
							onTrackChange={setActiveServiceTrack}
							onSelectPackageForContact={handleSelectPackageForContact}
						/>
						<StudioSectionDivider
							variant='timecode'
							label={{ en: '04 · CREDITS & ARCHIVE', id: '04 · KREDIT & ARSIP' }}
						/>
						<ExperienceSection />
						<StudioSectionDivider
							variant='crop-marks'
							label={{ en: '05 · WEB BUILDS & STACK', id: '05 · PROYEK WEB & TOOLS' }}
						/>
						<ShowcaseSection />
						<StudioSectionDivider
							variant='airmail'
							label={{ en: '06 · DISPATCH BRIEF', id: '06 · KIRIM BRIEF' }}
						/>
						<Contact preselectedSelection={preselectedTopic} />
					</main>
					<Footer />
					<div className='pointer-events-none fixed inset-x-0 bottom-3 sm:bottom-3.5 z-[90] px-3 sm:px-3.5 grid grid-cols-[auto_minmax(0,1fr)] min-[820px]:grid-cols-[auto_minmax(0,1fr)_72px] items-center gap-2.5 sm:gap-3'>
						<DesignVariantSwitcher inline />
						<AudioUnlockBar inline />
					</div>
					{LocalCatalogAdmin && (
						<Suspense fallback={null}>
							<LocalCatalogAdmin />
						</Suspense>
					)}
				</div>
			</SoundProvider>
		</LanguageProvider>
		</DesignVariantProvider>
	);
};

export default App;
