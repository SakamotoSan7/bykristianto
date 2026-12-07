import { useLanguage } from '../context/useLanguage';
import { useDesignVariant } from '../context/DesignVariantContext';

const DesignVariantSwitcher = ({ inline = false }: { inline?: boolean }) => {
	const { t } = useLanguage();
	const { variant, setVariant } = useDesignVariant();

	return (
		<aside
			aria-label={t({ en: 'Theme mode switch', id: 'Pilihan tema tampilan' })}
			className={
				inline
					? 'pointer-events-auto shrink-0'
					: 'fixed bottom-3 left-3 sm:bottom-3.5 sm:left-3.5 z-[85]'
			}
		>
			<div className='inline-flex items-center gap-1 rounded-[8px] border-2 border-[#141312] bg-[#EFE8D8] p-1 shadow-[3px_3px_0_#070809]'>
				<button
					type='button'
					data-sfx='switch'
					aria-label={t({ en: 'Dark mode', id: 'Mode gelap' })}
					title={t({ en: 'Dark mode', id: 'Mode gelap' })}
					aria-pressed={variant === 'dark'}
					onClick={() => setVariant('dark')}
					className={`inline-flex items-center justify-center size-7 rounded-[5px] cursor-pointer transition-colors ${
						variant === 'dark'
							? 'bg-[#161718] text-[#E0AC3C]'
							: 'bg-transparent text-[#161718] hover:bg-[#141312]/10'
					}`}
				>
					<svg
						viewBox='0 0 16 16'
						fill='none'
						aria-hidden='true'
						className='size-4 shrink-0'
					>
						<path
							d='M13.2 9.8A5.4 5.4 0 0 1 6.2 2.8a5.4 5.4 0 1 0 7 7Z'
							fill='currentColor'
						/>
					</svg>
				</button>

				<button
					type='button'
					data-sfx='switch'
					aria-label={t({ en: 'Light mode', id: 'Mode terang' })}
					title={t({ en: 'Light mode', id: 'Mode terang' })}
					aria-pressed={variant === 'light'}
					onClick={() => setVariant('light')}
					className={`inline-flex items-center justify-center size-7 rounded-[5px] cursor-pointer transition-colors ${
						variant === 'light'
							? 'bg-[#161718] text-[#E0AC3C]'
							: 'bg-transparent text-[#161718] hover:bg-[#141312]/10'
					}`}
				>
					<svg
						viewBox='0 0 16 16'
						fill='none'
						aria-hidden='true'
						className='size-4 shrink-0'
					>
						<circle cx='8' cy='8' r='3' fill='currentColor' />
						<path
							d='M8 1.5V3M8 13V14.5M1.5 8H3M13 8H14.5M3.4 3.4L4.5 4.5M11.5 11.5L12.6 12.6M12.6 3.4L11.5 4.5M4.5 11.5L3.4 12.6'
							stroke='currentColor'
							strokeWidth='1.6'
							strokeLinecap='round'
						/>
					</svg>
				</button>
			</div>
		</aside>
	);
};

export default DesignVariantSwitcher;
