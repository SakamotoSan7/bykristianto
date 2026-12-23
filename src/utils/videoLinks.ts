const VIDEO_PATH_RE = /^(?:\/id)?\/v\/([^/?#]+)\/?$/;

export function getVideoSharePath(videoId: string): string {
	return `/v/${encodeURIComponent(videoId)}`;
}

export function getVideoShareUrl(videoId: string): string {
	const origin =
		typeof window !== 'undefined' && window.location?.origin
			? window.location.origin
			: 'https://bykristianto.my.id';
	return `${origin}${getVideoSharePath(videoId)}`;
}

export function parseVideoIdFromLocation(pathname: string, search: string): string | null {
	const match = VIDEO_PATH_RE.exec(pathname);
	if (match?.[1]) {
		try {
			return decodeURIComponent(match[1]);
		} catch {
			return match[1];
		}
	}
	const param = new URLSearchParams(search).get('video')?.trim();
	return param || null;
}

export function getReturnPathFromLocation(pathname: string): string {
	if (pathname === '/id' || pathname.startsWith('/id/')) {
		return '/id';
	}
	return '/';
}

export async function copyTextToClipboard(text: string): Promise<boolean> {
	if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
		try {
			await navigator.clipboard.writeText(text);
			return true;
		} catch {
			// Fall through to legacy textarea copy below
		}
	}

	if (typeof document === 'undefined') return false;
	try {
		const textarea = document.createElement('textarea');
		textarea.value = text;
		textarea.setAttribute('readonly', '');
		textarea.style.position = 'fixed';
		textarea.style.top = '-9999px';
		textarea.style.left = '-9999px';
		document.body.appendChild(textarea);
		textarea.select();
		const ok = document.execCommand('copy');
		document.body.removeChild(textarea);
		return ok;
	} catch {
		return false;
	}
}
