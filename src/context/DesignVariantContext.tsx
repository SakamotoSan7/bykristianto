import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';

export type DesignVariant = 'dark' | 'light';

const STORAGE_KEY = 'kris_theme_mode_v1';

function resolveInitialVariant(): DesignVariant {
	try {
		const params = new URLSearchParams(window.location.search);
		const q = (params.get('theme') ?? params.get('variant'))?.toLowerCase();
		if (q === 'light' || q === 'ds1') return 'light';
		if (q === 'dark' || q === 'ds2') return 'dark';

		const saved = window.localStorage.getItem(STORAGE_KEY);
		if (saved === 'dark' || saved === 'light') {
			return saved;
		}
	} catch {
		// Ignore URL or storage access issues
	}
	return 'dark';
}

interface DesignVariantContextValue {
	variant: DesignVariant;
	setVariant: (next: DesignVariant) => void;
	isDark: boolean;
	isHandcraft: boolean;
}

const DesignVariantContext = createContext<DesignVariantContextValue>({
	variant: 'dark',
	setVariant: () => {},
	isDark: true,
	isHandcraft: true,
});

export function DesignVariantProvider({ children }: { children: ReactNode }) {
	const [variant, setVariant] = useState<DesignVariant>(resolveInitialVariant);

	useEffect(() => {
		document.documentElement.dataset.designVariant = variant;
		try {
			window.localStorage.setItem(STORAGE_KEY, variant);
		} catch {
			// Ignore storage write failures
		}
	}, [variant]);

	return (
		<DesignVariantContext.Provider
			value={{
				variant,
				setVariant,
				isDark: variant === 'dark',
				isHandcraft: true,
			}}
		>
			{children}
		</DesignVariantContext.Provider>
	);
}

// eslint-disable-next-line react-refresh/only-export-components
export function useDesignVariant() {
	return useContext(DesignVariantContext);
}
