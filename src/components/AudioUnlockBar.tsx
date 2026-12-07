import { useEffect, useState } from 'react';
import { useLanguage } from '../context/useLanguage';
import { useSound } from '../context/useSound';

const APPEAR_GRACE_MS = 220;
const EXIT_ANIM_MS = 240;

/**
 * V5 Bottom-Center Cassette Deck Audio Unlock Bar.
 * Shows non-blocking prompt only while browser autoplay keeps Web Audio locked,
 * then slides smoothly away as soon as audio unlocks or user selects mute.
 */
const AudioUnlockBar = ({ inline = false }: { inline?: boolean }) => {
	const { t } = useLanguage();
	const { audioNeedsUnlock, unlockAudio, muteAllAudio } = useSound();
	const [mounted, setMounted] = useState(false);
	const [visible, setVisible] = useState(false);

	useEffect(() => {
		if (audioNeedsUnlock) {
			const showTimer = window.setTimeout(() => {
				setMounted(true);
				window.requestAnimationFrame(() => {
					setVisible(true);
				});
			}, APPEAR_GRACE_MS);
			return () => window.clearTimeout(showTimer);
		}

		if (!mounted) return;
		setVisible(false);
		const hideTimer = window.setTimeout(() => {
			setMounted(false);
		}, EXIT_ANIM_MS);
		return () => window.clearTimeout(hideTimer);
	}, [audioNeedsUnlock, mounted]);

	if (!mounted) return null;

	return (
		<div
			data-audio-unlock-bar='true'
			role='region'
			aria-label={t({ en: 'Audio status', id: 'Status audio' })}
			className={
				inline
					? 'w-full max-w-[580px] justify-self-center pointer-events-none'
					: 'fixed bottom-3 left-[92px] right-3 sm:right-auto sm:bottom-4 sm:left-1/2 sm:-translate-x-1/2 z-[90] sm:w-[calc(100%-1.25rem)] sm:max-w-[580px] pointer-events-none'
			}
		>
			<div
				className={`pointer-events-auto w-full min-h-[40px] sm:min-h-0 rounded-lg border-2 sm:border-[2.5px] border-[#050505] bg-[#12161F] text-[#FCF0D3] px-1.5 min-[360px]:px-2 py-1 sm:px-3.5 sm:py-2 flex items-center justify-between gap-1.5 sm:gap-3 shadow-[4px_4px_0_#050505] sm:shadow-[5px_5px_0_#050505] font-mono text-xs transition-all duration-200 ${
					visible
						? 'opacity-100 translate-y-0 scale-100'
						: 'opacity-0 translate-y-3 scale-[0.97]'
				}`}
			>
				<div className='flex items-center gap-1.5 sm:gap-2 min-w-0 flex-1'>
					<span className='flex items-end gap-[2px] sm:gap-[2.5px] h-3.5 shrink-0' aria-hidden='true'>
						<span className='w-[2.5px] sm:w-[3px] h-full bg-[#FFD426] rounded-[1px] ds-eq-bar-1' />
						<span className='w-[2.5px] sm:w-[3px] h-full bg-[#5CE62E] rounded-[1px] ds-eq-bar-2' />
						<span className='w-[2.5px] sm:w-[3px] h-full bg-[#FD6141] rounded-[1px] ds-eq-bar-3' />
					</span>

					<span className='min-[500px]:hidden flex flex-col justify-center min-w-0 leading-none'>
						<span className='font-mono font-bold text-[9.5px] min-[360px]:text-[10px] text-[#FCF0D3] leading-[1.15] whitespace-nowrap'>
							{t({
								en: 'Audio ready',
								id: 'Audio siap',
							})}
						</span>
						<span className='font-mono font-medium text-[8px] min-[360px]:text-[8.5px] text-[#E6DBC0] leading-[1.15] whitespace-nowrap mt-0.5'>
							{t({
								en: 'Tap to enable',
								id: 'Ketuk layar',
							})}
						</span>
					</span>

					<span className='hidden min-[500px]:inline md:hidden font-mono font-bold text-[11px] sm:text-xs text-[#FCF0D3] leading-tight truncate'>
						{t({
							en: 'Audio ready · Tap to enable',
							id: 'Audio siap · Ketuk layar',
						})}
					</span>

					<span className='hidden md:inline font-mono font-bold text-xs text-[#FCF0D3] leading-tight truncate'>
						{t({
							en: 'Audio ready · Click anywhere to enable',
							id: 'Audio siap · Klik di mana saja untuk aktifkan',
						})}
					</span>
				</div>

				<div className='flex items-center gap-1 min-[360px]:gap-1.5 shrink-0'>
					<button
						type='button'
						data-audio-unlock-btn='true'
						data-sfx='custom'
						data-hover-sfx='none'
						onClick={() => unlockAudio(true)}
						className='px-1.5 min-[370px]:px-2 min-[385px]:px-2.5 py-2 sm:py-1 sm:px-2.5 rounded border border-[#050505] bg-[#5CE62E] hover:bg-[#FFD426] text-[#050505] font-mono font-black text-[9.5px] min-[360px]:text-[10.5px] sm:text-[11px] leading-none uppercase cursor-pointer transition-colors whitespace-nowrap'
					>
						▶ {t({ en: 'Enable', id: 'Aktifkan' })}
					</button>
					<button
						type='button'
						data-audio-mute-all='true'
						data-sfx='custom'
						data-hover-sfx='none'
						onClick={muteAllAudio}
						className='px-1.5 min-[370px]:px-2 min-[385px]:px-2.5 py-2 sm:py-1 sm:px-2 rounded border border-[#FCF0D3]/35 bg-[#1D222D] hover:bg-[#2C3343] text-[#FCF0D3] font-mono font-bold text-[9.5px] min-[360px]:text-[10.5px] sm:text-[11px] leading-none uppercase cursor-pointer transition-colors whitespace-nowrap'
					>
						{t({ en: 'Mute', id: 'Senyap' })}
					</button>
				</div>
			</div>
		</div>
	);
};

export default AudioUnlockBar;
